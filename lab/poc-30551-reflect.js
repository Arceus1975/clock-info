// Does bypassing the StoreIC (Reflect.set instead of plain assignment) for the
// outer store change the duplicate-descriptor outcome on the device?
var print = (typeof print === 'function') ? print : function (m) { };
window.onerror = function (m) { print('R ERR ' + m); return false; };

var firedInside = 0, inAssign = false;
createCorruptedPair = (proto, value_1, value_2) => {
  setPropertyViaEmbed = (object, value, handler) => {
    const embed = document.createElement('embed');
    embed.onload = handler;
    embed.type = 'text/html';
    Object.setPrototypeOf(proto, embed);
    document.body.appendChild(embed);
    inAssign = true;
    Reflect.set(object, 'corrupted_prop', value);
    inAssign = false;
    embed.remove();
  }
  const object_1 = { __proto__: proto };
  object_1.regular_prop = 1;
  setPropertyViaEmbed(object_1, value_2, () => {
    if (inAssign) firedInside++;
    Object.setPrototypeOf(proto, null);
    object_1.corrupted_prop = value_1;
  });
  const object_2 = { __proto__: proto };
  object_2.regular_prop = 1;
  setPropertyViaEmbed(object_2, value_2, () => {
    if (inAssign) firedInside++;
    Object.setPrototypeOf(proto, null);
    object_2.corrupted_prop = value_1;
    object_1.regular_prop = 1.1;
  });
  return [object_1, object_2];
}

var proto = {};
const [o1, o2] = createCorruptedPair(proto, 1.1, [[1.1], {}]);
print('R firedInside=' + firedInside);
print('R names1=[' + Object.getOwnPropertyNames(o1).join(',') + ']');
print('R names2=[' + Object.getOwnPropertyNames(o2).join(',') + ']');
print('R t1=' + typeof o1.corrupted_prop + ' t2=' + typeof o2.corrupted_prop);
print('R done');
