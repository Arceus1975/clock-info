var print = (typeof print === 'function') ? print : function (m) { };
window.onerror = function (m) { print('N ERR ' + m); return false; };
try {
  var r = eval('(function(){ var z = {a:1}; %DebugPrint(z); return 1; })()');
  print('N natives ok ' + r);
} catch (e) { print('N natives err ' + e.name + ': ' + e.message); }
try { print('N hint %DebugPrint ' + (typeof %DebugPrint)); } catch (e) { print('N hint err ' + e.name); }
print('N done');
