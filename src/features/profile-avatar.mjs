export const AVATAR_BUCKET='profile-avatars';
export const avatarPath=uid=>uid+'/avatar.jpg';
export const MAX_AVATAR_BYTES=262144;
export function cropRect(width,height,zoom=1,x=0,y=0){
  const size=Math.min(width,height)/Math.max(1,Math.min(3,zoom));
  return {size,x:(width-size)*(Math.max(-1,Math.min(1,x))+1)/2,y:(height-size)*(Math.max(-1,Math.min(1,y))+1)/2};
}
export function drawAvatar(canvas,img,zoom,x,y){
  const r=cropRect(img.naturalWidth,img.naturalHeight,zoom,x,y);
  canvas.width=canvas.height=320;
  const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,320,320);
  ctx.drawImage(img,r.x,r.y,r.size,r.size,0,0,320,320);
}
export async function encodeAvatar(canvas){
  for(const q of [.86,.72,.55,.4]){
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',q));
    if(blob&&blob.type==='image/jpeg'&&blob.size<=MAX_AVATAR_BYTES)return blob;
  }
  throw Error('avatar_too_large');
}
