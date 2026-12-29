<?php
/**
 * Thin proxy for the editor's AI assistant (for shared PHP hosting).
 *
 * The browser talks to THIS script; the script talks to an OpenAI-compatible chat API (a cloud service, or your home
 * PC's Ollama through a tunnel) and adds the secret key on the server side, so the key never reaches the browser.
 * It also adds CORS for your site only, and limits the request size, the answer length, the requests per address and
 * minute, and the requests of everybody together per day.
 *
 * Install: upload as /ai-proxy.php over HTTPS, fill the settings below. In the app: AI assistant -> "Server / home PC"
 *   address = https://YOUR-DOMAIN/ai-proxy.php    model = (ignored if you set $FORCE_MODEL)
 *   token   = the value of $APP_TOKEN
 *
 * Checklist before it goes live (it refuses to run until points 1 and 2 are done):
 *   1. $APP_TOKEN: a long random string of your own (24 characters or more), e.g. `openssl rand -hex 24`.
 *      It can also come from the server environment (OPENBANDO_AI_TOKEN), so it never sits in a file.
 *   2. $UPSTREAM_KEY: only here (or in OPENBANDO_AI_KEY), never in the app. With a key you also choose the model:
 *      $FORCE_MODEL (or OPENBANDO_AI_MODEL).
 *   3. $ALLOWED_ORIGINS: only the sites that may use it.
 *   4. A spending limit on the upstream account, if it is a paid API. $PER_DAY is no replacement for it.
 *
 * What the host stores: request counters, in a folder only this script's user can open. It lies under the system temp
 * folder, outside the web root ($DATA_DIR or OPENBANDO_AI_DATA_DIR changes it). An address is kept only as a keyed
 * hash, for a few minutes; the day's counter for two days. Without a private folder the proxy refuses to run.
 *
 * Coming from a version that kept an `ai-rate` folder beside the script: delete that folder.
 */

// --- settings ---------------------------------------------------------------------------------------------
$ALLOWED_ORIGINS = ['https://voidbrain.github.io', 'http://localhost:4200'];
$UPSTREAM        = 'https://api.openai.com/v1/chat/completions'; // or e.g. https://my-pc.tailnet.ts.net/v1/chat/completions
$UPSTREAM_KEY    = getenv('OPENBANDO_AI_KEY') ?: '';              // the real API key (empty for Ollama)
$APP_TOKEN       = getenv('OPENBANDO_AI_TOKEN') ?: 'change-me-to-a-long-random-string'; // what the app sends as its "token"
$FORCE_MODEL     = getenv('OPENBANDO_AI_MODEL') ?: '';            // the model to use; needed when a key is set
$MAX_BODY        = 60000;   // bytes of request
$MAX_TOKENS      = 2000;    // cap on the answer length: what the app asks for a block
$MAX_ANSWER      = 1000000; // bytes read from the upstream
$PER_MINUTE      = 20;      // requests per IP per minute
$PER_DAY         = 500;     // requests of everybody together per day (UTC)
$DATA_DIR        = getenv('OPENBANDO_AI_DATA_DIR') ?: rtrim(sys_get_temp_dir(), '/\\') . '/openbando-ai-' . substr(sha1(__DIR__), 0, 12);
// ----------------------------------------------------------------------------------------------------------

ini_set('display_errors', '0'); // a PHP warning must not end up in an answer

function refuse(int $code, string $why): void {
    http_response_code($code);
    exit($why);
}

/** Makes $dir a folder that only this script's user can open; false when it is a link or belongs to someone else. */
function private_dir(string $dir): bool {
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
    // for a folder placed under the web root after all
    $deny = $dir . '/.htaccess';
    return is_file($deny) || @file_put_contents(
        $deny,
        "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n"
        . "<IfModule !mod_authz_core.c>\nOrder allow,deny\nDeny from all\n</IfModule>\n",
        LOCK_EX
    ) !== false;
}

/** Counts one request in $file, read and written under one lock. False at the limit, and when it cannot count. */
function count_request(string $file, int $limit): bool {
    $fh = @fopen($file, 'c+');
    if ($fh === false) {
        return false;
    }
    $ok = false;
    if (flock($fh, LOCK_EX)) {
        $n = (int) stream_get_contents($fh);
        if ($n < $limit) {
            $ok = rewind($fh) && fwrite($fh, (string) ($n + 1)) !== false && fflush($fh);
        }
        flock($fh, LOCK_UN);
    }
    fclose($fh);
    return $ok;
}

