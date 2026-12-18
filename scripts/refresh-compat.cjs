// Local compatibility patch for the bundled supabase-js 2.45.4 only.
// GoTrue treats generic 429 as permanent and removes the session. Mark only
// refresh throttling as retryable; sessionTransport owns its Retry-After window.
// Re-evaluate (and remove if upstream fixes it) whenever the vendor file changes.
const fs=require('node:fs');
const path=require('node:path').resolve(__dirname,'../supabase.min.js');
let code=fs.readFileSync(path,'utf8');
if(!code.includes('supabase-js@2.45.4/'))throw Error('Review refresh policy against the new SDK');
for(const [before,after] of [
 ['if(a.ok||await F(a),', 'if(a.status===429&&s.endsWith("/token?grant_type=refresh_token"))throw new R("Refresh temporarily limited",429);if(a.ok||await F(a),'],
 ['return t&&I(t)&&Date.now()+s-i<te','return t&&I(t)&&t.status!==429&&Date.now()+s-i<te']
]){
 if(code.includes(after))continue;
 if(code.split(before).length!==2)throw Error('SDK changed');
 code=code.replace(before,after);
}
if(process.argv.includes('--check')){
 if(code!==fs.readFileSync(path,'utf8'))throw Error('Missing SDK refresh patch');
}else fs.writeFileSync(path,code);
