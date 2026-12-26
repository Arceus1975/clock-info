// Discriminator: does a setter defined by the interceptor handler get called by
// the outer store? pre-fix V8 (30551): likely not; post-fix SetSuperProperty: yes.
var print = (typeof print === 'function') ? print : function (m) { };
window.onerror = function (m) { print('F ERR ' + m); return false; };
var proto = {};
var o = { __proto__: proto };
var setterCalled = false, handlerRan = false;
var embed = document.createElement('embed');
embed.type = 'text/html';
embed.onload = function () {
  handlerRan = true;
  Object.setPrototypeOf(proto, null);
  Object.defineProperty(o, 'x', { configurable: true, set: function (v) { setterCalled = true; } });
};
Object.setPrototypeOf(proto, embed);
document.body.appendChild(embed);
o.x = 2;
embed.remove();
print('F handlerRan=' + handlerRan + ' setterCalled=' + setterCalled +
      ' own=[' + Object.getOwnPropertyNames(o).join(',') + '] v=' + o.x);
print('F done');
