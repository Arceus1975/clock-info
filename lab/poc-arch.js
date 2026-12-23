var print = (typeof print === 'function') ? print : function (m) { };
print('ARCH platform=' + navigator.platform + ' ua=' + navigator.userAgent);
print('ARCH hw=' + (navigator.hardwareConcurrency) + ' mem=' + (navigator.deviceMemory));
try { var w = new WebAssembly.Memory({initial:1}); print('ARCH wasm ok'); } catch (e) { print('ARCH wasm err '+e.name); }
print('ARCH done');
