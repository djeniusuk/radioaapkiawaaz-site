// The sound wave behind the microphone: soft light that travels out from the mic on both sides.
// Quiet until the radio plays, then it swells. Drawn, not measured from the audio.
(function () {
  var c = document.getElementById('spectrum'), mic = document.querySelector('.mic');
  var STYLES = ['silk', 'glow', 'dust', 'aurora', 'ripple', 'chrome'];
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gl = c.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) { c.hidden = true; return; }

  var VERT = '#version 300 es\nin vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
  var FRAG = `#version 300 es
precision highp float;
// e runs 0 at the mic to 1 where the wave dies away: the screen edge, or past it on phones, where the mic fills the width
uniform vec2 res; uniform float mic, dpr, t, level; uniform int style;
out vec4 o;
const vec3 RED = vec3(1., .07, .10), GREEN = vec3(.05, .80, .30), HOT = vec3(1., .95, .92);
float hash(vec2 q) { q = fract(q * vec2(123.34, 456.21)); q += dot(q, q + 45.32); return fract(q.x * q.y); }
float noise(vec2 q) { vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
// what polished metal sees when it faces angle a: a bright strip light, a softer one, and the coloured lamp
vec3 metal(float a, vec3 lamp) { return HOT * (1.5 * pow(max(0., cos(a - .75)), 60.) + .5 * pow(max(0., cos(a + .95)), 22.) + .02) + lamp * (1.1 * pow(max(0., cos(a - 1.75)), 9.) + .9 * pow(max(0., cos(a + 2.2)), 10.) + .05); }
// loudness leaves the mic and rolls outwards, like speech: s is the distance from the mic
float loud(float s) { float a = t - s * 1.5; return .62 + .24 * sin(a * 2.3) * sin(a * .71 + 1.) + .20 * sin(a * 4.9 + 2. * sin(a * .9)); }
void main() {
  vec2 px = gl_FragCoord.xy - .5 * res;
  float side = sign(px.x), s = abs(px.x) / mic, y = px.y / mic, e = abs(px.x) / max(.5 * res.x, mic * .92), unit = dpr / mic;
  float env = pow(1. - smoothstep(.0, 1., e), .85) * smoothstep(1., .93, e);
  float amp = env * loud(s) * mix(.30, 1., level);
  vec3 tint = side < 0. ? RED : GREEN;
  tint = mix(tint, HOT, .62 * exp(-s * s * 3.2));
  vec3 col = vec3(0.);

  if (style == 0) { // silk: fine threads that fan out and fold over each other
    float sum = 0., halo = 0.;
    for (int i = 0; i < 22; i++) {
      float k = float(i) / 21., f = k - .5;
      float w = .60 * sin(s * 8.5 - t * 1.9 + f * 1.5) + .27 * sin(s * 15. - t * 2.7 - f * 2.6 + side * .5) + .20 * sin(s * 4.1 - t * .9 + f * 4.2);
      float yi = amp * .225 * w * (.45 + 1.1 * k);
      float slope = length(vec2(1., dFdx(yi) * mic));
      float d = abs(y - yi) / slope;
      float edge = .35 + .65 * pow(abs(f) * 2., 3.);
      sum += edge * smoothstep(1.35 * unit, .1 * unit, d);
      halo += edge * exp(-d * 44.);
    }
    col = tint * (sum * .55 + halo * .085) + HOT * sum * sum * .035;
    col *= (.35 + .65 * smoothstep(0., .5, env)) * smoothstep(1., .82, e);
  } else if (style == 1) { // glow: the wave seen out of focus, with one bright line through it
    float h1 = pow(.5 + .28 * sin(s * 15. - t * 2.4) + .22 * sin(s * 26. - t * 3.7 + side), 1.5);
    float h2 = pow(.5 + .30 * sin(s * 9. - t * 1.5 + 1.) + .20 * sin(s * 19. - t * 2.8), 1.4);
    float a1 = amp * (.035 + .125 * h1) + .004, a2 = amp * (.05 + .21 * h2) + .004;
    float b1 = exp(-pow(abs(y) / a1, 1.6)), b2 = exp(-pow(abs(y) / a2, 1.35));
    float yl = amp * .035 * sin(s * 10. - t * 2.4), d = abs(y - yl);
    float line = smoothstep(1.7 * unit, .2 * unit, d) + .55 * exp(-d * 95.);
    col = tint * (b2 * .42 + b1 * .55) + mix(tint, HOT, .7) * (line * .85 + b1 * b1 * .22);
    col *= smoothstep(0., .22, env);
  } else if (style == 3) { // aurora: curtains of light standing on the wave
    for (int j = 0; j < 3; j++) {
      float f = float(j), yb = -amp * (.05 + .05 * f) + amp * .13 * sin(s * (6.5 + f * 1.7) - t * (1.1 + .25 * f) + f * 2.1 + side * .4);
      float u = s * (7. + 3. * f) - t * (.55 + .12 * f) + f * 11. + side * 5., fold = u + 1.1 * noise(vec2(u * .6, t * .22 + f));
      float broad = noise(vec2(fold, f * 3.)), fine = noise(vec2(fold * 7. + y * 2.5, t * .5 + f * 9.));
      float ray = pow(broad, 1.5) * (.55 + .75 * fine);
      float h = amp * (.10 + .34 * broad) + .004, up = y - yb;
      float body = up > 0. ? exp(-up / h * 1.55) : exp(up / (h * .10 + .002));
      vec3 hue = mix(tint, side < 0. ? vec3(1., .16, .42) : vec3(.05, .75, .78), clamp(up / (h * 2.2), 0., .75));
      col += hue * body * ray * (1.25 - .2 * f) + mix(tint, HOT, .6) * exp(-abs(up) / (.006 + h * .05)) * ray * .40;
    }
    col *= smoothstep(0., .25, env);
  } else if (style == 4) { // ripple: arcs that spread from the mic, like the ones round the microphone in the logo
    float d = length(vec2(s, y * 1.08)), k = 7.2, ph = d * k - t * 1.25, id = floor(ph), f = fract(ph);
    float loudness = .55 + .75 * hash(vec2(id, side + 3.));
    float bend = abs(y) / mix(.15, .245, level), arc = exp(-pow(bend, 3.));
    float near = smoothstep(.22, .36, d) * pow(max(0., 1. - e), 1.15);
    float w = fwidth(ph), edge = smoothstep(1., 1. - 2.2 * w, f), tail = exp(-(1. - f) * 5.5), crest = exp(-(1. - f) * 34.);
    float a = arc * near * loudness * mix(.35, 1., level);
    col = tint * tail * edge * a * 1.5 + mix(tint, HOT, .72) * crest * edge * a * 1.5;
    col += tint * exp(-abs(y) * 26.) * env * .16;
  } else if (style == 5) { // chrome: ribbons of liquid metal turning over, like the mic's own
    float glowSum = 0.;
    for (int j = 0; j < 3; j++) {
      float f = float(j), turn = s * (6.2 + 1.3 * f) - t * (1.15 + .2 * f) + f * 2.1 + side * .35 + .5 * sin(s * 3.1 - t * .5 + f);
      float yc = amp * (.13 * sin(s * 7.4 - t * 1.5 + f * 1.25) + .05 * sin(s * 13. - t * 2.3 + f * 2.));
      float half_ = amp * (.085 - .014 * f) * sin(turn), hw = abs(half_) + 1.1 * unit;
      float rise = amp * (.962 * cos(s * 7.4 - t * 1.5 + f * 1.25) + .65 * cos(s * 13. - t * 2.3 + f * 2.)); // slope of the ribbon
      float slope = length(vec2(1., rise)), q = (y - yc) / slope, k = clamp(q / hw, -1., 1.) * sign(half_);
      float cover = smoothstep(hw + unit, hw - unit * .6, abs(q));
      vec3 lamp = mix(side < 0. ? RED : GREEN, HOT, .12), m = metal(turn + k * 1.5 + rise * .7, lamp);
      m = mix(lamp * .45 + HOT * .12, m, smoothstep(1.5, 6., hw / unit)) // seen edge on it is a plain thread, or it would sparkle
        * mix(.55, 1.15, level) * smoothstep(0., .16, env);
      col = mix(col, m, cover);
      glowSum += exp(-max(0., abs(q) - hw) * 30.);
    }
    col += tint * glowSum * .07 * smoothstep(0., .4, env);
  } else { // dust: thousands of points of light, thickest along the wave
    float sp = 5.5 * unit; 
    for (int j = 0; j < 2; j++) {
      vec2 q = vec2(s - t * (.010 + .008 * float(j)), y) / sp + float(j) * vec2(.5, 17.5);
      vec2 id = floor(q), r = vec2(hash(id + side * 7.), hash(id.yx + 3.1 + side * 7.));
      vec2 pt = (id + .2 + .6 * r - float(j) * vec2(.5, 17.5)) * sp; pt.x += t * (.010 + .008 * float(j));
      float yc = amp * .10 * sin(pt.x * 9. - t * 2.) + amp * .05 * sin(pt.x * 19. - t * 3.1 + side);
      float sd = amp * (.022 + .085 * abs(sin(pt.x * 6.3 - t * 1.5 + 1.))) + .003;
      float z = (pt.y - yc) / sd, dens = exp(-z * z * .5);
      float tw = .55 + .45 * sin(t * (2. + 4. * r.x) + r.y * 40.);
      float on = step(r.y * .92, dens) * dens * tw;
      float d = length(vec2(s, y) - pt);
      col += mix(tint, HOT, .55 * dens * r.x) * on * (smoothstep(1.5 * unit, .4 * unit, d) * 1.25 + .10 * exp(-d / unit * .45));
      col += tint * exp(-pow(abs(y - yc) / (sd * 2.4 + .01), 1.7)) * .06;
    }
    col *= smoothstep(0., .2, env);
  }
  col *= mix(.62, 1., level) * smoothstep(.02, .10, s); // the two sides meet behind the mic: hide the seam
  col = 1. - exp(-col * 1.35);
  col += (hash(gl_FragCoord.xy + fract(t)) - .5) / 255. * step(.002, max(col.r, max(col.g, col.b))); // hides banding
  col *= smoothstep(.5, .36, abs(gl_FragCoord.y / res.y - .5)); // never a hard top or bottom edge
  col = max(col, 0.);
  o = vec4(col, max(col.r, max(col.g, col.b)));
}`;
  function shader(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; }
  var pr = gl.createProgram();
  gl.attachShader(pr, shader(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { c.hidden = true; return; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['res', 'mic', 'dpr', 't', 'level', 'style'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

  var style = 0, level = 0, clock = 20, last = 0, seen = true, raf = 0;
  function size() {
    var d = Math.min(devicePixelRatio || 1, 1.75);
    c.width = Math.round(c.clientWidth * d); c.height = Math.round(c.clientHeight * d);
    gl.viewport(0, 0, c.width, c.height);
    gl.uniform2f(U.res, c.width, c.height); gl.uniform1f(U.mic, mic.clientHeight * d); gl.uniform1f(U.dpr, d);
    paint();
  }
  function paint() { gl.uniform1i(U.style, style); gl.uniform1f(U.t, clock); gl.uniform1f(U.level, level); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function live() { return document.body.classList.contains('live'); }
  function loop(now) {
    var dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    level += ((live() ? 1 : 0) - level) * (1 - Math.exp(-dt * 3.2)); // comes up over about a second
    clock += dt * (.55 + .45 * level);
    paint(); raf = seen ? requestAnimationFrame(loop) : 0;
  }
  function pick(name) {
    style = Math.max(0, STYLES.indexOf(name));
    document.querySelectorAll('[data-wave]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-wave') === STYLES[style])); });
    paint();
  }
  document.querySelectorAll('[data-wave]').forEach(function (b) {
    b.addEventListener('click', function () { var u = new URL(location.href); u.searchParams.set('wave', b.getAttribute('data-wave')); history.replaceState(null, '', u); pick(b.getAttribute('data-wave')); });
  });
  size(); pick(new URLSearchParams(location.search).get('wave') || 'silk');
  new ResizeObserver(size).observe(c);
  if (still) { new MutationObserver(function () { level = live() ? 1 : 0; paint(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] }); return; }
  new IntersectionObserver(function (x) { seen = x[0].isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }).observe(c);
})();
