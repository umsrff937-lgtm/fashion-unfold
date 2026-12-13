(function(){
if(window.FU8)return;window.FU8=1;

document.head.insertAdjacentHTML('beforeend','<style>'+
'.xcat{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden;cursor:pointer;transition:.25s}'+
'.xcat:hover{transform:translateY(-4px);box-shadow:0 16px 30px #0002;border-color:var(--gold)}'+
'.xcat-im{aspect-ratio:1;background:linear-gradient(135deg,#4a2c1a,#241309) center/cover;background-size:cover;display:flex;align-items:center;justify-content:center;color:#ffffffaa;font:800 30px var(--hf)}'+
'.xcat-t{padding:11px 13px}'+
'.xcat-t b{font:700 16px var(--hf);display:block}'+
'.xcat-t small{color:var(--mut)}'+
'.xbackwrap{grid-column:1/-1;margin:0 0 6px}'+
'.xgbox{margin:16px 0;padding:12px;border:1px solid var(--line);border-radius:12px}'+
'</style>');

function cg(c){return ((c&&c.grp)||'').toString().toLowerCase();}
function catIn(c,g){if(!g)return true;g=g.toLowerCase();var x=cg(c);return x==g||x=='both';}
function grpOf(p){if(p&&p.grp)return p.grp;var c=CT.find(function(x){return x.id==p.category_id;})||{};return c.grp||'';}
function pIn(p,g){if(!g)return true;g=g.toLowerCase();var x=(grpOf(p)||'').toLowerCase();return x==g||x=='both';}
function catThumb(cid){var p=P.find(function(x){return x.category_id==cid&&(x.images||[]).length;});return p?p.images[0]:'';}

window.xgrp=function(g){grp=(grp==g?'':g);cat='';draw();var f=$('fl');if(f)f.scrollIntoView({behavior:'smooth'});};
window.xcat=function(id){cat=id;draw();var f=$('fl');if(f)f.scrollIntoView({behavior:'smooth'});};

window.draw=function(){
var m=+$('pr').value||1e9,s=($('sr').value||'').toLowerCase();
$('pv').textContent=rs(m);

$('gb').innerHTML=['Men','Women'].map(function(g){
return '<span class="gb'+(g==grp?' on':'')+'" onclick="xgrp(\''+g+'\')">'+g+'</span>';}).join('');

var cats=CT.filter(function(c){return catIn(c,grp);});
$('chips').innerHTML='<span class="'+(!cat?'on':'')+'" onclick="xcat(\'\')">All</span>'+
cats.map(function(c){
return '<span class="'+(cat==c.id?'on':'')+'" data-c="'+c.id+'"'+ce()+' onclick="'+(E?'':'xcat(\''+c.id+'\')')+'">'+esc(c.name)+'</span>';}).join('')+
(E?'<span onclick="newCat()">+ Category</span>':'');

if(grp&&!cat){
var t=cats.map(function(c){
var th=catThumb(c.id),n=P.filter(function(p){return p.category_id==c.id&&(p.is_active||M==2);}).length;
return '<div class="xcat" onclick="xcat(\''+c.id+'\')"><div class="xcat-im"'+(th?' style="background-image:url(\''+esc(th)+'\')"':'')+'>'+(th?'':'FU')+'</div><div class="xcat-t"><b>'+esc(c.name)+'</b><small>'+n+' item'+(n==1?'':'s')+'</small></div></div>';}).join('');
$('shop').innerHTML=t||'<p style="padding:0 14px">Is collection mein abhi koi category nahi. Advance admin mein chip se + Category banayein.</p>';
if(window.fuPaint)try{fuPaint()}catch(e){}
return;}

var list=P.filter(function(p){
return (p.is_active||M==2)&&pIn(p,grp)&&(!cat||p.category_id==cat)&&p.price<=m&&(p.name+' '+(p.craft||'')).toLowerCase().indexOf(s)>-1;});
var back=(grp&&cat)?'<div class="xbackwrap"><button class="btn alt sm" onclick="xcat(\'\')">\u2039 '+esc(grp)+' ki saari categories</button></div>':'';
$('shop').innerHTML=back+(list.map(cardH).join('')||'<p style="padding:0 14px">Koi product nahi mila.</p>');
if(window.fuPaint)try{fuPaint()}catch(e){}
};

window.npSelGrp='';
window.newP=function(){
window.npSelGrp='';
panel('Naya product',
'<small>1. Ye product kis collection ka hai?</small>'+
'<div class="chips" id="np_g" style="margin:6px 0 12px">'+
'<span onclick="npGrp(\'Men\',this)">Men</span>'+
'<span onclick="npGrp(\'Women\',this)">Women</span>'+
'<span onclick="npGrp(\'Both\',this)">Both</span></div>'+
'<small>2. Category chunein</small>'+
'<select id="np_c"><option value="">Pehle upar Men/Women/Both chunein</option></select>'+
'<input id="np_n" placeholder="Naam">'+
'<input id="np_p" placeholder="Price (Rs)" type="number">'+
'<input id="np_s" placeholder="Stock" type="number">'+
'<input id="np_f" placeholder="Craft (optional)">'+
'<button class="btn" style="width:100%" onclick="npGo()">Banayein</button>'+
'<p class="mut">Banane ke baad photo, size, tafseel product par tap karke jorein.</p>');
};
window.npGrp=function(g,el){
window.npSelGrp=g;
el.parentNode.querySelectorAll('span').forEach(function(s){s.classList.toggle('on',s==el);});
var cats=CT.filter(function(c){return catIn(c,g);});
$('np_c').innerHTML=cats.length?cats.map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+'</option>';}).join(''):'<option value="">Is collection mein koi category nahi. Pehle + Category banayein.</option>';
};
window.npGo=async function(){
if(!window.npSelGrp)return toast('Pehle Men / Women / Both chunein');
var cid=$('np_c').value;if(!cid)return toast('Category chunein');
var b={category_id:cid,name:$('np_n').value.trim(),price:+$('np_p').value,stock:+$('np_s').value||0,craft:$('np_f').value.trim(),description:'',images:[],is_active:true,grp:window.npSelGrp};
if(!b.name||!b.price)return toast('Naam aur price zaroori hain');
try{var r=await api('POST','products',b,'return=representation');P.unshift(r[0]);history.back();setTimeout(function(){show(r[0].id);},60);}
catch(e){toast('Nahi bana: '+e.message);}
};

