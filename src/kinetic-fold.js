// A twisted metal strip. The same mesh renders the still and the interactive portfolio tile.
function createFold(gl) {
  const program = gl.createProgram()
  function attach(type, source) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, '#version 300 es\nprecision highp float;\n' + source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  attach(
    gl.VERTEX_SHADER,
    `
    uniform float t;
    uniform vec2 tilt;
    uniform int kind;
    out vec3 n, pos;
    out vec2 uv;
    out float shade;
    const float tau=6.283185307;
    mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    vec3 curve(float u){
      if(kind==1) return vec3(vec2(cos(u),sin(u))*(.545+.092*sin(3.*u)),.25*sin(3.*u));
      if(kind==2) return vec3(.53*sin(u),.46*sin(2.*u),.32*cos(u));
      return vec3(.209*(sin(u)+2.*sin(2.*u)),.209*(cos(u)-2.*cos(2.*u)),.202*sin(3.*u));
    }
    vec3 strip(float u, float v){
      vec3 l = normalize(curve(u+.0015)-curve(u-.0015));
      vec3 h = normalize(cross(l, vec3(0.,0.,1.)));
      vec3 w = cross(h,l);
      float roll = .7+t*.42+2.*u+.27*sin(3.*u-t);
      vec2 s=vec2(cos(v),sin(v));
      vec2 d= s * (1.0+.19*(1.0-s*s));
      vec2 radial = kind==0 ? vec2(.224,.148) : vec2(.282,.14);
      d=rot(roll)*(d*radial);
      return curve(u)+d.x*h+d.y*w;
    }
    vec3 turn(vec3 p) {
      p.xy=rot(.43+.22*sin(t*.6))*p.xy;
      p.yz=rot(.42+.23*sin(t*.8)+tilt.y)*p.yz;
      p.xz=rot(-.31+.36*sin(t*.52)+tilt.x)*p.xz;
      p.xy=rot(.6)*p.xy;
      return p;
    }
    void main(){
      uv=vec2(float(gl_VertexID/65)/384.,float(gl_VertexID%65)/64.)*tau;
      float u=uv.x,v=uv.y;
      vec3 p=strip(u,v);
      vec3 a=strip(u+.002,v)-strip(u-.002,v);
      vec3 b=strip(u,v+.002)-strip(u,v-.002);
      vec3 normal=normalize(cross(a,b));
      if(dot(normal,p-curve(u))<0.)normal=-normal;
      n=turn(normal);
      pos=turn(p);
      float occ=0.;
      for(int j=0;j<24;j++){
        vec3 ray=curve(float(j)*tau/24.)-p;
        float d=length(ray);
        occ+=max(0.,dot(normal,ray)/d)*(1.-smoothstep(.12,.76,d));
      }
      shade=exp(-.66*occ);
      pos.y+=kind==0?-.008:0.;
      gl_Position=vec4(pos.xy*(kind==0?1.07:1.025),-pos.z*.75,1.);
    }
  `,
  )
  attach(
    gl.FRAGMENT_SHADER,
    `
    in vec3 n, pos;
    in vec2 uv;
    in float shade;
    out vec4 color;
    float band(float y,float size,float blur) {return 1.-smoothstep(size-blur,size+blur,abs(y));}
    vec3 studio(vec3 r){
      float y=r.y+.17*r.x;
      float x=r.x-.22*r.y;
      vec3 light=vec3(.039,.042,.048);
      float ceiling=smoothstep(.025,.80,y);
      light+=vec3(.76,.81,.89)*ceiling*(.82-.38*r.z);
      light+=vec3(.57,.61,.65)*band(y-.22,.145,.15)*smoothstep(-.4,.85,-r.z);
      light+=vec3(1.)*band(y-.51,.099,.045)*smoothstep(-.25,.25,-x);
      light+=vec3(.88,.89,.91)*band(x+.65,.17,.052)*smoothstep(-.7,.16,r.z)*smoothstep(-.91,.0,r.y);
      light+=vec3(.62,.65,.69)*band(y+.52,.206,.14)*smoothstep(-.46,.17,-r.z);
      light+=vec3(.88,.9,.92)*band(x-.68,.026,.017)*smoothstep(.0,.25,r.z);
      light+=vec3(.74,.77,.8)*band(y+.18,.019,.011)*smoothstep(.1,.3,-r.z);
      light+=vec3(.96)*band(y+.68,.052,.028)*smoothstep(.2,.5,r.z);
      light+=vec3(.38,.45,.58)*smoothstep(.3,.99,r.x)*(1.-smoothstep(.16,.9,r.z));
      float lime=band(y+.80-.18*r.x,.094,.038)*(1.-smoothstep(.0,.63,r.z))
        +band(x-.88,.095,.06)*smoothstep(.25,.78,-r.z);
      return mix(light,vec3(.63,1.,.065)*(.72+.28*lime),clamp(lime,0.,1.));
    }
    void main(){
      vec3 normal=normalize(n);
      vec3 eye=normalize(vec3(0.,0.,5.)-pos);
      vec3 r=reflect(-eye,normal);
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
      vec3 ref=studio(r);
      float edge=pow(1.-abs(dot(normal,eye)),3.);
      vec3 base=ref*shade+vec3(.21,.23,.24)*edge;
      float w=uv.y+.10*sin(3.*uv.x);
      float trim=band(cos(w)-.46,.045,.015);
      float pin=band(cos(w)-.56,.009,.006);
      vec3 enamel=vec3(.63,1.,.05)*(.68+.28*normal.y+.12*normal.z)+ref*.24;
      base=mix(base,enamel*shade,trim+pin);
      color=vec4(base+grain*.019,1.);
    }
  `,
  )
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  const indices = []
  for (let i = 0; i < 384; i++)
    for (let j = 0; j < 64; j++) {
      const a = i * 65 + j
      indices.push(a, a + 65, a + 66, a, a + 66, a + 1)
    }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW)
  const [time, tilt, kind] = ['t', 'tilt', 'kind'].map((k) => gl.getUniformLocation(program, k))
  return (t, x, y, k = 0) => {
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
    gl.uniform1f(time, t)
    gl.uniform2f(tilt, x, y)
    gl.uniform1i(kind, k)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
  }
}

