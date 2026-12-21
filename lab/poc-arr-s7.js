// How large an ArrayBuffer will this V8 allocate? (CVE-2021-4102 mark_sweep
// primitive needs new ArrayBuffer(2**34), which RangeErrors here.)
var print = (typeof print === 'function') ? print : function (m) { };
window.onerror = function (m) { print('S7 ERR ' + m); return false; };
var sizes = [2 ** 34, 2 ** 33, 2 ** 32, 2 ** 31, 2 ** 30, 2 ** 29, 2 ** 28, 2 ** 27, 2 ** 26, 2 ** 25, 2 ** 24];
for (var i = 0; i < sizes.length; i++) {
  var s = sizes[i];
  try {
    var ab = new ArrayBuffer(s);
    print('S7 ok size=' + s + ' byteLength=' + ab.byteLength);
    ab = null;
    break;
  } catch (e) {
    print('S7 fail size=' + s + ' ' + e.name);
  }
}
try { var u64 = new BigUint64Array(2); print('S7 u64 ok'); } catch (e) { print('S7 u64 ' + e.name); }
print('S7 done');
