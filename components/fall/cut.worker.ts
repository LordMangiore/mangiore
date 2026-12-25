import { createRenderer } from './render';

let scene: ReturnType<typeof createRenderer> = null;
type Frame = Parameters<NonNullable<ReturnType<typeof createRenderer>>['draw']>;
let latest: Frame | undefined;

self.onmessage = ({ data }: MessageEvent<{ canvas: OffscreenCanvas; mobile: boolean } | Frame>) => {
  if ('canvas' in data) {
    const gl = data.canvas.getContext('webgl2', { alpha: false, antialias: false });
    data.canvas.addEventListener('webglcontextlost', () => self.postMessage('lost'));
    if (gl) scene = createRenderer(gl, data.mobile);
    if (!scene) self.postMessage('lost');
    return;
  }
  // During the initial cut, keep only the most recent scroll position.
  if (!latest) self.requestAnimationFrame(() => {
    if (latest) scene?.draw(...latest);
    latest = undefined;
  });
  latest = data;
};
