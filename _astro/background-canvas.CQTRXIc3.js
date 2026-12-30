function e(e){let t=/\bid=["']([a-z][a-z0-9-]{0,79})["']/i.exec(e.html)?.[1],n=JSON.stringify(e.script).replace(/</g,`\\u003c`);return`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="
  default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline';
  img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'">
<title>Decorative background</title>
<style>
  html, body { margin: 0; overflow: hidden; width: 100%; height: 100% }
  canvas { display: block; width: 100%; height: 100% }
</style>
<canvas${t?` id="${t}"`:``}></canvas>
<script>
(() => {
  const animated = ${e.animated};
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const start = performance.now();
  let draw, width, height;
  let last = -Infinity;
  let stopped = false;
  let ready = false;

  function report(type, message = '') {
    parent.postMessage({ ssbBackground: type, message }, '*');
  }

  function fail(error) {
    if (stopped) return;
    stopped = true;
    report('error', String(error?.message || error).slice(0, 300));
  }

  function paint(now) {
    if (stopped) return;
    if (now - last >= 1000 / 30) {
      last = now;
      try {
        draw(canvas, ctx, width, height, (now - start) / 1000);
      } catch (error) {
        return fail(error);
      }
      if (!ready) {
        ready = true;
        report('ready');
      }
    }
    if (animated) requestAnimationFrame(paint);
  }

  function resize() {
    if (stopped) return;
    width = Math.max(1, innerWidth);
    height = Math.max(1, innerHeight);
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.min(8192, Math.ceil(width * ratio));
    canvas.height = Math.min(8192, Math.ceil(height * ratio));
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    last = -Infinity;
    if (!animated) paint(performance.now());
  }

  addEventListener('error', event => fail(event.error || event.message));
  addEventListener('unhandledrejection', event => fail(event.reason));
  try {
    if (!ctx) throw new Error('Canvas is unavailable.');
    draw = new Function('canvas', 'ctx', 'width', 'height', 'time', ${n});
    addEventListener('resize', resize);
    resize();
    if (animated) requestAnimationFrame(paint);
  } catch (error) {
    fail(error);
  }
})();
<\/script>
</html>`}export{e as t};