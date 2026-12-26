// Does a property the interceptor handler sets on the receiver actually stick?
var print = (typeof print === 'function') ? print : function (m) { };
window.onerror = function (m) { print('S ERR ' + m); return false; };
var proto = {};
var o = { __proto__: proto };
var handlerRan = false, setterCalled = false;
var embed = document.createElement('embed');
embed.type = 'text/html';
embed.onload = function () {
  handlerRan = true;
  Object.setPrototypeOf(proto, null);
  o.marker = 42;
  Object.defineProperty(o, 'x', { configurable: true, get: function () { return 'G'; }, set: function (v) { setterCalled = true; } });
};
Object.setPrototypeOf(proto, embed);
document.body.appendChild(embed);
o.x = 2;
embed.remove();
print('S handlerRan=' + handlerRan + ' setterCalled=' + setterCalled +
      ' names=[' + Object.getOwnPropertyNames(o).join(',') + '] marker=' + o.marker + ' x=' + o.x);
print('S done');
