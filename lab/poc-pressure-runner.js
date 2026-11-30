// Keeps real allocation pressure on while a PoC runs, so its freeing step can
// actually trip a collection. Proven necessary: finalizer oracle shows collections
// only occur under this much churn.
var pressureOn = true;
var churn = [];
function pressure() {
  if (!pressureOn) return;
  var batch = [];
  for (var i = 0; i < 400; i++) { var a = new Float64Array(1 << 14); a[0] = i; batch.push(a); }
  churn = batch;                       // drop the previous batch
  setTimeout(pressure, 40);
}
pressure();
print('pressure started');

var s = document.createElement('script');
s.src = 'lab/poc-37975-vary.js';
s.onload = function () { print('pressure+script-loaded'); };
s.onerror = function () { print('pressure+script-error'); };
document.body.appendChild(s);
