/* ===== دکمهٔ عقب گوشی و سوایپ عقب: هر لایهٔ باز یک ورودی در تاریخچه ===== */
const H={d:0,pending:null};
function hLayers(){const L=[];if(typeof S=='undefined'||!S||!S.me)return L;
 if(S.pg&&S.pg!='home')L.push('pg');if(S.pg=='pf'&&S.pfp)L.push('pfp');
 const pa=document.getElementById('pa');if(pa&&!pa.hidden)L.push('pa');
 for(const l of [1,2,3]){const w=document.getElementById('sh'+l);if(w&&!w.dataset.cl)L.push('sh'+l)}return L}
function hClose(){const L=hLayers(),t=L[L.length-1];
 if(t&&t.startsWith('sh'))closeSheet(+t.slice(2));
 else if(t=='pa')closePrint();
 else if(t=='pfp'){if(S.pfp=='nt'){S.pfp=null;S.pg='home'}else S.pfp=null;home();window.scrollTo(0,0)}
 else if(t=='pg'){S.pfp=null;S.pg='home';home();window.scrollTo(0,0)}}
function hsync(){
 // Wait for the active entry to change before pushing a newly opened layer.
 if(H.pending!==null)return;
 const d=hLayers().length;
 if(d>H.d){for(let k=H.d+1;k<=d;k++)history.pushState({i:k},'');H.d=d}
 else if(d<H.d){H.pending=d;history.go(d-H.d)}
}
let _hT=0;function hSched(){clearTimeout(_hT);_hT=setTimeout(hsync,0)}
addEventListener('popstate',e=>{
 const i=(e.state&&e.state.i)||0;
 const reachedPending=H.pending===i;
 H.pending=null;
 if(!reachedPending&&i<H.d){
  let n=6;while(hLayers().length>i&&n-->0)hClose();
 }
 H.d=i;hSched()});
{const _os=openSheet;openSheet=function(){const w=_os.apply(this,arguments);hSched();return w};
 const _cs=closeSheet;closeSheet=function(lv,now){const w=document.getElementById('sh'+lv);if(w&&!now)w.dataset.cl='1';const r=_cs.apply(this,arguments);hSched();return r};
 const _cp=closePrint;closePrint=function(){const r=_cp.apply(this,arguments);hSched();return r};
 const pa=document.getElementById('pa');if(pa)new MutationObserver(hSched).observe(pa,{attributes:true,attributeFilter:['hidden']})}
try{const st=history.state;if(st&&st.i>0){H.d=st.i;H.pending=0;history.go(-st.i)}else history.replaceState({i:0},'')}catch(e){H.d=0;H.pending=null}

function polishVisibleText(root){if(!root||root.closest?.('script,style,textarea,input,select,[contenteditable]'))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!n.parentElement||n.parentElement.closest('script,style,textarea,input,select,[contenteditable],.bank-copy,a[href],.copyable,.latin'))continue;let v=n.nodeValue;v=v.replace(/([0-9۰-۹]{1,2}:[0-9۰-۹]{2})\s*[–—-]\s*([0-9۰-۹]{1,2}:[0-9۰-۹]{2})/g,'\u2067$1 تا $2\u2069').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);if(v!==n.nodeValue)n.nodeValue=v;}}
const uiPolishObserver=new MutationObserver(records=>{for(const x of records){if(x.type==='characterData'){if(x.target.parentElement)polishVisibleText(x.target.parentElement);}else for(const n of x.addedNodes){if(n.nodeType===1)polishVisibleText(n);else if(n.nodeType===3&&n.parentElement)polishVisibleText(n.parentElement);}}});
uiPolishObserver.observe(document.body,{childList:true,subtree:true,characterData:true});
