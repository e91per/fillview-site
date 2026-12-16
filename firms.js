/* 프롭 회사 목록 → 회사별 전체 상품(회사 분류대로, 달러) · 이번 주 할인 (2026-12-14) */
(function(){
var CAT=null,PF=null,LIVE=null,OPEN=null,TAB=0;
var EMB=document.documentElement.classList.contains('emb');
/* 앱 안(?embed=1): 표의 '+ 추가'를 누르면 Fillview 앱이 그 계좌를 바로 고른 채로 계좌 추가 화면을 엶 (보내는 건 회사·상품·크기뿐) */
if(EMB){var st=document.createElement('style');st.textContent='.fvf-t td.fvf-add{text-align:right;width:1%;white-space:nowrap;padding-left:8px}.fvf-add button{border:1px solid #C4F82A;background:transparent;color:#C4F82A;border-radius:99px;padding:3px 10px;font:inherit;font-size:.74rem;font-weight:700;cursor:pointer}.fvf-add button:active{background:#C4F82A;color:#000}';document.head.appendChild(st)}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-fvadd]');if(!b)return;e.preventDefault();try{parent.postMessage({type:'fillview-site:add',f:b.dataset.f,g:b.dataset.g,p:b.dataset.p,lab:b.dataset.l,size:+b.dataset.s},'*')}catch(_){}});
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
'.fvr-c{font-style:normal;color:#F5C451}.fvf-m{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.fvf-m b{font-size:.92rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fvf-m span{font-size:.72rem;color:#8E8E8E;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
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
 return '<button class="fvf-c" data-fvf="'+o.id+'">'+tile(o.f)+'<span class="fvf-m"><b>'+E(o.f)+'</b><span>'+(RVS[o.id]&&RVS[o.id].n?'<em class="fvr-c">★ '+RVS[o.id].avg+' ('+RVS[o.id].n+')</em> · ':'')+E(ks)+' · '+(c.lite?L('전체 상품 확인 중','Full list pending'):L(o.cnt+'개 상품',o.cnt+' plans'))+'</span></span><span class="fvf-r">'+
 (c.warn?'<span class="fvf-bd w">⚠ '+L('경고','Warning')+'</span>':c.deal?'<span class="fvf-bd">−'+c.deal.pct+'%</span>':o.tr?'<span class="fvf-bd n">'+L('신뢰 ','Trust ')+o.tr+'</span>':'')+
 '<b>'+(o.min!=null?L((c.cur==='eur'?'≈':'')+fm(o.min,c.cur==='eur')+'부터','from '+(c.cur==='eur'?'≈':'')+fm(o.min,c.cur==='eur')):'–')+'</b></span></button>'}
function list(el){var all=build(),fl=all.filter(function(o){return FILTER==='all'||(o.c.k||[]).indexOf(FILTER)>=0});
 el.innerHTML='<div class="fvf-tb">'+[['all',L('전체','All')],['cfd',L('외환·CFD','Forex · CFD')],['fut',L('선물','Futures')],['crypto',L('코인','Crypto')]].map(function(a){return '<button data-fvk="'+a[0]+'" class="'+(FILTER===a[0]?'on':'')+'">'+a[1]+'</button>'}).join('')+'</div><div class="fvf-grid">'+fl.map(card).join('')+'</div>'+
 '<p class="fvf-note" style="margin-top:10px">'+E(L('≈ 유로 결제를 달러로 환산 · 확인 '+CAT.chk,'≈ euro price converted to USD · checked '+CAT.chk))+'</p>'}
function deals(el){var ds=build().filter(function(o){return o.c.deal&&!o.c.warn}).sort(function(a,b){return b.c.deal.pct-a.c.deal.pct});
 el.innerHTML=ds.length?'<div class="fvf-dl">'+ds.map(function(o){return '<button class="fvf-dc" data-fvf="'+o.id+'">'+tile(o.f)+'<span><b>'+E(o.f)+'</b><span>'+E(T(o.c.deal))+'</span></span><strong>−'+o.c.deal.pct+'%</strong></button>'}).join('')+'</div><p class="fvf-note" style="margin-top:8px">'+E(L('확인 ','Checked ')+(LIVE&&LIVE.at?LIVE.at.slice(0,10):CAT.chk))+'</p>':'<p class="fvf-note">'+L('지금 확인된 할인이 없습니다.','No discounts found right now.')+'</p>'}
