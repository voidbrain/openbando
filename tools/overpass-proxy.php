<?php
/**
 * Caching CORS proxy for the OpenStreetMap Overpass API (for shared PHP hosting).
 *
 * Why: the public Overpass servers are often busy (HTTP 429/500) and answer without CORS headers, which a browser
 * reports as "not allowed by Access-Control-Allow-Origin". This script asks them from the server side, keeps each
 * answer for a week at most, limits the requests per IP, and adds the CORS header for your site only.
 *
 * What the host stores:
 *   - Cached Overpass answers (each holds the OpenStreetMap features of an area a pilot framed, named by a SHA-1 hash
 *     of the query). Expired files (past $TTL) are deleted, and once total size passes $MAX_CACHE_BYTES the oldest
 *     files are deleted first.
 *   - Short-lived per-IP request counters (named by a SHA-1 hash of the client address and minute) to enforce
 *     $PER_MINUTE; counters older than 3 minutes are deleted.
 *   - Both live outside the web root by default (a 0700 folder under the system temp directory, configurable via
 *     $DATA_DIR or OPENBANDO_OVERPASS_DATA_DIR). An Apache .htaccess deny file is also written inside in case you
 *     place the folder under the web root; on other web servers, keep $DATA_DIR outside the web root.
 *   - The folder must belong to the user this script runs as; it is closed to others before it is used. When it is a
 *     link or belongs to someone else, or a counter cannot be written, the script refuses the request.
 *
 * Install: upload as /overpass-proxy.php (HTTPS) and check $ALLOWED_ORIGINS. In the app: Bandos -> Area ->
 * "Data server…" -> https://YOUR-DOMAIN/overpass-proxy.php
 * Optional environment overrides: OPENBANDO_OVERPASS_UPSTREAMS (comma-separated URLs), OPENBANDO_OVERPASS_DATA_DIR,
 * OPENBANDO_OVERPASS_MAX_BYTES, OPENBANDO_OVERPASS_MAX_ANSWER.
 */

// --- settings -----------------------------------------------------------------------------------------------
$ALLOWED_ORIGINS = ['https://voidbrain.github.io', 'http://localhost:4200'];
$envUpstreams    = getenv('OPENBANDO_OVERPASS_UPSTREAMS');
$UPSTREAMS       = ($envUpstreams !== false && trim($envUpstreams) !== '')
    ? array_values(array_filter(array_map('trim', explode(',', $envUpstreams))))
    : [
        'https://overpass-api.de/api/interpreter',
        'https://overpass.openstreetmap.fr/api/interpreter',
        'https://overpass.private.coffee/api/interpreter',
        'https://overpass.kumi.systems/api/interpreter',
    ];
$envDataDir      = getenv('OPENBANDO_OVERPASS_DATA_DIR');
$DATA_DIR        = rtrim(
    ($envDataDir !== false && trim($envDataDir) !== '')
        ? trim($envDataDir)
        : rtrim(sys_get_temp_dir(), '/\\') . '/openbando-overpass-' . substr(sha1(__DIR__), 0, 12),
    '/\\'
);
$CACHE_DIR       = $DATA_DIR . '/cache';
$RATE_DIR        = $DATA_DIR . '/rate';
$LOCK_FILE       = $DATA_DIR . '/cache.lock';
$TTL             = 7 * 24 * 3600;   // seconds a cached answer stays valid before deletion
$envMaxBytes     = getenv('OPENBANDO_OVERPASS_MAX_BYTES');
$MAX_CACHE_BYTES = ($envMaxBytes !== false && preg_match('/^[1-9]\d*$/', $envMaxBytes) === 1)
    ? (int) $envMaxBytes
    : 50 * 1024 * 1024;             // bytes kept in the cache
$envMaxAnswer    = getenv('OPENBANDO_OVERPASS_MAX_ANSWER');
$MAX_ANSWER      = ($envMaxAnswer !== false && preg_match('/^[1-9]\d*$/', $envMaxAnswer) === 1)
    ? (int) $envMaxAnswer
    : 20 * 1024 * 1024;             // bytes read from an Overpass server
