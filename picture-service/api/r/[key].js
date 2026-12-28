// Room Pictures: a tiny MCP server with one tool. It edits a real room photo through Vercel AI Gateway.
// The last part of the URL is the key; only its SHA-256 is stored (KEY_HASH), so the URL itself is the secret.
import {createHash,timingSafeEqual} from 'node:crypto';
import sharp from 'sharp';
const MODEL=process.env.IMAGE_MODEL||'google/gemini-3.1-flash-image';
const TOOL={name:'reimagine_room',description:'Edits a photo of a room to show proposed design changes and returns the new photo. Costs a few cents per picture.',
 annotations:{title:'Make a room picture',readOnlyHint:false,destructiveHint:false,idempotentHint:false,openWorldHint:true},
 inputSchema:{type:'object',required:['instructions','images'],additionalProperties:false,properties:{instructions:{type:'string',maxLength:8000},images:{type:'array',minItems:1,maxItems:8,description:'Base64 JPEG. The first is the photo to edit; the rest are other angles and example pieces, as the instructions say.',items:{type:'string',maxLength:1400000}}}}};
const allowed=k=>{const h=createHash('sha256').update(String(k||'')).digest(),w=Buffer.from(process.env.KEY_HASH||'','hex');return w.length===32&&timingSafeEqual(h,w)};
class Bad extends Error{}
export async function makePicture({instructions,images},token,post=fetch){
 if(typeof instructions!=='string'||!instructions.trim()||instructions.length>8000)throw new Bad('Instructions are missing or too long.');
 if(!Array.isArray(images)||!images.length||images.length>8||images.some(x=>typeof x!=='string'))throw new Bad('Send one to eight photos.');
 const f=new FormData();f.append('model',MODEL);f.append('prompt',instructions);let size;
 for(const [i,b] of images.entries()){let j;try{const s=sharp(Buffer.from(b,'base64'),{limitInputPixels:4e7}).rotate();j=await s.jpeg({quality:88}).toBuffer({resolveWithObject:true})}catch{throw new Bad(`Photo ${i+1} could not be opened.`)}size??=j.info;f.append(images.length>1?'image[]':'image',new Blob([j.data],{type:'image/jpeg'}),`photo${i+1}.jpg`)}
 const r=await post('https://ai-gateway.vercel.sh/v1/images/edits',{method:'POST',headers:{authorization:`Bearer ${token}`},body:f,signal:AbortSignal.timeout(170000)});
 const t=await r.text();let o;try{o=JSON.parse(t)}catch{}
 if(!r.ok){console.error('gateway',r.status,t.slice(0,600));throw new Bad(r.status===402||/credit|billing|payment|budget|quota/i.test(t)?'NO_CREDIT':r.status===429?'BUSY':/safety|moderation|policy/i.test(t)?'REFUSED':`FAILED_${r.status}`)}
 const b=o?.data?.[0]?.b64_json;if(!b){console.error('gateway gave no image',t.slice(0,300));throw new Bad('REFUSED')}
 // same shape as the photo it came from, small enough to send back
 return(await sharp(Buffer.from(b,'base64')).resize(size.width>=size.height?{width:1280}:{height:1280}).jpeg({quality:80,mozjpeg:true}).toBuffer()).toString('base64')}
export default async function handler(req,res){
 res.setHeader('cache-control','no-store');
 if(!allowed(req.query.key))return res.status(404).json({error:'Not found'});
 if(req.method!=='POST'){res.setHeader('allow','POST');return res.status(405).json({error:'POST only'})}
 const one=async m=>{if(!m||m.jsonrpc!=='2.0')return{jsonrpc:'2.0',id:null,error:{code:-32600,message:'Invalid request'}};if(m.id===undefined)return null;const ok=result=>({jsonrpc:'2.0',id:m.id,result});
  if(m.method==='initialize')return ok({protocolVersion:m.params?.protocolVersion||'2025-06-18',capabilities:{tools:{}},serverInfo:{name:'room-pictures',title:'Room Pictures',version:'1.0.0'}});
  if(m.method==='ping')return ok({});if(m.method==='tools/list')return ok({tools:[TOOL]});
  if(m.method==='tools/call'){if(m.params?.name!==TOOL.name)return{jsonrpc:'2.0',id:m.id,error:{code:-32602,message:'Unknown tool'}};
   try{return ok({content:[{type:'image',mimeType:'image/jpeg',data:await makePicture(m.params.arguments||{},req.headers['x-vercel-oidc-token']||process.env.VERCEL_OIDC_TOKEN)}]})}
   catch(e){if(!(e instanceof Bad))console.error(e);return ok({isError:true,content:[{type:'text',text:e instanceof Bad?e.message:e?.name==='TimeoutError'?'TIMEOUT':'FAILED'}]})}}
  return{jsonrpc:'2.0',id:m.id,error:{code:-32601,message:'Method not found'}}};
 const b=req.body,out=Array.isArray(b)?(await Promise.all(b.slice(0,10).map(one))).filter(Boolean):await one(b);
 if(!out||Array.isArray(out)&&!out.length)return res.status(202).end();res.status(200).json(out)}
