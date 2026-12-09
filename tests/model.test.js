import test from 'node:test';import assert from 'node:assert/strict';import {seedProducts,filterProducts,delivery,quote,total,money} from '../src/core/model.js';
test('express excludes outside service area, cutoff and no stock',()=>{const p=seedProducts[0];assert.equal(delivery(p,'999999').available,false);assert.equal(delivery(p,'560034',15).available,false);assert.equal(delivery({...p,stock:0},'560034').available,false);assert.equal(delivery(p,'560034',10).available,true)});
test('filter combines radius budget and express',()=>{let r=filterProducts(seedProducts,{fast:true,radius:2,budget:1000,pin:'560034'});assert.ok(r.length);assert.ok(r.every(p=>p.distance<=2&&p.pricePaise<=100000&&delivery(p,'560034').available))});
test('currency uses integer paise and quantities',()=>{assert.equal(total([{sku:seedProducts[0].sku,quantity:2}],seedProducts),139800);assert.ok(money(139800).includes('1,398'))});
test('mixed eligibility disables express',()=>{assert.equal(quote([{sku:seedProducts[0].sku},{sku:seedProducts[6].sku}],seedProducts,'560034').eligible,false)});
test('express quote grouped by seller',()=>{const p=seedProducts[0],p2={...p,sku:'SECOND',distance:3};assert.deepEqual(quote([{sku:p.sku},{sku:p2.sku}],[p,p2],'560034'),{eligible:true,feePaise:4900})});
test('every advertised category has products and an express option at each demo PIN',()=>{
 for(const category of ['Women','Men','Accessories','Home','Electronics','Beauty','Kids']){
  assert.ok(filterProducts(seedProducts,{category}).length>=2,category);
  for(const pin of ['560034','560102','560064']) assert.ok(filterProducts(seedProducts,{category,fast:true,pin}).length,category+' '+pin);
 }
});
