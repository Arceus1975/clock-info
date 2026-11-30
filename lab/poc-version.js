var print = (typeof print === 'function') ? print : function (m) { };
print('ver ua=' + navigator.userAgent);
try { print('ver keys=' + Object.keys(navigator).length); } catch (e) {}
try { print('ver wasm=' + (typeof WebAssembly) + ' bigint=' + (typeof BigInt)); } catch (e) {}
print('ver RESULT done');