window.newCat=function(){
panel('Nayi category',
'<input id="nc_n" placeholder="Naam (jaise Velvet)">'+
'<select id="nc_g"><option>Men</option><option>Women</option><option>Both</option></select>'+
'<button class="btn" style="width:100%" onclick="ncGo()">Banayein</button>'+
'<p class="mut">Men category Men collection mein, Women category Women collection mein aayegi.</p>');
};

var _show=window.show;
window.show=function(id){
_show.apply(this,arguments);
if(!E)return;
var d=stack[stack.length-1];if(!d)return;
var pb=d.querySelector('.pb');if(!pb||pb.querySelector('.xgbox'))return;
var p=P.find(function(x){return x.id==id;});if(!p)return;
var cur=(p.grp||grpOf(p)||'').toString();
var div=document.createElement('div');div.className='xgbox';
div.innerHTML='<small>Ye product kis collection mein dikhe?</small><div class="chips" style="margin-top:6px">'+
['Men','Women','Both'].map(function(g){return '<span class="'+(cur.toLowerCase()==g.toLowerCase()?'on':'')+'" onclick="xsetgrp(\''+id+'\',\''+g+'\',this)">'+g+'</span>';}).join('')+'</div>';
pb.appendChild(div);
};
window.xsetgrp=async function(id,g,el){
try{await api('PATCH','products?id=eq.'+id,{grp:g},'return=minimal');
var p=P.find(function(x){return x.id==id;});if(p)p.grp=g;
el.parentNode.querySelectorAll('span').forEach(function(s){s.classList.toggle('on',s==el);});
toast('Collection set: '+g);}
catch(e){toast('Nahi badla: '+e.message);}
};

