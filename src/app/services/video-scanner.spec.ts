import { afterEach, describe, expect, it, vi } from 'vitest';
import { scanVideo } from './video-scanner';

describe('scanVideo', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  const makeStalledVideo = (
    videoWidth: number,
    videoHeight: number,
  ): { video: HTMLVideoElement; pause: ReturnType<typeof vi.fn>; play: ReturnType<typeof vi.fn> } => {
    const pause = vi.fn();
    const play = vi.fn(() => Promise.resolve());
    const video = {
      videoWidth,
      videoHeight,
      playbackRate: 1,
      currentTime: 0,
      ended: false,
      onerror: null,
      onseeked: null,
      play,
      pause,
      requestVideoFrameCallback: vi.fn(),
    } as unknown as HTMLVideoElement;
    return { video, pause, play };
  };

  const mockCanvas2d = (): void => {
    const ctx = {
      drawImage: vi.fn(),
      getImageData: vi.fn(() => ({ data: new Uint8ClampedArray(64 * 36 * 4) })),
    };
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as unknown as CanvasRenderingContext2D);
  };

  it('ends the scan after 8 s without a frame, pauses the video, and reports background tabs', async () => {
    vi.useFakeTimers();
    mockCanvas2d();

    const visible = makeStalledVideo(1920, 1080);
    const onProgress = vi.fn();
    const scan1 = scanVideo(visible.video, 0, 10, onProgress);
    const result1 = scan1.then(
      () => null,
      (err: unknown) => err,
    );

    await vi.advanceTimersByTimeAsync(7000);
    expect(visible.video.playbackRate).toBe(3);
    expect(visible.play).toHaveBeenCalledTimes(1);
    expect(visible.pause).not.toHaveBeenCalled();
    expect(onProgress).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1000);
    const err1 = await result1;
    expect(err1).toBeInstanceOf(Error);
    expect((err1 as Error).message).toBe('the video stopped decoding (try a 1080p H.264 proxy)');
    expect(visible.pause).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);

    vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    const hidden = makeStalledVideo(3840, 2160);
    const scan2 = scanVideo(hidden.video, 0, 10, onProgress);
    const result2 = scan2.then(
      () => null,
      (err: unknown) => err,
    );

    await vi.advanceTimersByTimeAsync(8000);
    const err2 = await result2;
    expect(hidden.video.playbackRate).toBe(1);
    expect(err2).toBeInstanceOf(Error);
    expect((err2 as Error).message).toBe(
      'the video stops decoding while this tab is in the background: keep it in front during auto-sync',
    );
    expect(hidden.pause).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });
});
