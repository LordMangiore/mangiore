export const quad = `#version 300 es
out vec2 pos;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  pos = vec2(p.x, -p.y) * .5;
  gl_Position = vec4(p, 0., 1.);
}`;

export const disk = `#version 300 es
precision highp float;
uniform sampler2D plate;
uniform vec4 scene; // aspect, y offset, radius, inclination
in vec2 pos;
out vec4 color;
void main() {
  vec2 p = vec2(pos.x * scene.x, pos.y - scene.y) / scene.z;
  float c = cos(scene.w), s = sin(scene.w);
  p = mat2(c,s,-s,c) * p;
  vec2 uv = p / vec2(11.,5.5) + .5;
  vec4 ink = texture(plate, uv);
  float ends = 1. - smoothstep(2.3,5.46,abs(p.x));
  float shade = 1. - smoothstep(.33,.5,abs(pos.y)) * .93;
  shade *= 1. - .82 * smoothstep(.16,.323,pos.y) * (1.-smoothstep(.34,.55,pos.y));
  shade *= .76 + .24 * smoothstep(-1.6,1.2,p.x);
  color = ink * ends * shade;
}`;

export const points = `#version 300 es
layout(location=0) in vec4 star;
uniform vec4 scene;
uniform float progress;
uniform float pixel;
out float light;
out float spark;
void main() {
  float z = star.z;
  vec2 p = star.xy * vec2(scene.x,1.);
  p *= exp(progress * (.25 + 1.65*z*z));
  float d = length(p);
  // Displace the field radially at the Einstein ring.
  p *= sqrt(1. + .98 * scene.z * scene.z / (.0001 + d*d));
  p.x /= scene.x;
  p.y += scene.y;
  gl_Position = vec4(p.x * 2., -p.y * 2., 0., 1.);
  spark = step(.988, star.w);
  gl_PointSize = pixel * mix(2.2 + 2.6*pow(star.w, 6.), 11. + 13.*z, spark)
                * (.85 + .6*progress*z);
  light = (.26 + .74*star.w) * (.5 + .5*z) * (1.-smoothstep(.23,.53,abs(p.y))*.78);
}`;

export const stars = `#version 300 es
precision highp float;
in float light;
in float spark;
out vec4 color;
void main(){
  vec2 q = abs(gl_PointCoord * 2. - 1.);
  float d = length(q);
  float a = 1. - smoothstep(.14,.94,d);
  if (spark > .5) {
    float ray = sqrt(q.x*1.24) + sqrt(q.y*.94);
    a = 1. - smoothstep(.81,1.12,ray) + .28*(1.-smoothstep(0.,.86,d));
  }
  color = vec4(1.,.935,.82,1.) * a * light;
}`;
