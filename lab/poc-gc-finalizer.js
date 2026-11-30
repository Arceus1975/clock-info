// Can a collection be provoked from this page at all?
// FinalizationRegistry + WeakRef are the direct oracle: if 'collected' or a dead
// WeakRef ever appears, the GC really ran.
var collected = 0, deadRefs = 0, rounds = 0;
var reg = new FinalizationRegistry(function () { collected++; });
var refs = [];

function allocPressure(n) {
  var keep = [];
  for (var i = 0; i < n; i++) {
    var a = new Float64Array(1 << 14);      // 128 KB each
    a[0] = i;
    if (i % 8 === 0) { var o = { big: a }; refs.push(new WeakRef(o)); reg.register(o, i); }
    keep.push(a);
  }
  return keep;
}

var i = 0;
function tick() {
  rounds++;
  var keep = allocPressure(400);
  // drop refs to earlier rounds by replacing the keep set
  window._keep = keep;
  var dead = 0;
  for (var k = 0; k < refs.length; k++) if (refs[k].deref() === undefined) dead++;
  deadRefs = dead;
  print('gcf round=' + rounds + ' collected=' + collected + ' dead=' + deadRefs);
  if (rounds < 12) setTimeout(tick, 250);
  else print('gcf RESULT rounds=' + rounds + ' collected=' + collected + ' dead=' + deadRefs);
}
tick();