// fail closed: with the placeholder (or a short) token anybody could spend the upstream allowance
if ($APP_TOKEN === 'change-me-to-a-long-random-string' || strlen($APP_TOKEN) < 24) {
    refuse(503, 'proxy not configured: set $APP_TOKEN (or OPENBANDO_AI_TOKEN) to a random string of 24+ characters');
}
if ($UPSTREAM_KEY !== '' && $FORCE_MODEL === '') {
    refuse(503, 'proxy not configured: with a key, set $FORCE_MODEL (or OPENBANDO_AI_MODEL)');
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
header('Vary: Origin');
if (in_array($origin, $ALLOWED_ORIGINS, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST')    { refuse(405, 'POST only'); }
if ($origin !== '' && !in_array($origin, $ALLOWED_ORIGINS, true)) { refuse(403, 'origin not allowed'); }

// bearer token (some hosts hide the Authorization header from PHP: the fallback reads the redirected copy)
$auth = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
if (!hash_equals('Bearer ' . $APP_TOKEN, $auth)) { refuse(401, 'bad token'); }

// per-IP rate limit
$DATA_DIR = rtrim($DATA_DIR, '/\\');
if (!private_dir($DATA_DIR)) { refuse(503, 'proxy not configured: $DATA_DIR must be a private folder of its own'); }
$now = time();
foreach (['cnt' => 180, 'day' => 2 * 86400] as $kind => $age) {
    foreach (glob($DATA_DIR . '/*.' . $kind) ?: [] as $f) {
        if ((@filemtime($f) ?: $now) < $now - $age) { @unlink($f); }
    }
}
$who = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $APP_TOKEN);
if (!count_request($DATA_DIR . '/' . $who . '-' . intdiv($now, 60) . '.cnt', $PER_MINUTE)) { refuse(429, 'slow down'); }

$raw = file_get_contents('php://input', false, null, 0, $MAX_BODY + 1) ?: '';
if ($raw === '' || strlen($raw) > $MAX_BODY) { refuse(413, 'bad size'); }
$body = json_decode($raw, true);
if (!is_array($body) || !is_array($body['messages'] ?? null) || $body['messages'] === []) { refuse(400, 'bad request'); }

// only pass on what the editor needs: text messages, one model, a bounded answer
$messages = [];
foreach ($body['messages'] as $m) {
    if (!is_array($m) || !in_array($m['role'] ?? null, ['system', 'user', 'assistant'], true) || !is_string($m['content'] ?? null)) {
        refuse(400, 'bad request');
    }
    $messages[] = ['role' => $m['role'], 'content' => $m['content']];
}
$model = $body['model'] ?? '';
$heat  = $body['temperature'] ?? 0.1;
$asked = $body['max_tokens'] ?? 700;
$out = [
    'model'       => $FORCE_MODEL !== '' ? $FORCE_MODEL : (is_string($model) ? $model : ''),
    'messages'    => $messages,
    'temperature' => is_int($heat) || is_float($heat) ? max(0.0, min(1.0, (float) $heat)) : 0.1,
    'max_tokens'  => min($MAX_TOKENS, is_int($asked) && $asked >= 1 ? $asked : 700),
    'stream'      => false,
];
if (isset($body['response_format'])) { $out['response_format'] = $body['response_format']; }

// counted last, so that a refused request does not use up the day
if (!count_request($DATA_DIR . '/' . gmdate('Y-m-d', $now) . '.day', $PER_DAY)) { refuse(429, 'daily limit reached'); }

@set_time_limit(100);
$res = '';
$ch = curl_init($UPSTREAM);
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => json_encode($out),
    CURLOPT_CONNECTTIMEOUT => 8,
    CURLOPT_TIMEOUT        => 90,
    CURLOPT_HTTPHEADER     => array_values(array_filter([
        'Content-Type: application/json',
        $UPSTREAM_KEY !== '' ? 'Authorization: Bearer ' . $UPSTREAM_KEY : null,
    ])),
    CURLOPT_WRITEFUNCTION  => static function ($ch, string $part) use (&$res, $MAX_ANSWER): int {
        if (strlen($res) + strlen($part) > $MAX_ANSWER) {
            return 0; // stops the transfer
        }
        $res .= $part;
        return strlen($part);
    },
]);
$done = curl_exec($ch);
$code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
if (PHP_VERSION_ID < 80000) {
    curl_close($ch);
}

// The upstream's own words stay here: an error text can name the account. The app gets the number (400 and 422 make it
// ask again in a simpler form) or, when all went well, the answer's text alone.
header('Content-Type: application/json; charset=utf-8');
if ($done === false) { refuse(502, json_encode(['error' => 'upstream unreachable or answer too long'])); }
if ($code !== 200) {
    refuse(in_array($code, [400, 422, 429], true) ? $code : 502, json_encode(['error' => 'upstream answered ' . $code]));
}
$text = json_decode($res, true)['choices'][0]['message']['content'] ?? null;
if (!is_string($text)) { refuse(502, json_encode(['error' => 'upstream sent no answer'])); }
echo json_encode(['choices' => [['message' => ['role' => 'assistant', 'content' => $text]]]]);
