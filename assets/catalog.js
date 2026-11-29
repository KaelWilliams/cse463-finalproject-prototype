'use strict';
const pages=['index.html','product.html','cart.html','delivery.html','zip-error.html','review.html','confirmation.html'];
const state=Number(document.body.dataset.state);
const params=new URLSearchParams(location.search);
const items=[
 ['91292A137','M6 × 1.0','20 mm',6.88,'Metric'],
 ['Demo M6-16','M6 × 1.0','16 mm',5.80,'Metric'],
 ['Demo M5-20','M5 × 0.8','20 mm',5.40,'Metric'],
 ['Demo 1/4-20','1/4″-20','3/4″',6.20,'Inch']
];
function number(key,fallback,max){const n=Number(params.get(key)??fallback);return Number.isInteger(n)&&n>=0&&n<=max?n:fallback}
const id=number('part',0,3),qty=Math.max(1,number('packs',1,3)),part=items[id];
const cash=v=>'$'+v.toFixed(2);
function url(s,changes={}){const p=new URLSearchParams(params);for(const [k,v] of Object.entries(changes)){if(v===null)p.delete(k);else p.set(k,v)}return pages[s-1]+(p.size?'?'+p:'')}
function link(s,label,cls='',changes={}){return '<a class="'+cls+'" href="'+url(s,changes).replaceAll('&','&amp;')+'">'+label+'</a>'}
function selectQty(){return '<select aria-label="Number of packs" id="packs">'+[1,2,3].map(n=>'<option '+(qty===n?'selected':'')+'>'+n+'</option>').join('')+'</select>'}
const desc='18-8 Stainless Steel Socket Head Screw';
function description(){return '<b>'+desc+'</b><br>'+part[1]+' thread, '+part[2]+' long<br>'+link(2,part[0])}
function orderLine(edit){return '<table><thead><tr><th>Product</th><th>Quantity</th><th>Price</th><th>Amount</th></tr></thead><tbody><tr><td><div class="item"><img src="assets/screw.jpg" alt=""><div>'+description()+'</div></div></td><td>'+(edit?selectQty():qty)+'<br>Packs of 25 each<br><b class="count">'+qty+' × 25 = '+qty*25+' screws</b></td><td>'+cash(part[3])+'<br>Pack</td><td class="cost">'+cash(part[3]*qty)+'</td></tr></tbody></table>'}
function totals(){return '<div class="total">Merchandise <b>'+cash(qty*part[3])+'</b></div><div class="total">Delivery <b>$4.00</b></div><div class="total">Tax <b>$0.00</b></div><div class="total"><b>Order total</b><b>'+cash(qty*part[3]+4)+'</b></div>'}
const main=document.querySelector('main');
const shipping='Fixture Workshop<br>120 Fixture Lane<br>Mesa, AZ 85201';
function catalog(){
 const system=params.get('system')||'',thread=params.get('thread')||'',len=params.get('length')||'',query=(params.get('q')||'').trim().toLowerCase();
 function choice(key,v,label,active){const changes={[key]:v||null};if(key==='system'){changes.thread=null;changes.length=null}return link(1,label,'btn '+(active?'on':''),changes)}
 let subset=items.filter(i=>!system||i[4]===system);
 const shortThread=p=>p[1].split(' ×')[0];
 const words=query.match(/[a-z0-9]+/g)||[];
 const matches=items.map((p,i)=>({p,i})).filter(({p})=>(!system||p[4]===system)&&(!thread||shortThread(p)===thread)&&(!len||p[2]===len)&&words.every(w=>(desc+' screws '+p.join(' ')).toLowerCase().includes(w)));
 return '<div class="catalog"><aside><b>Filter by</b>　<a href="index.html">Clear all</a><div class="filter"><b>Thread Size</b>'+['Inch','Metric'].map(v=>choice('system',v,v,system===v)).join(' ')+'<div class="options">'+[...new Set(subset.map(shortThread))].map(v=>choice('thread',thread===v?'':v,v,thread===v)).join('')+'</div></div><div class="filter"><b>Length</b><div class="options">'+[...new Set(subset.map(p=>p[2]))].map(v=>choice('length',len===v?'':v,v,len===v)).join('')+'</div></div><div class="filter"><b>Material</b>18-8 Stainless Steel</div></aside><section><h1>Socket Head Screws</h1><p class="intro">'+matches.length+' products</p><div class="cards">'+matches.map(({p,i})=>link(2,'<img src="assets/screw.jpg" alt=""><div><b>Stainless Steel Socket Head Screws</b>'+p[1]+' thread<br>'+p[2]+' long<br><small>'+p[0]+'</small></div>','card',{part:i})).join('')+'</div>'+(matches.length?'':'<p>No matching screws. <a href="index.html">Clear filters</a></p>')+'</section></div>'
}
function address(){const invalid=state===5;const zip=params.get('zip')??'8520';return '<h1>Delivery Information</h1><div class="split"><form class="fields" id="delivery"><h2>Ship to</h2>Fixture Workshop<br>120 Fixture Lane<br>Mesa, AZ<label for="zip">ZIP Code</label><input class="short '+(invalid?'bad':'')+'" id="zip" name="zip" inputmode="numeric" '+(invalid?'aria-invalid="true" aria-describedby="error"':'')+'>'+(invalid?'<p class="err" role="alert" id="error">Enter a five-digit ZIP code.</p>':'')+'<div class="buttons">'+link(3,'Back to order','btn')+'<button class="primary">Review order</button></div></form><aside class="panel"><h2>Delivery reference</h2>'+shipping+'</aside></div>'}
switch(state){
case 1:main.innerHTML=catalog();break;
case 2:main.innerHTML='<h1>'+desc+'</h1><div class="split"><section class="spec"><img src="assets/screw.jpg" alt="Stainless steel socket head screw"><div><h2>Specifications</h2><table>'+[['Material','18-8 Stainless Steel'],['Head Type','Socket'],['Thread Size',part[1]],['Length',part[2]],['Threading','Fully Threaded']].map(a=>'<tr><td>'+a[0]+'</td><td>'+a[1]+'</td></tr>').join('')+'</table></div></section><aside class="panel"><b>'+part[0]+'</b><p>'+cash(part[3])+' per pack of 25</p><label>Quantity '+selectQty()+'　Pack of 25</label><div class="buttons">'+link(3,'ADD TO ORDER','btn primary')+'</div>'+link(1,'Back to socket head screws')+'</aside></div>';break;
case 3:main.innerHTML='<h1>Order</h1><div class="split"><section>'+orderLine(true)+'<p>'+link(1,'Change product')+'</p><div class="total">Merchandise <b>'+cash(part[3]*qty)+'</b></div><small>Applicable shipping and tax will be added.</small></section><aside class="panel"><h2>Checkout</h2><div class="buttons">'+link(4,'Log in','btn',{route:'login'})+link(4,'Continue as Guest','btn',{route:'guest'})+'</div></aside></div>';break;
case 4:case 5:main.innerHTML=address();document.querySelector('#zip').value=params.get('zip')??'8520';document.querySelector('#delivery').onsubmit=e=>{e.preventDefault();const zip=document.querySelector('#zip').value.trim();location.href=url(/^\d{5}$/.test(zip)?6:5,{zip})};break;
case 6:case 7:main.innerHTML='<h1>'+(state===6?'Review Order':'Order Confirmation')+'</h1>'+(state===7?'<p><b>Thank you. Your simulated order has been placed.</b><br>Order number: 1041</p>':'')+'<div class="split"><section>'+orderLine(false)+(state===6?'<p>'+link(3,'Change order')+'</p>':'')+'<h2>Ship to</h2>Fixture Workshop<br>120 Fixture Lane<br>Mesa, AZ <span id="postal"></span>'+(state===6?'<p>'+link(4,'Change delivery information')+'</p>':'')+'</section><aside class="panel"><h2>Order Summary</h2>'+totals()+'<div class="buttons">'+(state===6?link(7,'Place simulated order','btn primary'):'<a class="btn" href="index.html">Start new order</a>')+'</div></aside></div>';document.querySelector('#postal').textContent=params.get('zip')||'85201';break}
const picker=document.querySelector('#packs');if(picker)picker.onchange=()=>location.replace(url(state,{packs:picker.value}));
document.querySelector('.search input').value=params.get('q')||'';
