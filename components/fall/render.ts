import { engrave, randomSource } from './plate';
import { quad, disk, points, stars } from './shaders';

export function createRenderer(gl: WebGL2RenderingContext, mobile: boolean) {
  const programs: WebGLProgram[] = [];
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  function dispose() {
    gl.useProgram(null);
    gl.deleteBuffer(buffer);
    gl.deleteTexture(texture);
    programs.forEach(p => gl.deleteProgram(p));
  }

  function program(vertex: string, fragment: string) {
    const p = gl.createProgram()!;
    programs.push(p);
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(p, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('Cannot link fall shaders');
    return { p, scene: gl.getUniformLocation(p, 'scene') };
  }

  try {
    const field = program(points, stars);
    const hole = program(quad, disk);
    const progress = gl.getUniformLocation(field.p, 'progress');
    const pixel = gl.getUniformLocation(field.p, 'pixel');
    const r = randomSource();
    const count = mobile ? 830 : 2770;
    const data = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      const x = r() - .5;
      const y = i % 4 ? r() - .5 : x * .62 + (r() + r() - 1) * .21;
      data.set([x, y, r(), r()], 4 * i);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const size = Math.min(mobile ? 2048 : 4096, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    const plate = engrave(size);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, plate);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const axis of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
      gl.texParameteri(gl.TEXTURE_2D, axis, gl.CLAMP_TO_EDGE);
    }
    if (gl.getError() !== gl.NO_ERROR) throw Error('Cannot upload fall plate');
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(.019, .019, .016, 1);
    return {
      dispose,
      draw(t: number, w: number, h: number, radius: number, cy: number, pixelRatio: number) {
        const dpr = Math.min(pixelRatio, w < 700 ? 1.5 : 2, 2560 / Math.max(w, h));
        const width = Math.round(w * dpr);
        const height = Math.round(h * dpr);
        if (gl.canvas.width !== width || gl.canvas.height !== height) {
          gl.canvas.width = width;
          gl.canvas.height = height;
          gl.viewport(0, 0, width, height);
        }
        gl.clear(gl.COLOR_BUFFER_BIT);
        for (const layer of [field, hole]) {
          gl.useProgram(layer.p);
          gl.uniform4f(layer.scene, w / h, cy / h - .5, radius / h, .21 - .14 * t);
          if (layer === field) {
            gl.uniform1f(progress, t);
            gl.uniform1f(pixel, dpr);
            gl.drawArrays(gl.POINTS, 0, count);
          } else {
            gl.drawArrays(gl.TRIANGLES, 0, 3);
          }
        }
      },
    };
  } catch {
    dispose();
    return null;
  }
}
