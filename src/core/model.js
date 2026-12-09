export const money=p=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(p/100);
export const labels=s=>String(s||'Unknown').replaceAll('_',' ').toLowerCase().replace(/^./,c=>c.toUpperCase());
export const locations=[{pin:'560034',name:'Koramangala, Bengaluru'},{pin:'560102',name:'HSR Layout, Bengaluru'},{pin:'560064',name:'Yelahanka, Bengaluru'}];
export const categories=['All','Women','Men','Accessories','Home','Electronics','Beauty','Kids'];
const rows=[
['Cotton embroidered kurta','Women',699,1299,'kurta','Aanya Studio',1.2,6],
['Handwoven festive saree','Women',1599,2499,'saree','Namma Weaves',2.4,7],
['Everyday structured handbag','Accessories',899,1499,'bag','Urban Carry',1.8,6],
['Brass ambient table lamp','Home',749,1199,'lamp','Home & Hue',3.2,8],
['Wireless over-ear headphones','Electronics',1299,1999,'headphones','Tech Loft',2.2,7],
['Classic dial wristwatch','Accessories',999,1999,'watch','Urban Carry',4.5,8],
['Printed cotton festive wear','Women',599,999,'fashion','Aanya Studio',6.2,0],
['Botanical cushion covers','Home',449,699,'cushion','Home & Hue',2.7,6],
['Compact wireless speaker','Electronics',899,1499,'speaker','Tech Loft',8,0],
['Classic sunglasses','Accessories',399,699,'glasses','Urban Carry',4,7],
["Classic blue cotton shirt","Men",549,999,"men-shirt","Urban Threads",1.4,6],
["Navy polo T-shirt","Men",399,799,"men-polo","Urban Threads",2.1,7],
["Beige slim-fit chinos","Men",799,1399,"men-chinos","City Menswear",3.1,8],
["White casual sneakers","Men",899,1599,"men-sneakers","City Menswear",4.2,0],
["Yellow school backpack","Kids",449,799,"kids-backpack","Little Wonders",1.3,6],
["Colourful building blocks","Kids",299,599,"kids-blocks","Little Wonders",2.4,7],
["Lavender floral dress","Kids",599,999,"kids-dress","Tiny Threads",3.1,8],
["Blue striped T-shirt","Kids",249,499,"kids-shirt","Tiny Threads",4.4,0],
["Wireless earbuds","Electronics",799,1499,"elec-earbuds","Tech Loft",1.8,6],
["Compact power bank","Electronics",699,1299,"elec-powerbank","Gadget Corner",2.4,7],
["Digital smartwatch","Electronics",1299,2499,"elec-watch","Gadget Corner",3.7,8],
["Compact mechanical keyboard","Electronics",1499,2499,"elec-keyboard","Tech Loft",5.2,0],
["Rose matte lipstick","Beauty",199,399,"beauty-lipstick","Glow Studio",1.1,6],
["Daily face serum","Beauty",399,699,"beauty-serum","Glow Studio",2.5,7],
["Daily sunscreen SPF 50","Beauty",349,599,"beauty-sunscreen","Blush & Bloom",3.2,8],
["Floral eau de parfum","Beauty",599,999,"beauty-perfume","Blush & Bloom",4.8,0],
];
export const seedProducts=rows.map(([name,category,p,m,image,seller,distance,eta],i)=>({productId:'P'+(i+1),slug:'slicko-'+image,sku:'SLK-'+(i+1),sellerId:'S-'+seller.replaceAll(' ','-'),name,category,pricePaise:p*100,mrpPaise:m*100,image:'/images/'+image+'.webp',seller,distance,eta,stock:12+i,rating:4.3+(i%5)/10,status:'ACTIVE',description:'Thoughtfully selected for everyday use. Explore the details, compare delivery options and support independent sellers.',pins:eta>0?['560034','560102','560064']:['560034','560102'],variants:[{sku:'SLK-'+(i+1),variantName:'Standard'}]}));
export function delivery(p,pin,hour=10){return p.status==='ACTIVE'&&p.stock>0&&p.eta>0&&hour<15&&p.pins.includes(pin)?{available:true,feePaise:p.distance<=2?2900:4900,eta:'Today by '+p.eta+' PM'}:{available:false,feePaise:0,eta:'3–5 business days'}}
export function filterProducts(products,{query='',category='All',fast=false,pin='560034',radius=99,budget=0,sort='featured',hour=10}={}){let list=products.filter(p=>p.status==='ACTIVE'&&(category==='All'||p.category===category)&&(!query||[p.name,p.seller,p.category].join(' ').toLowerCase().includes(query.toLowerCase()))&&(!budget||p.pricePaise<=budget*100)&&(!fast||delivery(p,pin,hour).available)&& (radius===99||(p.pins.includes(pin)&&p.distance<=radius)));return list.sort((a,b)=>sort==='low'?a.pricePaise-b.pricePaise:sort==='high'?b.pricePaise-a.pricePaise:sort==='near'?a.distance-b.distance:sort==='rating'?b.rating-a.rating:0)}
export const total=(cart,products)=>cart.reduce((s,l)=>s+(products.find(p=>p.sku===l.sku)?.pricePaise||0)*l.quantity,0);
export const quote=(cart,products,pin,hour=10)=>{const ps=cart.map(l=>products.find(p=>p.sku===l.sku));const eligible=ps.length>0&&ps.every(p=>p&&delivery(p,pin,hour).available);return {eligible,feePaise:eligible?[...new Set(ps.map(p=>p.sellerId))].reduce((s,id)=>s+Math.max(...ps.filter(p=>p.sellerId===id).map(p=>delivery(p,pin,hour).feePaise)),0):0}};
