var print = (typeof print === 'function') ? print : function (m) { };
window.onerror = function (m) { print('P ERR ' + m); return false; };
print('P ObjectProto x=' + Object.prototype.hasOwnProperty('x') + ' corrupted=' + Object.prototype.hasOwnProperty('corrupted_prop') + ' n=' + Object.getOwnPropertyNames(Object.prototype).length);
var e = document.createElement('embed');
e.type = 'text/html';
document.body.appendChild(e);
var p = Object.getPrototypeOf(e), i = 0;
while (p && i < 12) {
  var nm = Object.getOwnPropertyNames(p);
  print('P chain[' + i + '] n=' + nm.length + ' hasX=' + (nm.indexOf('x') >= 0) + ' hasCor=' + (nm.indexOf('corrupted_prop') >= 0));
  p = Object.getPrototypeOf(p); i++;
}
e.remove();
print('P done');
