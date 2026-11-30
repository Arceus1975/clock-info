// Force ephemeron_marking_.newly_discovered to overflow during the linear fallback.
// A chain longer than FLAG_ephemeron_fixpoint_iterations (default 10) makes V8 give up
// the fixpoint and run ProcessEphemeronsLinear; a wide fan-out behind every link fills
// newly_discovered so the collector takes the overflowed branch instead of key_to_values.
var DEPTH = 14, FAN = 50000, RUNS = 4;
var freed = 0, runs = 0;

function wideFanout() {
  var a = new Array(FAN);
  for (var i = 0; i < FAN; i++) a[i] = { v: i, s: "x" + i };
  return a;
}

function run() {
  runs++;
  var maps = [], keys = [], refs = [], fan = [];
  for (var i = 0; i < DEPTH; i++) {
    maps.push(new WeakMap());
    keys.push({ id: i });
    refs.push(new WeakRef(keys[i]));
  }
  // link: map[i] maps key[i] -> { next: key[i+1], fan }
  for (var j = 0; j < DEPTH - 1; j++) {
    var f = wideFanout();
    fan.push(f);
    maps[j].set(keys[j], { next: keys[j + 1], f: f });
  }
  maps[DEPTH - 1].set(keys[DEPTH - 1], { f: wideFanout() });

  // pressure so a real collection happens
  var keep = [];
  for (var s = 0; s < 12; s++) { var b = new Array(200000); b.fill(1.1); keep.push(b); }

  // keys 1.. are reachable only through the values; if any died, the chain is broken
  var dead = 0, firstDead = -1;
  for (var k = 1; k < DEPTH; k++) if (refs[k].deref() === undefined) { dead++; if (firstDead < 0 && k > 1) firstDead = k; }
  if (dead) freed++;
  print("ephem run=" + runs + " depth=" + DEPTH + " dead=" + dead + " firstDead=" + firstDead + " freed=" + freed);
  if (runs < RUNS) setTimeout(run, 120);
  else print("ephem RESULT runs=" + runs + " freed=" + freed);
}
run();
