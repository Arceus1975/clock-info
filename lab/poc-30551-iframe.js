// Does the 30551 trigger behave differently in a fresh srcdoc iframe document?
var print = (typeof print === 'function') ? print : function (m) { };
window.onerror = function (m) { print('IF ERR ' + m); return false; };
window.addEventListener('message', function (e) { try { print('IF msg ' + e.data); } catch (x) {} });

var inner = [
  "var firedInside=0,inAssign=false;",
  "function say(m){ parent.postMessage('S3i '+m,'*'); }",
  "window.onerror=function(m){say('ERR '+m);};",
  "function cp(proto,v1,v2){",
  " function setVia(object,value,handler){var embed=document.createElement('embed');embed.onload=handler;embed.type='text/html';Object.setPrototypeOf(proto,embed);document.body.appendChild(embed);inAssign=true;object.corrupted_prop=value;inAssign=false;embed.remove();}",
  " var o1={__proto__:proto}; o1.regular_prop=1;",
  " setVia(o1,v2,function(){if(inAssign)firedInside++;Object.setPrototypeOf(proto,null);o1.corrupted_prop=v1;});",
  " var o2={__proto__:proto}; o2.regular_prop=1;",
  " setVia(o2,v2,function(){if(inAssign)firedInside++;Object.setPrototypeOf(proto,null);o2.corrupted_prop=v1;o1.regular_prop=1.1;});",
  " return [o1,o2]; }",
  "try{",
  " var proto={}; var pair=cp(proto,1.1,[[1.1],{}]);",
  " say('firedInside='+firedInside);",
  " say('names1=['+Object.getOwnPropertyNames(pair[0]).join(',')+']');",
  " say('names2=['+Object.getOwnPropertyNames(pair[1]).join(',')+']');",
  " say('t1='+typeof pair[0].corrupted_prop+' t2='+typeof pair[1].corrupted_prop);",
  " say('done');",
  "}catch(e){say('threw '+e.name+' '+e.message);}"
].join('\n');

var ifr = document.createElement('iframe');
ifr.srcdoc = '<!DOCTYPE html><html><body><script>' + inner + '<\/script></body></html>';
document.body.appendChild(ifr);
print('IF appended');
