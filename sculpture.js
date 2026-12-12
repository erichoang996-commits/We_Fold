// A closed, pleated strip. Each cross-section is a softly squared superellipse.
function sculpture(canvas, initial = 0) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    failIfMajorPerformanceCaveat: true,
  })
  if (!gl) return
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  if (info && /swiftshader|llvmpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))) return
  const program = gl.createProgram()
  function shader(type, source) {
    const s = gl.createShader(type)
    gl.shaderSource(s, '#version 300 es\nprecision highp float;\n' + source)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s))
    gl.attachShader(program, s)
  }
  shader(
    gl.VERTEX_SHADER,
    `
    uniform float phase, morph;
    uniform vec2 tilt;
    out vec3 pos;
    out float ridge, ambient;
    const float pi=3.14159265;
    mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
      int x=gl_VertexID/48;
      int y=gl_VertexID%48;
      float u=float(x)*pi/80., v=float(y)*pi/24.;
      ridge=float(x%2);
      vec2 side=vec2(cos(v),sin(v));
      side*=step(vec2(.00001),abs(side));side=sign(side)*pow(abs(side),vec2(.43));
      float t=phase;
      float f=sin(u*3.+t*2.);
      float r=.588+.049*f;
      float w=.324*(.92+.08*cos(3.*u+t*2.));
      float h=.237;
      float bend=.24;
      float twist=1.5;
      if(morph>1.5){
        r=.53+.16*sin(4.*u+t*2.);
        h=.14;w=.23;twist=2.;bend=.28;
      }else if(morph>.5){
        r=.59;h=.093;w=.373;twist=1.;bend=.33;
      }
      side*=vec2(w,h)*(.80+.20*ridge);
      side=rot(u*twist+.4+t)*side;
      pos=vec3((r+side.x)*vec2(cos(u),sin(u)),side.y+bend*cos((morph>1.5?2.:3.)*u+t*2.+.5));
      ambient=clamp(.7+side.x*1.28+.23*ridge,.18,1.);
      pos.yz=rot(.67+tilt.y)*pos.yz;
      pos.xz=rot(tilt.x-.12)*pos.xz;
      pos.xy=rot(.60)*pos.xy;
      gl_Position=vec4(pos.xy*.924,-pos.z*.69,1.);
    }`,
  )
  shader(
    gl.FRAGMENT_SHADER,
    `
    in vec3 pos;
    in float ridge, ambient;
    out vec4 color;
    void main(){
      vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
      vec3 key=normalize(vec3(-.52,.8,.55));
      float d=dot(n,key);
      float a=ambient*(.51+.49*d)*(.91+.23*pos.y)+.038;
      vec3 lime=mix(vec3(.028,.073,.016),vec3(.51,1.,.018),smoothstep(.05,.73,a));
      float rim=pow(1.-abs(n.z),4.);
      float shine=pow(max(0.,dot(n,normalize(key+vec3(0,0,1)))),14.);
      lime+=vec3(.35,.17,.48)*(shine*.44+rim*.22+.25*smoothstep(.92,1.,ridge)+.42*smoothstep(.63,1.,a));
      color=vec4(lime,1.);
    }`,
  )
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  // Indexed strips reuse the same vertex at the edges of adjacent facets.
  const indices = []
  for (let x = 0; x < 160; x++)
    for (let y = 0; y < 48; y++) {
      const a = x * 48 + y,
        b = x * 48 + ((y + 1) % 48)
      indices.push(a, a + 48, b + 48, a, b + 48, b)
    }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW)
  let limit = 1250,
    frames = 0,
    sample = 0
  const loc = (name) => gl.getUniformLocation(program, name)
  const phase = loc('phase'),
    tilt = loc('tilt'),
    morph = loc('morph')
  let shape = initial,
    angle = 0,
    dx = 0,
    dy = 0,
    tx = 0,
    ty = 0,
    last = 0,
    id = 0,
    visible = true
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches
  function paint() {
    gl.uniform1f(phase, angle)
    gl.uniform2f(tilt, dx, dy)
    gl.uniform1f(morph, shape)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
  }
  function resize() {
    const w = Math.min(limit, Math.round(canvas.clientWidth * devicePixelRatio * 1.15))
    if (w > 0 && canvas.width !== w) {
      canvas.width = canvas.height = w
      gl.viewport(0, 0, w, w)
    }
    paint()
  }
  function loop(now) {
    id = 0
    if (!visible || document.hidden || !playing) return
    if (now - last >= 16) {
      if (!sample) sample = now
      if (++frames >= 24) {
        if (now - sample > 1800 && canvas.width > 410) {
          limit = Math.floor(canvas.width * 0.76)
          resize()
        }
        frames = 0
        sample = now
      }
      angle += Math.min(now - last, 95) * 0.00014
      dx += (tx - dx) * 0.09
      dy += (ty - dy) * 0.09
      last = now
      paint()
    }
    start()
  }
  function start() {
    if (!id && playing && visible && !document.hidden) id = requestAnimationFrame(loop)
  }
  canvas.onpointermove = (e) => {
    const box = canvas.getBoundingClientRect()
    tx = ((e.clientX - box.left) / box.width - 0.5) * 0.68
    ty = ((e.clientY - box.top) / box.height - 0.5) * 0.68
  }
  canvas.onpointerleave = () => {
    tx = ty = 0
  }
  resize()
  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    sample = frames = 0
    start()
  }).observe(canvas)
  document.addEventListener('visibilitychange', start)
  canvas.addEventListener('webglcontextlost', () => {
    playing = false
    canvas.hidden = true
  })
  start()
  return {
    select(i) {
      shape = i
      angle = 0
      paint()
    },
    pause(value) {
      playing = !value
      sample = frames = 0
      start()
    },
  }
}