// Keep the first frame in the HTML for fast paint, low-power devices and readers who prefer less motion.
function installFold() {
  const area = document.querySelector('.fold-scene')
  if (!area) return
  const canvas = area.querySelector('canvas')
  const image = area.querySelector('img')
  const trigger = area.querySelector('.fold-pause')
  const counter = area.querySelector('output')
  const media = matchMedia('(prefers-reduced-motion: reduce)')
  const front = area
  let frame = 0,
    last = 0,
    phase = 0,
    figure = 0,
    tx = 0,
    ty = 0,
    x = 0,
    y = 0
  let paint,
    visible = false,
    paused = media.matches,
    tried = false
  let cap = 1100,
    slow = 0
  function resize() {
    const size = Math.min(cap, Math.ceil(canvas.clientWidth * devicePixelRatio))
    if (size > 0 && size !== canvas.width) {
      canvas.width = canvas.height = size
      paint?.(phase, x, y, figure)
    }
  }
  function fallback() {
    paint = null
    canvas.hidden = true
    image.style.opacity = '1'
    trigger.hidden = true
    area.classList.remove('live')
  }
  function start() {
    if (tried) return
    tried = true
    try {
      const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: true,
        failIfMajorPerformanceCaveat: true,
        powerPreference: 'low-power',
      })
      if (!gl) return
      const debug = gl.getExtension('WEBGL_debug_renderer_info')
      if (debug && /swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))) return
      canvas.addEventListener('webglcontextlost', fallback)
      paint = createFold(gl)
      resize()
      new ResizeObserver(resize).observe(area)
      trigger.hidden = false
    } catch {
      fallback()
    }
  }
  function run(now) {
    frame = 0
    if (!visible || document.hidden || paused || !paint) return
    const dt = now - last
    if (dt >= 1000 / 45) {
      if (dt > 75 && last && ++slow >= 10) {
        slow = 0
        if (cap <= 480) return fallback()
        cap = Math.max(480, Math.round(cap * 0.67))
        resize()
      }
      const step = Math.min(dt, 60)
      last = now
      phase += step * 0.00024
      const k = 1 - Math.exp(-step / 230)
      x += k * (tx - x)
      y += k * (ty - y)
      paint(phase, x, y, figure)
      if (!area.classList.contains('live')) {
        area.classList.add('live')
        image.style.opacity = '0'
      }
    }
    frame = requestAnimationFrame(run)
  }
  function schedule() {
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    if (!visible || document.hidden || paused) return
    start()
    if (paint) {
      last = 0
      frame = requestAnimationFrame(run)
    }
  }
  function pause(on) {
    paused = on
    trigger.classList.toggle('stopped', on)
    trigger.setAttribute('aria-label', trigger.dataset[on ? 'play' : 'pause'])
    schedule()
  }
  trigger.onclick = () => pause(!paused)
  media.addEventListener('change', () => pause(media.matches))
  function choose(direction) {
    figure = (figure + direction + 3) % 3
    phase = 0
    image.src =
      window.kfOffline?.files['chrome-' + figure + '.webp'] ||
      image.src.replace(/chrome-\d\.webp/, 'chrome-' + figure + '.webp')
    counter.textContent = '0' + (figure + 1)
    if (paint) paint(phase, x, y, figure)
    if (!media.matches)
      area
        .querySelector('.fold-object')
        .animate([{ opacity: 0.3, transform: 'rotate(-9deg) scale(.84)' }, {}], {
          duration: 550,
          easing: 'cubic-bezier(.18,.7,.2,1)',
        })
  }
  area.querySelector('[data-back]').onclick = () => choose(-1)
  area.querySelector('[data-forward]').onclick = () => choose(1)
  front.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || !visible || paused || !paint) return
    tx = (e.clientX / innerWidth - 0.5) * 0.96
    ty = (e.clientY / innerHeight - 0.5) * 0.78
  })
  front.addEventListener('pointerleave', () => {
    tx = ty = 0
  })
  let swipe
  const object = area.querySelector('.fold-object')
  object.addEventListener(
    'touchstart',
    (e) => {
      swipe = e.touches.length === 1 ? e.touches[0] : null
    },
    { passive: true },
  )
  object.addEventListener(
    'touchend',
    (e) => {
      if (!swipe) return
      const dx = e.changedTouches[0].clientX - swipe.clientX,
        dy = e.changedTouches[0].clientY - swipe.clientY
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.6) choose(dx < 0 ? 1 : -1)
      swipe = null
    },
    { passive: true },
  )
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    schedule()
  }).observe(area)
  document.addEventListener('visibilitychange', schedule)
}
installFold()
