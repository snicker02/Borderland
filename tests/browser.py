#!/usr/bin/env python3
"""GPU tests: python3 tests/browser.py   (needs playwright + Chrome)
Opens the app, then for every preset, formula, transform and territory map compiles the shader and compares the
distance at random points with the CPU twin (formula/de.js). Also checks undo after a formula change and PNG export."""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright
app = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=app)); threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_port}/'
SETUP = """async () => {
  const [{ defaults }, L, { PRESETS }, { localDE }, { sceneUniforms, specOf }, { fractalMapSource, VERT }, G] = await Promise.all(['formula/params.js', 'formula/library.js', 'formula/presets.js', 'formula/de.js', 'core/engine/renderer.js', 'core/engine/glsl.js', 'core/engine/gl.js'].map(f => import('/' + f)));
  const D = defaults(), jobs = window.jobs = [];
  for (const k in PRESETS) jobs.push(['preset ' + k, PRESETS[k].v]);
  for (const k of ['geode', 'trinity', 'bulbReef']) jobs.push(['edge ' + k, PRESETS[k].v, true]);
  L.FORMULAS.forEach((f, i) => jobs.push(['formula ' + f.id, { ...D, s2F: i }]));
  L.TRANSFORMS.forEach((t, i) => jobs.push(['transform ' + t.id, { ...D, s1T: i + 1, s1TT: 1, btT: i + 1 }]));
  for (let m = 0; m < 5; m++) for (const mix of [0, 1]) jobs.push([`map ${m} mix ${mix}`, { ...D, terrs: 3, mapType: m, mapRepeat: !!mix, mix, warpAmt: 0.4 }]);
  const gl = document.createElement('canvas').getContext('webgl'), N = 48; gl.getExtension('OES_texture_float'); gl.getExtension('WEBGL_color_buffer_float');
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = d => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, 1, 0, gl.RGBA, gl.FLOAT, d); for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST); for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE); return t; };
  gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer()); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex(null), 0); gl.viewport(0, 0, N, 1);
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 * 4 - 2;
  window.check = i => { const v = jobs[i][1], U = sceneUniforms(v), pts = Array.from({ length: N }, () => [rnd(), rnd(), rnd()]);
    if (jobs[i][2]) { const wo = localDE(v).weights; for (let k = 0, g = 0; k < N && g < 4e6; g++) { const p = [rnd(), rnd(), rnd()], e = 1 - Math.max(...wo(p)); if (e > 3e-6 && e < 1e-4) pts[k++] = p; } }   // the hair before a border, where only one formula may run
    const pr = G.compileProgram(gl, VERT, fractalMapSource(specOf(U)) + `uniform sampler2D u_pts; void main() { float t; float d = map(texture2D(u_pts, vec2(gl_FragCoord.x / ${N}., .5)).xyz, t); gl_FragColor = vec4(d, t, 0., 1.); }`);
    const t = tex(new Float32Array(pts.flatMap(p => [...p, 1]))); gl.useProgram(pr.prog); G.setUniforms(gl, pr, U); gl.uniform1i(gl.getUniformLocation(pr.prog, 'u_pts'), 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const px = new Float32Array(N * 4); gl.readPixels(0, 0, N, 1, gl.RGBA, gl.FLOAT, px); gl.deleteTexture(t); gl.deleteProgram(pr.prog); const m = localDE(v); let bad = 0, n = 0;
    pts.forEach((p, k) => { const a = m(p).d, b = px[k * 4]; if ([1, -1].some(s => Math.abs(m(p.map((x, j) => x * (1 + s * 1e-7 * (j + 1)))).d - a) > 2e-3 * Math.abs(a) + 1e-5)) return; n++; if (!(Math.abs(a - b) <= 0.03 * Math.abs(a) + 2e-3)) bad++; });   // points a float32 can't resolve are skipped
    return [bad, n]; };
  return jobs.map(j => j[0]);
}"""
fails = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    g = b.new_context(viewport={'width': 900, 'height': 600}, accept_downloads=True).new_page(); g.set_default_timeout(120000); errs = []
    g.on('pageerror', lambda e: errs.append(str(e)[:300])); g.route('**/*', lambda r: r.continue_() if r.request.url.startswith((url, 'blob:', 'data:')) else r.abort())
    g.goto(url); g.wait_for_function('window.__kit && __organon.renderer.live.samples > 0'); g.evaluate("() => { __organon.state.set('renderScale', .2); __organon.state.set('maxSamples', 1); }")
    r = g.evaluate("""async () => { const S = __organon.state, one = x => Object.assign(document.getElementById('grp-terrA').querySelector('select'), { value: x }).dispatchEvent(new Event('change')); S.set('s1P0', 0.1, 'ui');
      one(22); const a = [S.get('s1F'), S.get('s1P0')]; document.querySelector('.sk-top [title^=Undo], .sk-top [aria-label^=Undo]')?.click(); await new Promise(r => setTimeout(r, 200)); return [a, [S.get('s1F'), S.get('s1P0')]]; }""")
    ok = r == [[22, 0], [0, 0.1]]; fails += not ok; print('formula change + undo', 'ok' if ok else f'FAIL {r}')
    names = g.evaluate(SETUP); tested = 0
    for i, n in enumerate(names):
        try:
            bad, k = g.evaluate('i => check(i)', i); tested += k
            if bad > k * 0.05: fails += 1; print('FAIL', n, f'{bad}/{k} points differ')
        except Exception as e: fails += 1; print('FAIL', n, str(e)[:300])
    print(f'{len(names)} shaders, {tested} points compared, {fails} failed'); 
    if errs: fails += 1; print('page errors', errs)
    b.close()
sys.exit(1 if fails else 0)