function sheetHtml(o){var c=o.c,g=c.groups[Math.min(TAB,c.groups.length-1)],eurG=c.cur==='eur'&&!g.usd;
 var h='<div class="fvf-hd">'+tile(o.f)+'<div><h3>'+E(o.f)+'</h3><span class="fvf-note" style="margin:0">'+(o.tr?L('신뢰 지수 ','Trust index ')+o.tr+' · ':'')+'<a href="https://'+E(c.dom)+'" target="_blank" rel="noopener" style="color:#bbb">'+E(c.dom)+' ↗</a></span></div><button class="x" data-fvx aria-label="'+L('닫기','Close')+'">×</button></div>';
 if(c.warn)h+='<div class="fvf-warn">⚠ '+E(T(c.warn))+'</div>';
 if(c.deal)h+='<div class="fvf-deal"><b>−'+c.deal.pct+'%</b> '+E(T(c.deal))+' <span style="color:#8E8E8E">· '+E(L(T(c.deal.by)+' 표시 기준',' as shown on '+T(c.deal.by)))+'</span></div>';
 if(c.groups.length>1)h+='<div class="fvf-gt">'+c.groups.map(function(x,i){return '<button data-fvt="'+i+'" class="'+(i===TAB?'on':'')+'">'+E(x.g)+'</button>'}).join('')+'</div>';
 g.items.forEach(function(it){var eu=eurG||it.eurRows,hasA=it.rows.some(function(r){return r[3]}),hasR=it.rows.some(function(r){return r[4]});
  h+='<div class="fvf-pg"><h4>'+E(it.p)+'<i>'+(it.bill==='mo'?L('매달 결제','Monthly'):L('1회 결제','One-time'))+'</i>'+(it.part?'<i>· '+L('일부 크기만 확인','Some sizes only')+'</i>':'')+(eu?'<i>· € '+L('결제, 달러 환산','billing, converted')+'</i>':'')+'</h4>'+
  '<table class="fvf-t"><tr><th>'+L('계좌','Account')+'</th><th>'+L('가격','Price')+'</th>'+(hasA?'<th>'+L('활성화','Activation')+'</th>':'')+(hasR?'<th>'+L('재도전','Reset')+'</th>':'')+(EMB?'<th></th>':'')+'</tr>'+
  it.rows.map(function(r){var v=usd(r[2],eu),lo=r[5]!=null?usd(r[5],eu):null;return '<tr><td>'+E(sz(r[1],r[0]))+'</td><td><b>'+(v==null?L('확인 중','Checking'):(eu?'≈':'')+(lo!=null?fm(lo,eu)+'–':'')+fm(v,eu))+'</b>'+(eu&&v!=null?'<em>€'+r[2]+'</em>':'')+'</td>'+(hasA?'<td>'+(r[3]?fm(r[3]):'–')+'</td>':'')+(hasR?'<td>'+(r[4]?fm(r[4]):'–')+'</td>':'')+(EMB?'<td class="fvf-add"><button data-fvadd data-f="'+E(o.f)+'" data-g="'+E(g.g)+'" data-p="'+E(it.p)+'" data-l="'+E(r[0]||'')+'" data-s="'+r[1]+'" aria-label="'+L('내 계좌에 추가','Add to my accounts')+'">'+L('+ 추가','+ Add')+'</button></td>':'')+'</tr>'}).join('')+'</table>'+
  (it.pid?'<button class="fvf-rl" data-fvr="'+E(it.pid)+'">'+L('규칙 전부 보기 →','See all rules →')+'</button>':'')+'</div>'});
 h+=rvBlock(o);
 h+='<div class="fvf-src">'+L('출처: ','Source: ')+(c.src||[]).map(function(s){return /^https?:/.test(s)?'<a href="'+E(s)+'" target="_blank" rel="noopener">'+E(s.replace(/^https?:\/\//,'').split('/')[0])+'</a>':E(s)}).join(' · ')+' · '+L('정가, 확인일 ','List prices, checked ')+CAT.chk+'</div>';
 return h}
function openF(id,push,tab){var o=build().filter(function(x){return x.id===id})[0];if(!o)return;OPEN=id;TAB=tab||0;RVMODE=null;rvFirm(id);var s=document.getElementById('fvfSheet');
 if(!s){s=document.createElement('div');s.id='fvfSheet';s.innerHTML='<div class="bk" data-fvx></div><div class="fvf-pn" role="dialog" aria-modal="true"></div>';document.body.appendChild(s)}
 s.querySelector('.fvf-pn').innerHTML=sheetHtml(o);s.classList.add('on');document.documentElement.style.overflow='hidden';
 if(push!==false){try{history.pushState({fvf:id},'','#firm='+id)}catch(e){}}}
function closeF(back){var s=document.getElementById('fvfSheet');if(!s||!s.classList.contains('on'))return;s.classList.remove('on');document.documentElement.style.overflow='';OPEN=null;
 if(back!==false&&/^#firm=/.test(location.hash)){try{history.back()}catch(e){}}}

/* ---------- 검색: "10만불 코인 1단계", "100k futures under $300" ---------- */
var Q='';
function parseQ(q){var s=' '+q.toLowerCase().replace(/,/g,'')+' ',o={};
 var b=s.match(/\$?\s*(\d+(?:\.\d+)?)\s*(만|천)?\s*(?:달러|불|usd|\$)?\s*(이하|미만|아래|까지|under|below|max|or less)/)||s.match(/(?:under|below|max|최대)\s*\$?\s*(\d+(?:\.\d+)?)()/);
 if(b){var v=+b[1]*(b[2]==='만'?1e4:b[2]==='천'?1e3:1);o.max=v;s=s.replace(b[0],' ')}
 var m=s.match(/(\d+(?:\.\d+)?)\s*(만\s*(?:불|달러)?|k\b|천\s*(?:불|달러)?)/)||s.match(/\$\s*(\d{4,7})\b()/)||s.match(/\b(\d{4,7})\s*(?:불|달러|usd)?\b()/);
 if(m){var u=m[2]||'';var n=+m[1]*(/^만/.test(u)?1e4:/^k/.test(u)?1e3:/^천/.test(u)?1e3:1);if(n>=1000)o.size=n}
 if(/코인|크립토|crypto|비트|btc|bitcoin|이더|eth/.test(s))o.k='crypto';else if(/선물|futures|퓨처스/.test(s))o.k='fut';else if(/외환|fx|forex|cfd/.test(s))o.k='cfd';
 if(/즉시|인스턴트|instant|direct|바로/.test(s))o.st='i';else if(/1\s*단계|원\s*스텝|1\s*-?\s*step|one\s*step|1\s*-?\s*phase|1단/.test(s))o.st='1';else if(/2\s*단계|투\s*스텝|2\s*-?\s*step|two\s*step|2\s*-?\s*phase|2단/.test(s))o.st='2';else if(/3\s*단계|3\s*-?\s*step|3\s*-?\s*phase/.test(s))o.st='3';
 if(/매달|월\s*결제|월정액|monthly|구독/.test(s))o.bill='mo';else if(/1회|한\s*번|one-?time/.test(s))o.bill='once';
 var nm=build().filter(function(f){var w=f.f.toLowerCase();return s.indexOf(w)>=0||w.split(/\s+/).some(function(t){return t.length>3&&!/^(futures|funded|funding|trading|trader|capital|group|markets|fund|crypto|prop)$/.test(t)&&s.indexOf(' '+t)>=0})});if(nm.length&&nm.length<4)o.firms=nm.map(function(f){return f.id});
 return o}
function stepOf(t){t=t.toLowerCase();if(/instant|direct|ignite|fasttrack|lightning|즉시/.test(t))return 'i';if(/3-?(step|phase)|3단계/.test(t))return '3';if(/2-?(step|phase)|2-?phases|two|high stakes/.test(t))return '2';if(/1-?(step|phase)|one|growth \(|1단계/.test(t))return '1';return ''}
function pk(c,g,it){var ks=c.k||[];if(ks.length<2||ks.indexOf('fut')<0)return ks;return /futures|선물/i.test(g.g)||it.bill==='mo'?['fut']:ks.filter(function(x){return x!=='fut'})}
function rowsAll(){var out=[];build().forEach(function(o){var c=o.c;c.groups.forEach(function(g,gi){var eurG=c.cur==='eur'&&!g.usd;g.items.forEach(function(it){var eu=eurG||it.eurRows,st=stepOf(it.p+' '+g.g);
 it.rows.forEach(function(r){var v=usd(r[2],eu);if(v==null)return;out.push({o:o,gi:gi,g:g.g,p:it.p,size:r[1],lab:r[0],v:v,eu:eu,bill:it.bill,st:st,k:pk(c,g,it)})})})})});return out}
function runQ(){var box=document.getElementById('fvfRes'),grid=document.querySelector('#fvfList .fvf-grid'),tb=document.querySelector('#fvfList .fvf-tb');if(!box)return;
 if(!Q.trim()){box.innerHTML='';if(grid)grid.style.display='';if(tb)tb.style.display='';return}
 if(grid)grid.style.display='none';if(tb)tb.style.display='none';
 var p=parseQ(Q),chips=[];if(p.size)chips.push(L('계좌 ','Account ')+sz(p.size));if(p.k)chips.push(L(KN[p.k][0],KN[p.k][1]));if(p.st)chips.push(p.st==='i'?L('즉시 펀딩','Instant'):L(p.st+'단계',p.st+'-step'));if(p.max)chips.push('≤ $'+p.max.toLocaleString('en-US'));if(p.bill)chips.push(p.bill==='mo'?L('매달','Monthly'):L('1회','One-time'));if(p.firms)chips.push(p.firms.length+L('개 회사',' firms'));
 var rs=rowsAll().filter(function(x){return(!p.size||x.size===p.size)&&(!p.k||x.k.indexOf(p.k)>=0)&&(!p.st||x.st===p.st)&&(!p.max||x.v<=p.max)&&(!p.bill||x.bill===p.bill)&&(!p.firms||p.firms.indexOf(x.o.id)>=0)});
 rs.sort(function(a,b){return a.v-b.v});var n=rs.length;rs=rs.slice(0,40);
 box.innerHTML='<div class="fvq-chips">'+(chips.length?chips.map(function(c){return '<span>'+E(c)+'</span>'}).join(''):'<span>'+L('조건을 못 알아들었습니다','Could not read the query')+'</span>')+'<em>'+n+L('개','')+'</em></div>'+
 (n?'<div class="fvq-list">'+rs.map(function(x){return '<button class="fvq-r" data-fvq="'+x.o.id+'|'+x.gi+'">'+tile(x.o.f)+'<span class="fvf-m"><b>'+E(x.o.f)+'</b><span>'+E(x.p===x.g||x.g.indexOf(x.p)>=0?x.g:x.g+' · '+x.p)+'</span></span><span class="fvf-r"><b>'+(x.eu?'≈':'')+fm(x.v,x.eu)+'</b><i>'+E(sz(x.size,x.lab))+' · '+(x.bill==='mo'?L('매달','/mo'):L('1회','once'))+'</i></span></button>'}).join('')+'</div>':'<p class="fvf-note">'+L('조건에 맞는 상품이 없습니다. 조건을 하나 빼 보세요.','No plans match. Try removing a condition.')+'</p>')}
function mountQ(){var l=document.getElementById('fvfList');if(!l||document.getElementById('fvfQ'))return;
 var w=document.createElement('div');w.className='fvq';w.innerHTML='<label class="fvq-in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="fvfQ" type="search" autocomplete="off" enterkeyhint="search"></label><div id="fvfRes"></div>';
 l.parentNode.insertBefore(w,l);var i=document.getElementById('fvfQ');function ph(){i.placeholder=L('예: 10만불 코인 1단계, 선물 300달러 이하','e.g. 100k crypto 1-step, futures under $300');i.setAttribute('aria-label',L('상품 검색','Search plans'))}ph();
 new MutationObserver(function(){ph();runQ()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 i.addEventListener('input',function(){Q=i.value;runQ()})}
css+='.fvq{margin:0 0 12px}.fvq-in{display:flex;align-items:center;gap:9px;height:46px;padding:0 14px;border-radius:14px;background:rgba(16,17,20,.86);border:1px solid rgba(255,255,255,.12)}.fvq-in:focus-within{border-color:#C4F82A}.fvq-in svg{width:18px;height:18px;color:#8E8E8E;flex:none}.fvq-in input{all:unset;flex:1;min-width:0;font-size:16px;color:#fff}.fvq-in input::placeholder{color:#777}'+
'.fvq-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:10px 0 8px}.fvq-chips span{font-size:.74rem;padding:4px 9px;border-radius:8px;background:rgba(196,248,42,.12);color:#C4F82A;font-weight:700}.fvq-chips em{font-style:normal;margin-left:auto;font-size:.74rem;color:#8E8E8E}'+
'.fvq-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px}.fvq-r{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:14px;background:rgba(16,17,20,.82);border:1px solid rgba(255,255,255,.08);min-width:0}.fvq-r:hover{border-color:rgba(196,248,42,.35)}';

/* ---------- 로그인·좋아요·구매 인증·리뷰 (2026-12-15) ---------- */
var API='https://api.fillview.trade',ME=null,MINE=null,RVS={},RVF={},GCFG=null,RVMODE=null,STAR=0;
function api(p,o){o=o||{};o.credentials='include';if(o.body&&typeof o.body!=='string'){o.headers={'Content-Type':'application/json'};o.body=JSON.stringify(o.body)}return fetch(API+p,o).then(function(r){return r.json().catch(function(){return{}}).then(function(j){j._st=r.status;return j})})}
function stars(n,sz){var s='';for(var i=1;i<=5;i++)s+='<span style="color:'+(i<=Math.round(n)?'#F5C451':'#3a3a3a')+'">★</span>';return '<span class="fvr-st" style="font-size:'+(sz||'.8rem')+'" aria-label="'+n+'/5">'+s+'</span>'}
function rvLoad(){api('/rv/sum').then(function(j){if(j&&j.firms){RVS=j.firms;redraw()}}).catch(function(){});
 api('/auth/cfg').then(function(j){GCFG=j}).catch(function(){});
 api('/me').then(function(j){if(j&&j.user){ME=j.user;return api('/rv/mine').then(function(m){MINE=m;redraw()})}}).catch(function(){})}
function rvFirm(id){api('/rv/firm?f='+id).then(function(j){if(j&&j.items){RVF[id]=j;if(OPEN===id)redraw()}}).catch(function(){})}
function proofOf(id){return MINE&&MINE.proofs?MINE.proofs.filter(function(p){return p.firm===id})[0]:null}
function myRv(id){return MINE&&MINE.reviews?MINE.reviews.filter(function(p){return p.firm===id})[0]:null}
function rvBlock(o){var id=o.id,d=RVF[id],pr=proofOf(id),mine=myRv(id),liked=MINE&&MINE.likes&&MINE.likes.indexOf(id)>=0,sm=RVS[id]||{};
 var h='<div class="fvr"><div class="fvr-hd"><h4>'+L('리뷰','Reviews')+'</h4>'+(sm.n?stars(sm.avg)+' <b>'+sm.avg+'</b><i>('+sm.n+')</i>':'')+'<button class="fvr-like'+(liked?' on':'')+'" data-fvlike="'+id+'" aria-pressed="'+(liked?'true':'false')+'">♥ '+(sm.likes||0)+'</button></div>';
 if(RVMODE==='login')h+=loginHtml();
 else if(RVMODE==='proof')h+=proofHtml(o);
 else if(RVMODE==='write')h+=writeHtml(mine);
 else{var btn;if(!ME)btn='<button class="fvr-btn" data-fvrm="login">'+L('로그인하고 리뷰 쓰기','Log in to review')+'</button><span class="fvr-gift">'+L('구매 인증하면 Pro 1개월 무료','Verify a purchase, get 1 month of Pro free')+'</span>';
  else if(!pr||pr.st==='no')btn='<button class="fvr-btn" data-fvrm="proof">'+(pr?L('구매 인증 다시 하기','Verify purchase again'):L('구매 인증하고 리뷰 쓰기','Verify purchase to review'))+'</button>'+(pr?'<span class="fvr-sub">'+L('지난 인증이 거절되었습니다','Last proof was rejected')+'</span>':'')+(MINE&&!MINE.rewarded?'<span class="fvr-gift">'+L('첫 구매 인증이 승인되면 Pro 1개월 무료','First approved proof = 1 month of Pro free')+'</span>':'');
  else if(pr.st==='new')btn='<span class="fvr-sub">'+L('구매 인증을 확인하고 있습니다','Checking your proof of purchase')+'</span>';
  else btn='<button class="fvr-btn" data-fvrm="write">'+(mine?L('내 리뷰 고치기','Edit my review'):L('리뷰 쓰기','Write a review'))+'</button>';
  h+='<div class="fvr-act">'+btn+'</div>'}
 if(!d)h+='<p class="fvf-note">'+L('불러오는 중…','Loading…')+'</p>';
 else if(!d.items.length)h+='<p class="fvf-note">'+L('아직 리뷰가 없습니다.','No reviews yet.')+'</p>';
 else h+=d.items.map(function(x){return '<div class="fvr-it"><div class="fvr-ih">'+stars(x.rating)+'<b>'+E(x.name)+'</b><span class="fvr-ok">✓ '+L('구매 인증','Verified')+(x.plan?' · '+E(x.plan):'')+'</span><i>'+new Date(x.at).toISOString().slice(0,10)+'</i></div><p>'+E(x.body)+'</p>'+(ME?'<button class="fvr-rep" data-fvrep="'+x.id+'">'+L('신고','Report')+'</button>':'')+'</div>'}).join('');
 return h+'</div>'}
function loginHtml(){var ret=location.href.split('#')[0].replace(/[?&]login=1/,'')+(OPEN?'#firm='+OPEN:'');
 return '<div class="fvr-box"><b>'+L('로그인','Log in')+'</b>'+(GCFG&&GCFG.google?'<a class="fvr-g" href="'+API+'/auth/google/start?ret='+encodeURIComponent(ret)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.3 9.1 5.4 12 5.4z"/></svg>'+L('구글로 계속하기','Continue with Google')+'</a>':'<span class="fvr-sub">'+L('구글 로그인은 준비 중입니다.','Google login is coming soon.')+'</span>')+
 '<a class="fvr-t" href="https://app.fillview.trade/" target="_blank" rel="noopener">'+L('텔레그램으로 로그인 (앱에서)','Log in with Telegram (in the app)')+'</a><span class="fvr-sub">'+L('앱에서 로그인하면 이 사이트도 로그인됩니다.','Logging in on the app logs you in here too.')+'</span><button class="fvr-x" data-fvrm="">'+L('닫기','Close')+'</button></div>'}
function proofHtml(o){var opts=[];o.c.groups.forEach(function(g){g.items.forEach(function(it){opts.push(g.g.indexOf(it.p)>=0?g.g:g.g+' · '+it.p)})});
 return '<div class="fvr-box"><b>'+L('구매 인증','Verify purchase')+'</b><label class="fvr-l">'+L('산 상품','Plan')+'<select id="fvrPlan">'+opts.map(function(n){return '<option>'+E(n)+'</option>'}).join('')+'</select></label>'+
 '<label class="fvr-l">'+L('영수증·대시보드 사진','Receipt or dashboard screenshot')+'<input id="fvrImg" type="file" accept="image/*"></label><span class="fvr-sub">'+L('운영자만 보고, 확인 뒤 사진은 지웁니다.','Only the operator sees it; it is deleted after review.')+'</span><div class="fvr-row"><button class="fvr-btn" data-fvrsend="'+o.id+'">'+L('보내기','Send')+'</button><button class="fvr-x" data-fvrm="">'+L('취소','Cancel')+'</button></div><span class="fvr-msg" id="fvrMsg" role="status"></span></div>'}
function writeHtml(mine){var v=STAR||(mine?mine.rating:0);
 return '<div class="fvr-box"><b>'+L('리뷰 쓰기','Write a review')+'</b><div class="fvr-pick" role="radiogroup" aria-label="'+L('별점','Rating')+'">'+[1,2,3,4,5].map(function(i){return '<button role="radio" aria-label="'+i+'" aria-checked="'+(i===v?'true':'false')+'" data-fvstar="'+i+'" class="'+(i<=v?'on':'')+'">★</button>'}).join('')+'</div><textarea id="fvrBody" rows="4" maxlength="1500" aria-label="'+L('리뷰 내용','Review')+'" placeholder="'+L('출금, 규칙, 지원은 어땠나요?','How were payouts, rules and support?')+'">'+E(mine?mine.body:'')+'</textarea><div class="fvr-row"><button class="fvr-btn" data-fvrpost="'+OPEN+'">'+L('저장','Save')+'</button><button class="fvr-x" data-fvrm="">'+L('취소','Cancel')+'</button></div><span class="fvr-msg" id="fvrMsg" role="status"></span></div>'}
function shrink(file,cb){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);var q=.75,d=c.toDataURL('image/jpeg',q);while(d.length>430000&&q>.35){q-=.1;d=c.toDataURL('image/jpeg',q)}cb(d.length<=430000?d:null)};im.onerror=function(){cb(null)};im.src=fr.result};fr.readAsDataURL(file)}
function msg(t){var m=document.getElementById('fvrMsg');if(m)m.textContent=t}
function confirmRep(t){if(t.dataset.ask)return true;t.dataset.ask='1';t.textContent=L('한 번 더 누르면 신고','Tap again to report');return false}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-fvlike],[data-fvrm],[data-fvrsend],[data-fvrpost],[data-fvstar],[data-fvrep]');if(!t)return;
 if(t.dataset.fvlike!=null){if(!ME){RVMODE='login';redraw();return}var id=t.dataset.fvlike;api('/rv/like',{method:'POST',body:{f:id}}).then(function(j){if(j._st!==200)return;(RVS[id]||(RVS[id]={n:0,avg:0,likes:0})).likes=j.likes;MINE.likes=(MINE.likes||[]).filter(function(x){return x!==id});if(j.liked)MINE.likes.push(id);redraw()});return}
 if(t.dataset.fvrm!=null){RVMODE=t.dataset.fvrm||null;STAR=(myRv(OPEN)||{}).rating||0;redraw();return}
 if(t.dataset.fvstar){STAR=+t.dataset.fvstar;document.querySelectorAll('[data-fvstar]').forEach(function(b){b.className=+b.dataset.fvstar<=STAR?'on':'';b.setAttribute('aria-checked',+b.dataset.fvstar===STAR?'true':'false')});return}
 if(t.dataset.fvrsend){var id=t.dataset.fvrsend,f=document.getElementById('fvrImg').files[0],plan=document.getElementById('fvrPlan').value;if(!f){msg(L('사진을 골라 주세요','Choose a screenshot'));return}msg(L('보내는 중…','Sending…'));
  shrink(f,function(d){if(!d){msg(L('사진이 너무 큽니다','Image is too large'));return}api('/rv/proof',{method:'POST',body:{f:id,plan:plan,img:d}}).then(function(j){if(j.ok){MINE.proofs=[{firm:id,st:'new',plan:plan}].concat(MINE.proofs||[]);RVMODE=null;redraw()}else msg(j.error==='exists'?L('이미 보냈습니다','Already sent'):j.error==='limit'?L('오늘은 더 보낼 수 없습니다','Daily limit reached'):L('보내지 못했습니다','Could not send'))})});return}
 if(t.dataset.fvrpost){var id=t.dataset.fvrpost,body=(document.getElementById('fvrBody').value||'').trim();if(!STAR){msg(L('별점을 골라 주세요','Pick a rating'));return}if(body.length<10){msg(L('10자 이상 써 주세요','Write at least 10 characters'));return}
  api('/rv/post',{method:'POST',body:{f:id,rating:STAR,body:body}}).then(function(j){if(j.ok){MINE.reviews=(MINE.reviews||[]).filter(function(x){return x.firm!==id}).concat([{firm:id,rating:STAR,body:body}]);RVMODE=null;STAR=0;rvFirm(id);api('/rv/sum').then(function(s){if(s.firms){RVS=s.firms;redraw()}})}else msg(L('저장하지 못했습니다','Could not save'))});return}
 if(t.dataset.fvrep){if(!confirmRep(t))return;api('/rv/report',{method:'POST',body:{id:+t.dataset.fvrep}}).then(function(){t.textContent=L('신고됨','Reported');t.disabled=true});return}});
css+='.fvr{margin-top:14px;border-top:1px solid rgba(255,255,255,.08);padding-top:12px}.fvr-hd{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.fvr-hd h4{margin:0 6px 0 0;font-size:.95rem}.fvr-hd b{font-size:.85rem}.fvr-hd i{font-style:normal;font-size:.75rem;color:#8E8E8E}'+
'.fvr-like{all:unset;cursor:pointer;margin-left:auto;font-size:.8rem;padding:6px 11px;border-radius:10px;background:rgba(255,255,255,.07);color:#ddd}.fvr-like.on{background:rgba(242,138,156,.18);color:#F28A9C}'+
'.fvr-act{margin:10px 0}.fvr-btn{all:unset;cursor:pointer;display:inline-flex;align-items:center;height:40px;padding:0 15px;border-radius:12px;background:#C4F82A;color:#000;font-weight:700;font-size:.85rem}.fvr-sub{display:block;font-size:.74rem;color:#8E8E8E;margin-top:6px}'+
'.fvr-box{display:flex;flex-direction:column;gap:9px;margin:10px 0;padding:13px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}.fvr-g,.fvr-t{display:flex;align-items:center;justify-content:center;gap:9px;height:44px;border-radius:12px;font-weight:700;font-size:.88rem;text-decoration:none}.fvr-g{background:#fff;color:#1f1f1f}.fvr-g svg{width:18px;height:18px}.fvr-t{background:rgba(42,171,238,.16);color:#7cc8f5}'+
'.fvr-x{all:unset;cursor:pointer;font-size:.8rem;color:#aaa;padding:8px 4px}.fvr-row{display:flex;gap:10px;align-items:center}.fvr-l{display:flex;flex-direction:column;gap:5px;font-size:.76rem;color:#aaa}.fvr-l select,.fvr-l input,#fvrBody{font:inherit;font-size:16px;color:#fff;background:#141414;border:1px solid #2a2a2a;border-radius:10px;padding:9px 10px;box-sizing:border-box;width:100%}'+
'.fvr-pick{display:flex;gap:4px}.fvr-pick button{all:unset;cursor:pointer;font-size:1.7rem;line-height:1;color:#3a3a3a;padding:2px 3px}.fvr-pick button.on{color:#F5C451}.fvr-msg{font-size:.76rem;color:#F28A9C}.fvr-gift{display:block;font-size:.74rem;color:#C4F82A;margin-top:7px}'+
'.fvr-it{padding:10px 0;border-top:1px solid rgba(255,255,255,.06)}.fvr-ih{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:.78rem}.fvr-ih b{font-size:.82rem}.fvr-ih i{font-style:normal;color:#777;margin-left:auto}.fvr-ok{font-size:.7rem;color:#9BD86B}.fvr-it p{margin:5px 0 0;font-size:.85rem;line-height:1.5;white-space:pre-line;word-break:break-word}.fvr-rep{all:unset;cursor:pointer;font-size:.7rem;color:#777;margin-top:4px}.fvr-st{letter-spacing:1px}';

function redraw(){mountQ();var a=document.getElementById('fvfList');if(a)list(a);runQ();var b=document.getElementById('fvfDeals');if(b)deals(b);if(OPEN){var o=build().filter(function(x){return x.id===OPEN})[0];if(o)document.querySelector('#fvfSheet .fvf-pn').innerHTML=sheetHtml(o)}}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-fvf],[data-fvk],[data-fvt],[data-fvx],[data-fvr],[data-fvq]');if(!t)return;
 if(t.dataset.fvq){var q=t.dataset.fvq.split('|');openF(q[0],true,+q[1]);return}
 if(t.dataset.fvf){openF(t.dataset.fvf)}else if(t.dataset.fvk){FILTER=t.dataset.fvk;redraw()}else if(t.dataset.fvt!=null){TAB=+t.dataset.fvt;redraw()}else if(t.hasAttribute('data-fvx')){closeF()}
 else if(t.dataset.fvr){var pid=t.dataset.fvr;closeF(false);if(typeof window.detail==='function'){try{history.replaceState(null,'','#'+pid)}catch(x){}window.detail(pid,true)}else location.href='prop.html#'+pid}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeF()});
window.addEventListener('popstate',function(){if(!/^#firm=/.test(location.hash))closeF(false);else openF(location.hash.slice(6),false)});
new MutationObserver(redraw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
addCss();
var v=(document.currentScript&&document.currentScript.dataset.v)||'1';
Promise.all([fetch('prop-catalog.json?v='+v).then(function(r){return r.json()}),fetch('prop-firms.json?v=20261214f').then(function(r){return r.json()})]).then(function(a){CAT=a[0];PF=a[1];redraw();rvLoad();if(/[?&]login=1/.test(location.search)){try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}}
 var m=location.hash.match(/^#firm=(.+)/);if(m)openF(m[1],false);
 fetch('https://api.fillview.trade/propdeals').then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.firms){LIVE=j;redraw()}}).catch(function(){})}).catch(function(){});
})();
