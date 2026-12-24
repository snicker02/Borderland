// Runs the cut guard off the main thread. A newer request drops the one in progress.
import './index.js';
import { measure } from './guard.js';
let latest = 0;
self.onmessage = async e => {
  const { id, values } = e.data; latest = id;
  const g = measure(values); let t = performance.now(), r;
  while (!(r = g.next()).done) if (performance.now() - t > 25) { await new Promise(f => setTimeout(f)); if (latest !== id) return; t = performance.now(); }
  self.postMessage({ id, ...r.value });
};
self.postMessage({ ready: true });
