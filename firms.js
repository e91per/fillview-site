/* 프롭 회사 목록 → 회사별 전체 상품(회사 분류대로, 달러) · 이번 주 할인 (2026-12-14) */
(function(){
var CAT=null,PF=null,LIVE=null,OPEN=null,TAB=0;
function ko(){return document.documentElement.lang==='ko'}
function L(k,e){return ko()?k:e}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function T(v){return v&&typeof v==='object'?(ko()?v.ko:v.en):(v||'')}
function slug(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function hue(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%360;return h}
function tile(f){var t=f.replace(/^The/,'').replace(/[^A-Za-z0-9]/g,'');return '<span class="fvf-tile" style="--h:'+hue(f)+'">'+E(f==='The5ers'?'5%':t.slice(0,2))+'<img src="https://api.fillview.trade/ico/p-'+slug(f)+'" alt="" loading="lazy" decoding="async" onload="this.className=\'ok\'" onerror="this.remove()"></span>'}
function sz(v,lab){if(lab)return lab;return v>=1000?'$'+(v/1000)+'K':'$'+v}
function usd(v,eur){if(v==null)return null;return eur?v*CAT.eur:v}
function fm(v,rd){if(v==null)return '–';var r=(rd||v>=100)?Math.round(v):Math.round(v*100)/100;return '$'+r.toLocaleString('en-US')}
var KN={cfd:['외환·CFD','Forex · CFD'],fut:['선물','Futures'],crypto:['코인','Crypto']};
var css='.fvf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px}'+
'.fvf-c{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:16px;background:rgba(16,17,20,.82);border:1px solid rgba(255,255,255,.08);min-width:0}.fvf-c:hover{border-color:rgba(196,248,42,.35)}'+
'.fvf-tile{position:relative;overflow:hidden;flex:none;width:38px;height:38px;border-radius:11px;display:grid;place-items:center;font-weight:800;font-size:.82rem;color:#fff;background:hsl(var(--h) 35% 22%);border:1px solid hsl(var(--h) 40% 34%)}'+
'.fvf-tile img{position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;padding:7px;object-fit:contain;background:#fff;opacity:0}.fvf-tile img.ok{opacity:1}'+
'.fvf-m{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.fvf-m b{font-size:.92rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fvf-m span{font-size:.72rem;color:#8E8E8E;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.fvf-r{flex:none;text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:3px}.fvf-r b{font-size:.88rem}.fvf-r i{font-style:normal;font-size:.66rem;color:#8E8E8E}'+
'.fvf-bd{display:inline-block;font-size:.64rem;font-weight:800;padding:2px 6px;border-radius:6px;background:rgba(196,248,42,.14);color:#C4F82A}.fvf-bd.w{background:rgba(217,71,95,.16);color:#F28A9C}.fvf-bd.n{background:rgba(255,255,255,.08);color:#BDBDBD}'+
'.fvf-tb{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.fvf-tb button{all:unset;cursor:pointer;font-size:.78rem;padding:6px 11px;border-radius:10px;background:rgba(255,255,255,.06);color:#ccc}.fvf-tb button.on{background:#C4F82A;color:#000;font-weight:700}'+
'#fvfSheet{position:fixed;inset:0;z-index:90;display:none}#fvfSheet.on{display:block}#fvfSheet .bk{position:absolute;inset:0;background:rgba(0,0,0,.62);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}'+
'#fvfSheet .fvf-pn{position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:#0d0e10;border:1px solid rgba(255,255,255,.1);border-radius:20px 20px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom));overscroll-behavior:contain}'+
'@media(min-width:760px){#fvfSheet .fvf-pn{left:50%;top:50%;bottom:auto;width:min(720px,92vw);transform:translate(-50%,-50%);border-radius:20px;max-height:86vh}}'+
'.fvf-hd{display:flex;align-items:center;gap:11px;margin-bottom:10px}.fvf-hd h3{margin:0;font-size:1.15rem}.fvf-hd .x{all:unset;cursor:pointer;margin-left:auto;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.07);font-size:1.1rem}'+
'.fvf-note{font-size:.76rem;color:#8E8E8E;margin:0 0 10px}.fvf-deal{font-size:.8rem;padding:9px 11px;border-radius:12px;background:rgba(196,248,42,.08);border:1px solid rgba(196,248,42,.22);margin:0 0 10px}.fvf-warn{font-size:.8rem;padding:9px 11px;border-radius:12px;background:rgba(217,71,95,.1);border:1px solid rgba(217,71,95,.3);color:#F6B8C3;margin:0 0 10px}'+
'.fvf-gt{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 0 10px;padding-bottom:2px}.fvf-gt button{all:unset;flex:none;cursor:pointer;font-size:.78rem;padding:7px 11px;border-radius:10px;background:rgba(255,255,255,.06);color:#ddd;white-space:nowrap}.fvf-gt button.on{background:#fff;color:#000;font-weight:700}'+
'.fvf-pg{border-radius:14px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);padding:10px 12px;margin:0 0 8px}.fvf-pg h4{margin:0 0 6px;font-size:.9rem;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.fvf-pg h4 i{font-style:normal;font-size:.68rem;color:#8E8E8E;font-weight:500}'+
'.fvf-t{width:100%;border-collapse:collapse;font-size:.82rem}.fvf-t th{font-size:.68rem;color:#8E8E8E;font-weight:600;text-align:right;padding:4px 0}.fvf-t th:first-child,.fvf-t td:first-child{text-align:left}.fvf-t td{padding:6px 0;border-top:1px solid rgba(255,255,255,.06);text-align:right;font-variant-numeric:tabular-nums}.fvf-t td b{font-weight:700}.fvf-t td em{font-style:normal;font-size:.66rem;color:#8E8E8E;display:block}'+
'.fvf-rl{all:unset;cursor:pointer;font-size:.74rem;color:#C4F82A;margin-top:6px;display:inline-block}.fvf-src{font-size:.7rem;color:#777;margin-top:10px;word-break:break-all}.fvf-src a{color:#999}'+
'.fvf-dl{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}.fvf-dc{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:14px;background:rgba(196,248,42,.05);border:1px solid rgba(196,248,42,.18)}.fvf-dc b{font-size:.88rem;display:block}.fvf-dc span{font-size:.74rem;color:#BDBDBD}.fvf-dc strong{margin-left:auto;font-size:1.05rem;color:#C4F82A;flex:none}';
function addCss(){if(document.getElementById('fvfCss'))return;var s=document.createElement('style');s.id='fvfCss';s.textContent=css;document.head.appendChild(s)}
function parsePrice(str){if(!str)return null;var eur=str.indexOf('€')>=0,m=str.replace(/,/g,'').match(/[\d.]+/g);if(!m)return null;var a=m.map(Number);return{v:Math.max.apply(null,a),lo:Math.min.apply(null,a),eur:eur,mo:/mo/.test(str)}}
function build(){var by={},out=[];
 (PF?PF.firms:[]).forEach(function(x){var f=T(x.f);(by[f]=by[f]||[]).push(x)});
 var seen={};
 (CAT?CAT.firms:[]).forEach(function(c){var o={f:c.f,id:slug(c.f),c:c,plans:by[c.f]||[]};seen[c.f]=1;out.push(o)});
 Object.keys(by).forEach(function(f){if(seen[f])return;var pl=by[f];if(pl.every(function(x){return x.x}))return;
  var items=pl.filter(function(x){return!x.x}).map(function(x){var rows=[],eur=false,mo=false;x.sizes.forEach(function(s){var p=parsePrice((x.price||{})[s]);if(p){eur=p.eur;mo=p.mo}rows.push([null,s,p?p.v:null,null,null,p&&p.lo!==p.v?p.lo:null])});return{p:x.p,pid:x.id,rows:rows,bill:mo?'mo':'once',eurRows:eur,lite:1}});
  var ks={};pl.forEach(function(x){ks[x.k]=1});
  out.push({f:f,id:slug(f),plans:pl,c:{f:f,k:Object.keys(ks),dom:pl[0].dom,src:[pl[0].src],st:pl[0].st,lite:1,groups:[{g:L('대표 상품','Main plan'),items:items}]}})});
 out.forEach(function(o){var t=0;o.plans.forEach(function(x){var n=((PF.trust||{})[x.id]||{}).n||0;if(n>t)t=n});o.tr=t;
  var mn=null,cnt=0;o.c.groups.forEach(function(g){g.items.forEach(function(it){cnt++;it.rows.forEach(function(r){var v=usd(r[2],(o.c.cur==='eur'&&!g.usd)||it.eurRows);if(v!=null&&(mn==null||v<mn))mn=Math.round(v*100)/100})})});o.min=mn;o.cnt=cnt;
  var lv=LIVE&&LIVE.firms&&LIVE.firms[o.id];if(lv&&lv.deal)o.c.deal=lv.deal});
 out.sort(function(a,b){return (b.tr-a.tr)||a.f.localeCompare(b.f)});return out}
var FILTER='all';
function card(o){var c=o.c,ks=(c.k||[]).map(function(k){return KN[k]?L(KN[k][0],KN[k][1]):k}).join(' · ');
 return '<button class="fvf-c" data-fvf="'+o.id+'">'+tile(o.f)+'<span class="fvf-m"><b>'+E(o.f)+'</b><span>'+E(ks)+' · '+(c.lite?L('전체 상품 확인 중','Full list pending'):L(o.cnt+'개 상품',o.cnt+' plans'))+'</span></span><span class="fvf-r">'+
 (c.warn?'<span class="fvf-bd w">⚠ '+L('경고','Warning')+'</span>':c.deal?'<span class="fvf-bd">−'+c.deal.pct+'%</span>':o.tr?'<span class="fvf-bd n">'+L('신뢰 ','Trust ')+o.tr+'</span>':'')+
 '<b>'+(o.min!=null?L((c.cur==='eur'?'≈':'')+fm(o.min,c.cur==='eur')+'부터','from '+(c.cur==='eur'?'≈':'')+fm(o.min,c.cur==='eur')):'–')+'</b></span></button>'}
function list(el){var all=build(),fl=all.filter(function(o){return FILTER==='all'||(o.c.k||[]).indexOf(FILTER)>=0});
 el.innerHTML='<div class="fvf-tb">'+[['all',L('전체','All')],['cfd',L('외환·CFD','Forex · CFD')],['fut',L('선물','Futures')],['crypto',L('코인','Crypto')]].map(function(a){return '<button data-fvk="'+a[0]+'" class="'+(FILTER===a[0]?'on':'')+'">'+a[1]+'</button>'}).join('')+'</div><div class="fvf-grid">'+fl.map(card).join('')+'</div>'+
 '<p class="fvf-note" style="margin-top:10px">'+E(L('회사 이름과 로고는 각 회사의 상표이며 Fillview와 제휴 관계가 아닙니다. 금액은 모두 미국 달러입니다. 유로로 받는 회사는 1€ = $'+CAT.eur+' 로 환산했습니다(≈ 표시). 정가 기준이며, 결제 전 회사 공식 페이지에서 확인하세요. 확인일 '+CAT.chk,'Firm names and logos are trademarks of their owners and do not imply any affiliation with Fillview. All prices in US dollars. Firms that charge in euros are converted at €1 = $'+CAT.eur+' (marked ≈). List prices; confirm on the firm\'s site before you pay. Checked '+CAT.chk))+'</p>'}
function deals(el){var ds=build().filter(function(o){return o.c.deal&&!o.c.warn}).sort(function(a,b){return b.c.deal.pct-a.c.deal.pct});
 el.innerHTML=ds.length?'<div class="fvf-dl">'+ds.map(function(o){return '<button class="fvf-dc" data-fvf="'+o.id+'">'+tile(o.f)+'<span><b>'+E(o.f)+'</b><span>'+E(T(o.c.deal))+'</span></span><strong>−'+o.c.deal.pct+'%</strong></button>'}).join('')+'</div><p class="fvf-note" style="margin-top:8px">'+E(L('공식 사이트나 리뷰 사이트에 표시된 할인 기준('+(LIVE&&LIVE.at?LIVE.at.slice(0,10):CAT.chk)+' 확인). 할인 코드가 필요하거나 기간이 끝났을 수 있으니 결제 전에 공식 페이지에서 확인하세요. 광고·제휴가 아닙니다.','Discounts as shown on official or review sites (checked '+(LIVE&&LIVE.at?LIVE.at.slice(0,10):CAT.chk)+'). A code may be needed or the offer may have ended; confirm on the firm\'s site. Not ads or affiliate links.'))+'</p>':'<p class="fvf-note">'+L('지금 확인된 할인이 없습니다.','No discounts found right now.')+'</p>'}
function sheetHtml(o){var c=o.c,g=c.groups[Math.min(TAB,c.groups.length-1)],eurG=c.cur==='eur'&&!g.usd;
 var h='<div class="fvf-hd">'+tile(o.f)+'<div><h3>'+E(o.f)+'</h3><span class="fvf-note" style="margin:0">'+(o.tr?L('신뢰 지수 ','Trust index ')+o.tr+' · ':'')+'<a href="https://'+E(c.dom)+'" target="_blank" rel="noopener" style="color:#bbb">'+E(c.dom)+' ↗</a></span></div><button class="x" data-fvx aria-label="'+L('닫기','Close')+'">×</button></div>';
 if(c.warn)h+='<div class="fvf-warn">⚠ '+E(T(c.warn))+'</div>';
 if(c.deal)h+='<div class="fvf-deal"><b>−'+c.deal.pct+'%</b> '+E(T(c.deal))+' <span style="color:#8E8E8E">· '+E(L(T(c.deal.by)+' 표시 기준',' as shown on '+T(c.deal.by)))+'</span></div>';
 if(c.lite)h+='<p class="fvf-note">'+L('이 회사의 전체 상품은 아직 확인 중입니다. 지금은 대표 상품만 보여 줍니다.','We are still checking this firm\'s full list. Showing the main plan only.')+'</p>';
 if(c.partcfd)h+='<p class="fvf-note">'+L('외환·CFD 상품은 확인 중입니다.','Forex/CFD plans are still being checked.')+'</p>';
 if(c.groups.length>1)h+='<div class="fvf-gt">'+c.groups.map(function(x,i){return '<button data-fvt="'+i+'" class="'+(i===TAB?'on':'')+'">'+E(x.g)+'</button>'}).join('')+'</div>';
 g.items.forEach(function(it){var eu=eurG||it.eurRows,hasA=it.rows.some(function(r){return r[3]}),hasR=it.rows.some(function(r){return r[4]});
  h+='<div class="fvf-pg"><h4>'+E(it.p)+'<i>'+(it.bill==='mo'?L('매달 결제','Monthly'):L('1회 결제','One-time'))+'</i>'+(it.part?'<i>· '+L('일부 크기만 확인','Some sizes only')+'</i>':'')+(eu?'<i>· € '+L('결제, 달러 환산','billing, converted')+'</i>':'')+'</h4>'+
  '<table class="fvf-t"><tr><th>'+L('계좌','Account')+'</th><th>'+L('가격','Price')+'</th>'+(hasA?'<th>'+L('활성화','Activation')+'</th>':'')+(hasR?'<th>'+L('재도전','Reset')+'</th>':'')+'</tr>'+
  it.rows.map(function(r){var v=usd(r[2],eu),lo=r[5]!=null?usd(r[5],eu):null;return '<tr><td>'+E(sz(r[1],r[0]))+'</td><td><b>'+(v==null?L('확인 중','Checking'):(eu?'≈':'')+(lo!=null?fm(lo,eu)+'–':'')+fm(v,eu))+'</b>'+(eu&&v!=null?'<em>€'+r[2]+'</em>':'')+'</td>'+(hasA?'<td>'+(r[3]?fm(r[3]):'–')+'</td>':'')+(hasR?'<td>'+(r[4]?fm(r[4]):'–')+'</td>':'')+'</tr>'}).join('')+'</table>'+
  (it.pid?'<button class="fvf-rl" data-fvr="'+E(it.pid)+'">'+L('규칙 전부 보기 →','See all rules →')+'</button>':'')+'</div>'});
 h+='<div class="fvf-src">'+L('출처: ','Source: ')+(c.src||[]).map(function(s){return /^https?:/.test(s)?'<a href="'+E(s)+'" target="_blank" rel="noopener">'+E(s.replace(/^https?:\/\//,'').split('/')[0])+'</a>':E(s)}).join(' · ')+' · '+L('정가, 확인일 ','List prices, checked ')+CAT.chk+'</div>';
 return h}
function openF(id,push){var o=build().filter(function(x){return x.id===id})[0];if(!o)return;OPEN=id;TAB=0;var s=document.getElementById('fvfSheet');
 if(!s){s=document.createElement('div');s.id='fvfSheet';s.innerHTML='<div class="bk" data-fvx></div><div class="fvf-pn" role="dialog" aria-modal="true"></div>';document.body.appendChild(s)}
 s.querySelector('.fvf-pn').innerHTML=sheetHtml(o);s.classList.add('on');document.documentElement.style.overflow='hidden';
 if(push!==false){try{history.pushState({fvf:id},'','#firm='+id)}catch(e){}}}
function closeF(back){var s=document.getElementById('fvfSheet');if(!s||!s.classList.contains('on'))return;s.classList.remove('on');document.documentElement.style.overflow='';OPEN=null;
 if(back!==false&&/^#firm=/.test(location.hash)){try{history.back()}catch(e){}}}
function redraw(){var a=document.getElementById('fvfList');if(a)list(a);var b=document.getElementById('fvfDeals');if(b)deals(b);if(OPEN){var o=build().filter(function(x){return x.id===OPEN})[0];if(o)document.querySelector('#fvfSheet .fvf-pn').innerHTML=sheetHtml(o)}}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-fvf],[data-fvk],[data-fvt],[data-fvx],[data-fvr]');if(!t)return;
 if(t.dataset.fvf){openF(t.dataset.fvf)}else if(t.dataset.fvk){FILTER=t.dataset.fvk;redraw()}else if(t.dataset.fvt!=null){TAB=+t.dataset.fvt;redraw()}else if(t.hasAttribute('data-fvx')){closeF()}
 else if(t.dataset.fvr){var pid=t.dataset.fvr;closeF(false);if(typeof window.detail==='function'){try{history.replaceState(null,'','#'+pid)}catch(x){}window.detail(pid,true)}else location.href='prop.html#'+pid}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeF()});
window.addEventListener('popstate',function(){if(!/^#firm=/.test(location.hash))closeF(false);else openF(location.hash.slice(6),false)});
new MutationObserver(redraw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
addCss();
var v=(document.currentScript&&document.currentScript.dataset.v)||'1';
Promise.all([fetch('prop-catalog.json?v='+v).then(function(r){return r.json()}),fetch('prop-firms.json?v=20261214f').then(function(r){return r.json()})]).then(function(a){CAT=a[0];PF=a[1];redraw();
 var m=location.hash.match(/^#firm=(.+)/);if(m)openF(m[1],false);
 fetch('https://api.fillview.trade/propdeals').then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.firms){LIVE=j;redraw()}}).catch(function(){})}).catch(function(){});
})();
