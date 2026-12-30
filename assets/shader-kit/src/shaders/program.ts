import { VERT } from "./glsl";

export type UniformValue = number | readonly number[];

/** Compiles one full-screen fragment shader and returns the two things a component needs: set and draw. */
export function createProgram(gl: WebGLRenderingContext, frag: string) {
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram()!;
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, frag);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV && !gl.isContextLost()) console.error(gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // Ask the program what its uniforms are, so a component can pass plain numbers and arrays by name.
  const setters = new Map<string, (v: UniformValue) => void>();
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < count; i++) {
    const { name, type } = gl.getActiveUniform(program, i)!;
    if (type === gl.SAMPLER_2D) continue; // see texture()
    const at = gl.getUniformLocation(program, name);
    const list = (v: UniformValue) => (typeof v === "number" ? [v] : (v as number[]));
    setters.set(name.replace("[0]", ""),
      type === gl.FLOAT_VEC4 ? (v) => gl.uniform4fv(at, list(v))
      : type === gl.FLOAT_VEC2 ? (v) => gl.uniform2fv(at, list(v))
      : (v) => gl.uniform1fv(at, list(v)));
  }
  // Pictures the shader reads from. Uploading again under the same name replaces the old one.
  const pictures = new Map<string, { unit: number; id: WebGLTexture }>();
  const texture = (name: string, source: TexImageSource) => {
    let t = pictures.get(name);
    if (!t) {
      t = { unit: pictures.size, id: gl.createTexture()! };
      pictures.set(name, t);
      gl.uniform1i(gl.getUniformLocation(program, name), t.unit);
    }
    gl.activeTexture(gl.TEXTURE0 + t.unit);
    gl.bindTexture(gl.TEXTURE_2D, t.id);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    // Any size is allowed in WebGL 1 as long as it is clamped and has no mipmaps
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.NEAREST);
  };
  return {
    texture,
    set: (name: string, value: UniformValue) => setters.get(name)?.(value),
    draw: () => gl.drawArrays(gl.TRIANGLES, 0, 3),
  };
}