$PER_MINUTE      = 20;              // requests per IP per minute
$MAX_QUERY       = 6000;            // bytes: an Overpass query of this app is ~600
// -------------------------------------------------------------------------------------------------------------

function write_atomic(string $path, string $content): bool {
    $tmp = dirname($path) . '/.' . basename($path) . '.tmp.' . getmypid() . '.' . bin2hex(random_bytes(6));
    $fh = @fopen($tmp, 'xb');
    if ($fh === false) {
        return false;
    }
    $len = strlen($content);
    $written = 0;
    $ok = true;
    while ($written < $len) {
        $n = fwrite($fh, $written === 0 ? $content : substr($content, $written));
        if ($n === false || $n === 0) {
            $ok = false;
            break;
        }
        $written += $n;
    }
    $ok = $ok && fflush($fh);
    fclose($fh);
    if (!$ok) {
        @unlink($tmp);
        return false;
    }
    @chmod($tmp, 0600);
    if (!@rename($tmp, $path)) {
        @unlink($tmp);
        return false;
    }
    return true;
}

/** Makes $dir a folder that only this script's user can open; false when it is a link or belongs to someone else. */
function ensure_private_dir(string $dir): bool {
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    clearstatcache(true, $dir);
    if (is_link($dir) || !is_dir($dir)) {
        return false;
    }
    if (PHP_OS_FAMILY !== 'Windows') {
        $probe = function_exists('posix_geteuid') ? null : tmpfile();
        $me = $probe === null ? posix_geteuid() : ($probe ? (fstat($probe)['uid'] ?? null) : null);
        if ($me === null || @fileowner($dir) !== $me) {
            return false;
        }
        if ((fileperms($dir) & 0077) !== 0) {
            @chmod($dir, 0700);
            clearstatcache(true, $dir);
            if ((fileperms($dir) & 0077) !== 0) {
                return false;
            }
        }
    }
    $deny = $dir . '/.htaccess';
    if (!is_file($deny)) {
        $rules = "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n"
               . "<IfModule !mod_authz_core.c>\nOrder allow,deny\nDeny from all\n</IfModule>\n";
        return write_atomic($deny, $rules);
    }
    return true;
}

function check_rate_limit(string $rateDir, string $addr, int $perMinute, int $now): bool {
    foreach (glob($rateDir . '/*.cnt') ?: [] as $f) {
        $mtime = @filemtime($f);
        if ($mtime !== false && $mtime < $now - 180) {
            @unlink($f);
        }
    }
    $rf = $rateDir . '/' . sha1($addr) . '-' . (int) floor($now / 60) . '.cnt';
    $fh = @fopen($rf, 'c+');
    if ($fh === false) {
        return false;
    }
    $allowed = false;
    if (flock($fh, LOCK_EX)) {
        rewind($fh);
        $raw = stream_get_contents($fh);
        $n = ($raw !== false) ? (int) trim($raw) : 0;
        if ($n < $perMinute) {
            rewind($fh);
            ftruncate($fh, 0);
            $allowed = fwrite($fh, (string) ($n + 1)) !== false && fflush($fh);
        }
        flock($fh, LOCK_UN);
    }
    fclose($fh);
    @chmod($rf, 0600);
    return $allowed;
}

