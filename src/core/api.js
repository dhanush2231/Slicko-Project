// Gateway adapter only. No backend is bundled. No token persistence.
const base=(import.meta.env?.VITE_API_BASE||'/api/v1').replace(/\/$/,'');
let accessToken='',refreshToken='',refreshing=null;
export const session={set(d){accessToken=d.accessToken||'';refreshToken=d.refreshToken||''},clear(){accessToken='';refreshToken=''}};
export async function request(path,{method='GET',body,key,signal,retry=true}={}){
 const cid=crypto.randomUUID();const execute=async()=>{const ctrl=new AbortController();const timeout=setTimeout(()=>ctrl.abort(),15000);const abort=()=>ctrl.abort();signal?.addEventListener('abort',abort,{once:true});
 try{const res=await fetch(base+path,{method,credentials:'include',headers:{Accept:'application/json','X-Correlation-Id':cid,...(accessToken?{Authorization:'Bearer '+accessToken}:{}),...(body?{'Content-Type':'application/json'}:{}),...(key?{'Idempotency-Key':key}:{})},body:body?JSON.stringify(body):undefined,signal:ctrl.signal});
 if(res.status===204)return null;const data=await res.json();if(!res.ok)throw Object.assign(Error(data.message||'Request could not be completed'),{status:res.status,code:data.code,fieldErrors:data.fieldErrors,correlationId:res.headers.get('X-Correlation-Id')});return data.data;
 }finally{clearTimeout(timeout);signal?.removeEventListener('abort',abort)}};
 try{return await execute()}catch(e){if(retry&&e.status===401&&refreshToken&&!path.startsWith('/auth/')){try{refreshing??=request('/auth/refresh',{method:'POST',body:{refreshToken},retry:false}).then(d=>session.set(d)).finally(()=>refreshing=null);await refreshing;return await execute()}catch(err){session.clear();throw err}}if(retry&&method==='GET'&&e instanceof TypeError&&!signal?.aborted)return execute();throw e}
}
const enc=encodeURIComponent;
export const api={
 login:async body=>{const d=await request('/auth/login',{method:'POST',body});session.set(d);return d},
 register:body=>request('/auth/register',{method:'POST',body}),
 me:()=>request('/auth/me'),
 products:query=>request('/products?'+new URLSearchParams(query||{})),
 product:slug=>request('/products/slug/'+enc(slug)),
 categories:()=>request('/categories'),brands:()=>request('/brands'),
 cart:()=>request('/cart'),addCart:(sku,quantity)=>request('/cart/items',{method:'POST',body:{sku,quantity}}),
 updateCart:(sku,quantity)=>request('/cart/items/'+enc(sku),{method:'PUT',body:{quantity}}),
 removeCart:sku=>request('/cart/items/'+enc(sku),{method:'DELETE'}),
 validate:()=>request('/cart/validate',{method:'POST'}),
 wishlist:()=>request('/wishlist'),save:sku=>request('/wishlist/items',{method:'POST',body:{sku}}),
 addresses:()=>request('/users/me/addresses'),addAddress:body=>request('/users/me/addresses',{method:'POST',body}),
 checkout:(body,key)=>request('/checkout',{method:'POST',body,key}),
 orders:()=>request('/orders'),order:id=>request('/orders/'+enc(id)),tracking:id=>request('/orders/'+enc(id)+'/tracking'),
 seller:()=>request('/sellers/me'),apply:body=>request('/sellers/apply',{method:'POST',body}),
 sellerProducts:()=>request('/seller/products'),inventory:()=>request('/inventory'),sellerOrders:()=>request('/seller-orders'),
 admin:(resource,query={})=>request('/admin/'+resource+'?'+new URLSearchParams(query)),
};