try{draw();}catch(e){}
})();
/* FU: per-product mannequin photos and Atelier selection */
(function () {
  'use strict';
  if (window.FU_PRODUCT_DUMMY_V1) return;
  window.FU_PRODUCT_DUMMY_V1 = true;

  const angles = ['Front', 'Side', 'Back'];
  const shapes = [
    ['', 'Sirf asli photos, 3D band'],
    ['M01', 'Men: straight kurta'],
    ['M02', 'Men: long achkan'],
    ['M03', 'Men: kameez'],
    ['MS1', 'Men: Pashmina shawl'],
    ['MS2', 'Men: chadar'],
    ['MS3', 'Men: wool shawl'],
    ['W01', 'Women: flared Anarkali'],
    ['W02', 'Women: kalidar suit'],
    ['W03', 'Women: straight suit'],
    ['WS1', 'Women: zari dupatta'],
    ['WS2', 'Women: velvet shawl'],
    ['WS3', 'Women: light dupatta']
  ];
  const key = id => 'fu_mannequin_v1_' + id;
  const find = id => P.find(p => String(p.id) === String(id));
  const adv = () => typeof M !== 'undefined' && M === 2 && ROLE === 'advance';
  const get = id => {
    try { return JSON.parse(T[key(id)] || '{}') || {}; }
    catch (_) { return {}; }
  };
  const clean = url => {
    if (!url) return '';
    try {
      const u = new URL(url, location.href);
      return u.protocol === 'https:' &&
        [location.origin, new URL(SB_URL).origin].includes(u.origin)
        ? u.href : '';
    } catch (_) { return ''; }
  };

  const css = document.createElement('style');
  css.textContent = `
    .fuPair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);
      gap:10px;margin:0 0 14px}
    .fuPair figure{margin:0;min-width:0}
    .fuFrame{width:100%;aspect-ratio:3/4;display:grid;place-items:center;
      overflow:hidden;background:var(--card);border:1px solid var(--line);
      border-radius:8px;color:var(--mut);font-size:12px;text-align:center}
    .fuFrame img{width:100%;height:100%;object-fit:contain;display:block}
    .fuPair figcaption{font-weight:700;margin:5px 0}
    .fuViews{display:flex;gap:4px;overflow:auto;padding:3px 0}
    .fuViews button{flex:none;background:var(--card);color:var(--ink);
      border:1px solid var(--line);border-radius:6px;padding:5px 8px;
      font-size:12px;cursor:pointer}
    .fuViews button[aria-pressed=true]{background:var(--ink);color:var(--card)}
    .fuDummyForm label{display:block;margin:10px 0}
    .fuDummyForm img{width:48px;height:64px;object-fit:contain;vertical-align:middle}
    .fuDummyForm input[type=checkbox]{width:auto;margin:0 4px}
    .fuDummyForm input[type=color]{height:43px;padding:3px}
  `;
  document.head.appendChild(css);

  function button(text, fn, cls = 'btn alt sm') {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.textContent = text;
    b.onclick = fn;
    return b;
  }

  function gallery(title, rows) {
    const fig = document.createElement('figure');
    const frame = document.createElement('div');
    const caption = document.createElement('figcaption');
    const views = document.createElement('div');
    frame.className = 'fuFrame'; views.className = 'fuViews';
    caption.textContent = title;
    fig.append(frame, caption, views);

    function select(i) {
      const im = new Image();
      im.alt = title + ' · ' + rows[i][0];
      im.onerror = () => { frame.textContent = 'Photo load nahi hui.'; };
      frame.replaceChildren(im); im.src = rows[i][1];
      [...views.children].forEach((b, j) =>
        b.setAttribute('aria-pressed', String(i === j)));
    }
    rows.forEach(([label], i) => views.append(button(label, () => select(i), '')));
    if (rows.length) select(0);
    else frame.textContent = 'Product photo abhi nahi lagi.';
    return fig;
  }

  function openStudio(p) {
    const d = get(p.id);
    if (!d.shape) return false;
    try {
      // Public display details only. Never copy admin login or customer data.
      sessionStorage.setItem('fu_atelier_pick_v1', JSON.stringify({
        id: String(p.id), name: String(p.name), price: Number(p.price),
        shape: d.shape, color: d.color || '',
        photos: Object.fromEntries(angles.map(a => [a, clean(d[a])]))
      }));
      location.assign('./atelier.html?piece=' + encodeURIComponent(p.id));
      return true;
    } catch (_) {
      toast('Studio nahi khula. Chrome mein site storage allow karein.');
      return false;
    }
  }

  function editor(id) {
    if (!adv()) return;
    const p = find(id);
    if (!p) return toast('Product nahi mila.');
    const old = get(id);
    const d = panel('Product dummy', '');
    const pb = d.querySelector('.pb');
    pb.innerHTML = `
      <form class="fuDummyForm">
        <h2>${esc(p.name)}</h2>
        <p>Isi product ko dummy par pehna kar photo lo.
        Front pehli photo hai. Side aur Back optional hain.</p>
        ${angles.map(a => `
          <fieldset><legend>${a} photo</legend>
          ${clean(old[a]) ? `<img src="${esc(clean(old[a]))}" alt="${a}">
          <label><input type="checkbox" name="rm${a}"> Purani photo hatao</label>` : ''}
          <input type="file" name="${a}" accept="image/jpeg,image/png,image/webp">
          </fieldset>`).join('')}
        <label>Game-style 3D mein is piece ki shape
          <select name="shape">${shapes.map(([v, t]) =>
            `<option value="${v}" ${old.shape === v ? 'selected' : ''}>${t}</option>`
          ).join('')}</select>
        </label>
        <label>3D kapray ka rang
          <input type="color" name="color"
            value="${/^#[0-9a-f]{6}$/i.test(old.color || '') ? old.color : '#786556'}">
        </label>
        <small>Rang sirf 3D preview ka hai. Asli photo nahi badlegi.</small>
        <p><button class="btn" type="submit">Dummy save karein</button></p>
        <p role="status" class="fuStatus"></p>
      </form>`;
    const form = pb.querySelector('form');
    form.onsubmit = async ev => {
      ev.preventDefault();
      if (!adv()) return;
      const submit = form.querySelector('[type=submit]');
      const status = form.querySelector('.fuStatus');
      if (submit.disabled) return;
      submit.disabled = true;
      try {
        const next = { ...old, shape: form.elements.shape.value,
          color: form.elements.color.value };
        for (const a of angles) {
          const f = form.elements[a].files[0];
          if (f && (!['image/jpeg','image/png','image/webp'].includes(f.type)
              || f.size > 8 * 1024 * 1024))
            throw Error(a + ': JPG, PNG ya WebP choose karo, 8 MB tak.');
        }
        for (const a of angles) {
          const f = form.elements[a].files[0];
          if (f) {
            status.textContent = a + ' photo upload ho rahi hai…';
            const url = clean(await upl('products', f));
            if (!url) throw Error(a + ' photo ka link nahi mila.');
            next[a] = url;
          } else if (form.elements['rm' + a]?.checked) delete next[a];
        }
        await saveK(key(id), JSON.stringify(next));
        Object.assign(old, next);
        angles.forEach(a => { if (!next[a]) delete old[a]; });
        form.querySelectorAll('input[type=file]').forEach(el => el.value = '');
        form.querySelectorAll('input[type=checkbox]').forEach(el => el.checked = false);
        status.textContent = 'Save ho gaya. Neeche product preview dekho.';
        if (!pb.querySelector('.fuPreview'))
          pb.append(button('Product preview dekho', () => show(p.id), 'btn alt fuPreview'));
        toast('Dummy save ho gayi');
      } catch (err) {
        status.textContent = 'Save nahi hua: ' + err.message;
      } finally { submit.disabled = false; }
    };
  }

  function manager() {
    if (!adv()) return;
    const d = panel('Product dummy / photos', '');
    const pb = d.querySelector('.pb');
    if (!P.length) { pb.textContent = 'Abhi products load nahi hue.'; return; }
    const list = document.createElement('select');
    list.setAttribute('aria-label', 'Product chunein');
    P.forEach(p => list.add(new Option(p.name + ' · ' + rs(p.price), p.id)));
    pb.append(list, button('Is product ki dummy edit karein', () => editor(list.value), 'btn'));
  }

  function decorate(d) {
    const pb = d.querySelector('.pb');
    if (!pb || pb.dataset.fuDummyDone) return;
    pb.dataset.fuDummyDone = '1';
    const title = d.querySelector('.pt b')?.textContent.trim() || '';
    if (adv() && /^advance admin$/i.test(title)) {
      pb.prepend(button('Product dummy / photos', manager, 'btn'));
      return;
    }
    const h = pb.querySelector('h2[data-p$=":name"]');
    if (!h) return;
    const p = find(h.dataset.p.slice(0, -5));
    if (!p) return;
    const data = get(p.id);
    const dummy = angles.map(a => [a, clean(data[a])]).filter(r => r[1]);
    if (dummy.length) {
      const pair = document.createElement('div');
      pair.className = 'fuPair';
      pair.append(gallery('Dummy par look', dummy),
        gallery('Product photos', (p.images || []).map((u,i) =>
          [String(i+1), clean(u)]).filter(r => r[1])));
      const oldGallery = pb.querySelector('.cw');
      if (oldGallery) oldGallery.parentElement.replaceChild(pair, oldGallery);
      else pb.prepend(pair);
    }
    if (data.shape) pb.prepend(button('3D Atelier mein dekhein', () => openStudio(p)));
    if (adv()) pb.prepend(button('Dummy photo / 3D edit karein', () => editor(p.id)));
  }

  // Add controls to existing panels; do not replace dashboard, khata or cart.
  new MutationObserver(records => {
    for (const r of records) for (const n of r.addedNodes)
      if (n.nodeType === 1 && n.matches('.pn')) decorate(n);
  }).observe(document.body, {childList:true});
  document.querySelectorAll('.pn').forEach(decorate);

  const bar = document.getElementById('adm');
  function barButton() {
    const row = bar?.querySelector('.adm');
    if (adv() && row && !row.querySelector('.fuDummyBtn'))
      row.append(button('Product dummy', manager, 'fuDummyBtn'));
  }
  if (bar) new MutationObserver(barButton).observe(bar,{childList:true,subtree:true});
  barButton();

  // A configured product card opens its own Atelier, not a generic sample.
  // Leave the existing Add to bag, variant selection and admin actions alone.
  document.getElementById('shop')?.addEventListener('click', ev => {
    if (M || ev.target.closest('button,a,input,select,[contenteditable="true"]')) return;
    const h = ev.target.closest('.card')?.querySelector('h3[data-p$=":name"]');
    const p = h && find(h.dataset.p.slice(0, -5));
    if (p && get(p.id).shape && openStudio(p)) {
      ev.preventDefault(); ev.stopPropagation();
    }
  }, true);

  // Return from the Atelier to this exact product's real gallery and checkout.
  const wanted = new URLSearchParams(location.search).get('fu_detail');
  if (wanted) {
    let tries = 0;
    const timer = setInterval(() => {
      const p = find(wanted);
      if (!p && ++tries < 100) return;
      clearInterval(timer);
      if (p && (p.is_active || adv())) show(p.id);
    }, 150);
  }
})();