function prune_cache(string $cacheDir, string $lockFile, int $ttl, int $maxBytes, int $now, ?string $keep = null): void {
    $lh = @fopen($lockFile, 'c');
    if ($lh !== false) {
        @flock($lh, LOCK_EX);
    }
    foreach (glob($cacheDir . '/.*.tmp.*') ?: [] as $tmp) {
        $mtime = @filemtime($tmp);
        if ($mtime !== false && $mtime < $now - 300) {
            @unlink($tmp);
        }
    }
    $kept = [];
    $total = 0;
    foreach (glob($cacheDir . '/*.json') ?: [] as $f) {
        $mtime = @filemtime($f);
        $size = @filesize($f);
        if ($mtime === false || $size === false) {
            continue;
        }
        if ($now - $mtime >= $ttl) {
            @unlink($f);
            continue;
        }
        $kept[] = ['path' => $f, 'mtime' => $mtime, 'size' => $size];
        $total += $size;
    }
    if ($total > $maxBytes) {
        usort($kept, static function (array $a, array $b) use ($keep): int {
            if ($a['mtime'] !== $b['mtime']) {
                return $a['mtime'] <=> $b['mtime'];
            }
            if ($keep !== null) {
                if ($a['path'] === $keep) { return 1; }
                if ($b['path'] === $keep) { return -1; }
            }
            return strcmp($a['path'], $b['path']);
        });
        foreach ($kept as $entry) {
            if ($total <= $maxBytes) {
                break;
            }
            if (@unlink($entry['path']) || !is_file($entry['path'])) {
                $total -= $entry['size'];
            }
        }
    }
    if ($lh !== false) {
        @flock($lh, LOCK_UN);
        fclose($lh);
    }
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
header('Vary: Origin');
if (in_array($origin, $ALLOWED_ORIGINS, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST')    { http_response_code(405); exit('POST only'); }
if ($origin !== '' && !in_array($origin, $ALLOWED_ORIGINS, true)) { http_response_code(403); exit('origin not allowed'); }

if (!ensure_private_dir($DATA_DIR) || !ensure_private_dir($CACHE_DIR) || !ensure_private_dir($RATE_DIR)) {
    http_response_code(503);
    exit('proxy not configured: $DATA_DIR must be a private folder of its own');
}

$now = time();
if (!check_rate_limit($RATE_DIR, $_SERVER['REMOTE_ADDR'] ?? '', $PER_MINUTE, $now)) {
    http_response_code(429);
    exit('slow down');
}

$q = $_POST['data'] ?? '';
if ($q === '') { // raw body, with or without the "data=" prefix
    $raw = file_get_contents('php://input') ?: '';
    $q = strpos($raw, 'data=') === 0 ? urldecode(substr($raw, 5)) : $raw;
}
if ($q === '' || strlen($q) > $MAX_QUERY || strpos(ltrim($q), '[out:json]') !== 0) {
    http_response_code(400);
    exit('bad query');
}

header('Content-Type: application/json; charset=utf-8');
prune_cache($CACHE_DIR, $LOCK_FILE, $TTL, $MAX_CACHE_BYTES, $now);
$file = $CACHE_DIR . '/' . sha1($q) . '.json';

$mtime = @filemtime($file);
if ($mtime !== false && $now - $mtime < $TTL) {
    $cached = @file_get_contents($file);
    if ($cached !== false && $cached !== '') {
        header('X-Cache: HIT');
        echo $cached;
        exit;
    }
}

@set_time_limit(75);
$last = 502;
foreach ($UPSTREAMS as $url) {
    $ch = curl_init($url);
    if ($ch === false) {
        $last = 502;
        continue;
    }
    $body = '';
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => 'data=' . rawurlencode($q),
        CURLOPT_CONNECTTIMEOUT => 6,
        CURLOPT_TIMEOUT        => 28,
        CURLOPT_USERAGENT      => 'OpenBando proxy (+https://github.com/voidbrain/openbando)',
        CURLOPT_WRITEFUNCTION  => static function ($ch, string $part) use (&$body, $MAX_ANSWER): int {
            if (strlen($body) + strlen($part) > $MAX_ANSWER) {
                return 0; // stops the transfer
            }
            $body .= $part;
            return strlen($part);
        },
    ]);
    $done = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    if (PHP_VERSION_ID < 80000) {
        curl_close($ch);
    }
    if ($done !== false && $code === 200 && json_decode($body) !== null) {
        if (strlen($body) <= $MAX_CACHE_BYTES && write_atomic($file, $body)) {
            clearstatcache(true, $file);
            prune_cache($CACHE_DIR, $LOCK_FILE, $TTL, $MAX_CACHE_BYTES, time(), $file);
        }
        header('X-Cache: MISS');
        echo $body;
        exit;
    }
    $last = $code ?: 502;
}

http_response_code($last >= 400 ? $last : 502);
echo json_encode(['error' => 'all Overpass servers failed']);
