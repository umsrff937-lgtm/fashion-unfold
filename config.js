/* Fashion Unfold | complete config.js */
const SB_URL = "https://eknyqixcficgdkpthutq.supabase.co";
const SB_KEY = "sb_publishable_RhUG6pI6c0yBjibqKf3yZA_Gu48SIAC";
const BRAND = "FU";
const TAG = "Fashion Unfolded";

/* Keep the shop's original branding behaviour. */
(() => {
  const old = "HAFIZ SHAWL";
  const oldURL = encodeURIComponent(old);
  function text(s) {
    return s.split(oldURL).join(encodeURIComponent(BRAND)).split(old).join(BRAND);
  }
  function fix(n) {
    if (n.nodeType === 3) {
      const v = text(n.nodeValue).replace(/^\s*Dukan:\s*$/, "").replace(/^Daily:\s*/, "");
      if (v !== n.nodeValue) n.nodeValue = v;
    } else if (n.nodeType === 1) {
      if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) return;
      for (const k of ["href","alt","title"]) {
        const v = n.getAttribute(k);
        if (v && (v.includes(old) || v.includes(oldURL))) n.setAttribute(k,text(v));
      }
      n.childNodes.forEach(fix);
    }
  }
  new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === "childList") m.addedNodes.forEach(fix);
      else fix(m.target);
    }
  }).observe(document.documentElement,{
    childList:true,subtree:true,characterData:true,attributes:true,
    attributeFilter:["href","alt","title"]
  });
  const start = () => {
    document.title = text(document.title);
    if (document.body) fix(document.body);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",start);
  else start();
})();

/* Keep the existing admin, khata, orders, category and photo files. */
window.addEventListener("load", () => {
  const files = ["app5.js","app6.js","app7.js","app8.js"];
  function next(i) {
    if (i === files.length) {
      installFUStudio();
      return;
    }
    const s = document.createElement("script");
    s.src = "./" + files[i] + "?v=2";
    s.onload = s.onerror = () => next(i+1);
    document.body.appendChild(s);
  }
  next(0);
});

function installFUStudio() {
  "use strict";
  const shop = document.getElementById("shop");
  if (!shop || window.FU_STUDIO_LAYOUT_V3) return;
  window.FU_STUDIO_LAYOUT_V3 = true;

  const node = (tag,cls,txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  };
  const btn = (label,fn,cls="fuButton") => {
    const b=node("button",cls,label);
    b.type="button";
    b.onclick=fn;
    return b;
  };
  function product(id) {
    return typeof P === "undefined" ? null : P.find(p=>String(p.id)===String(id));
  }
  function meta(id) {
    try {
      const v=JSON.parse(T["fu_mannequin_v1_"+id] || "{}");
      return v && typeof v==="object" ? v : {};
    } catch { return {}; }
  }
  function publicImage(v) {
    if(typeof v!=="string" || !v.trim())return "";
    try {
      const u=new URL(v,location.href);
      return u.protocol==="https:" ? u.href : "";
    } catch { return ""; }
  }
  const angles=["Front","Side","Back"];
  function realPhotos(p) {
    const d=meta(p.id);
    return angles.map(a=>({name:a,url:publicImage(d[a])})).filter(a=>a.url);
  }
  function isAdmin() {
    return typeof M!=="undefined" && !!M;
  }
  function kindOf(shape) {
    if (/^(MS|WS)[123]$/.test(shape)) return "shawl";
    if (/^[MW]0[123]$/.test(shape)) return "suit";
    return "";
  }
  function piece(p) {
    if(!p)return null;
    const d=meta(p.id),kind=kindOf(d.shape);
    if(!kind)return null;
    return {
      p,kind,shape:d.shape,group:d.shape[0]==="W"?"Women":"Men",
      color:/^#[a-f0-9]{6}$/i.test(d.color||"")?d.color:"#89765f"
    };
  }
  const price = n => "Rs "+Number(n||0).toLocaleString("en-PK");

  const style=node("style");
  style.textContent=`
    #shop .card>.im,#shop .xcat-im{
      width:100%!important;height:auto!important;min-height:0!important;
      max-height:none!important;aspect-ratio:4/3!important;
      background-position:center!important;background-size:cover!important
    }
    .fuMedia{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:9px}
    .fuMedia figure{min-width:0;margin:0}
    .fuMedia figcaption{font-size:12px;font-weight:700;margin:5px 0}
    .fuPortrait{position:relative;width:100%;aspect-ratio:3/4;overflow:hidden;
      border:1px solid var(--line);border-radius:6px;background:var(--card);
      display:grid;place-items:center}
    .fuPortrait img{display:block;width:100%;height:100%;object-fit:contain}
    .fuEmpty{padding:10px;text-align:center;color:var(--mut);font-size:12px}
    .fuChoices{display:flex;gap:4px;overflow:auto;padding:2px 0 5px}
    .fuChoices button,.fuButton,.fuChip{cursor:pointer;border:1px solid var(--line);
      border-radius:5px;background:var(--card);color:var(--ink);
      font:600 12px/1.3 inherit;padding:8px 11px}
    .fuChoices button{flex:none;padding:5px 7px;font-size:11px}
    .fuChoices [aria-pressed=true],.fuChip[aria-pressed=true]{border-color:var(--ink)}
    .fuEnter{display:block;width:100%;margin:10px 0 14px;text-align:center}
    .fuStudio{position:fixed;inset:0;z-index:500;background:var(--bg);
      color:var(--ink);overflow:auto;overscroll-behavior:contain}
    .fuStudio h1,.fuStudio h2{font-family:var(--hf);line-height:1.1}
    .fuStudio h1{font-size:clamp(26px,4vw,46px);margin:5px 0}
    .fuStudio h2{font-size:24px;margin:8px 0}
    .fuStudioTop,.fuStudioInner{width:min(100%,960px);margin:auto;padding:12px 16px}
    .fuStudioTop{display:flex;align-items:center;justify-content:space-between;
      gap:10px;border-bottom:1px solid var(--line)}
    .fuStudioInner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px}
    .fuStudioInner>*{min-width:0}
    .fuStudio small,.fuNote{color:var(--mut);font-size:12px}
    .fuModelBox{position:relative;width:100%;aspect-ratio:3/4;max-height:62vh;
      border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--card)}
    .fuCanvas{display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab}
    .fuCanvas:active{cursor:grabbing}
    .fuModelMsg{position:absolute;inset:0;display:grid;place-content:center;
      text-align:center;padding:16px;color:var(--mut);font-size:12px}
    .fuTools{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
    .fuRail{position:relative;display:flex;align-items:flex-start;gap:10px;
      overflow-x:auto;padding:0 4px 8px;scroll-snap-type:x proximity}
    .fuRail:before{content:"";position:absolute;top:15px;left:0;right:0;
      height:5px;background:linear-gradient(#797167,#ded9cd,#807565);border-radius:4px}
    .fuHang{position:relative;flex:0 0 112px;scroll-snap-align:start;padding:0 3px 7px;
      border:0;border-bottom:2px solid transparent;background:none;color:inherit;
      cursor:pointer;text-align:center}
    .fuHang[aria-pressed=true]{border-color:var(--gold)}
    .fuHang svg{width:100%;height:139px;display:block}
    .fuHang strong{display:block;font-size:12px;line-height:1.3;overflow-wrap:anywhere}
    .fuHang small{display:block;margin-top:3px}
    .fuStudio [hidden]{display:none!important}
    @media(max-width:650px){
      body:not(.ed) header:has(.hrow){display:block;padding:0}
      body:not(.ed) header .hrow{padding:6px 14px}
      body:not(.ed) header .navx{display:flex;flex-wrap:wrap;overflow:visible;
        gap:2px 5px;padding:0 10px 5px;white-space:normal}
      body:not(.ed) header .navx a{padding:3px 6px;font-size:11px}
      body:not(.ed) .flt{gap:6px}
      body:not(.ed) .flt .chips{gap:5px}
      body:not(.ed) .flt .chips span{padding:5px 10px}
      body:not(.ed) .xsec{padding-block:22px}
      #shop{column-gap:9px;row-gap:12px}
      .fuStudioInner{display:block;padding:9px 13px 25px}
      .fuModelBox{height:clamp(235px,39svh,360px);aspect-ratio:auto}
      .fuHang{flex-basis:95px}.fuHang svg{height:115px}
      .fuStudioTop{padding:8px 13px}.fuStudio h1{font-size:27px}
    }
  `;
  document.head.appendChild(style);

  /* One graphics download, only when a 3D view is actually opened. */
  let library;
  function three() {
    if(window.THREE?.WebGLRenderer)return Promise.resolve(window.THREE);
    if(library)return library;
    library=new Promise((resolve,reject)=>{
      const s=node("script");
      s.src="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js";
      s.onload=()=>window.THREE?resolve(window.THREE):reject(Error("3D unavailable"));
      s.onerror=()=>reject(Error("3D download nahi hua."));
      document.head.appendChild(s);
    }).catch(e=>{library=null;throw e});
    return library;
  }

  /* A real rotatable mesh. It models cut and colour, not photographed embroidery. */
  function mannequin(box) {
    const msg=node("div","fuModelMsg","3D load ho raha hai…");
    box.append(msg);
    let destroyed=false,drawFn=null,disposeFn=null,turnFn=null;
    let current={group:"Men",suit:null,shawl:null};
    three().then(R=>{
      if(destroyed||!box.isConnected)return;
      const renderer=new R.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));
      renderer.setClearColor(0,0);
      renderer.outputEncoding=R.sRGBEncoding;
      const cv=renderer.domElement;
      cv.className="fuCanvas";cv.tabIndex=0;
      cv.setAttribute("aria-label","Dummy: ungli se left ya right ghumayein");
      box.append(cv);msg.remove();
      const scene=new R.Scene(),root=new R.Group();
      scene.add(root);
      const camera=new R.PerspectiveCamera(32,1,.01,30);
      scene.add(new R.HemisphereLight(0xfff8ea,0x98877a,1.05));
      const lamp=new R.DirectionalLight(0xfff6df,1.05);
      lamp.position.set(-2,3,3);scene.add(lamp);
      let rotation=-.16,frame=0;
      function render(){
        if(destroyed||frame)return;
        frame=requestAnimationFrame(()=>{
          frame=0;
          if(destroyed)return;
          const w=box.clientWidth,h=box.clientHeight;
          if(!w||!h)return;
          renderer.setSize(w,h,false);
          camera.aspect=w/h;
          camera.position.set(0,1.05,Math.max(3.85,1.95/camera.aspect));
          camera.lookAt(0,1.04,0);
          camera.updateProjectionMatrix();
          root.rotation.y=rotation;
          renderer.render(scene,camera);
        });
      }
      function clear(){
        while(root.children.length){
          const a=root.children[0];root.remove(a);
          a.geometry.dispose();a.material.dispose();
        }
      }
      function mesh(geo,color,rough=.75){
        const mat=new R.MeshStandardMaterial({
          color,roughness:rough,metalness:.025,side:R.DoubleSide
        });
        const a=new R.Mesh(geo,mat);root.add(a);return a;
      }
      function oval(x,y,z,rx,ry,rz,color){
        const a=mesh(new R.SphereGeometry(1,24,18),color);
        a.position.set(x,y,z);a.scale.set(rx,ry,rz);return a;
      }
      function tube(a,b,r1,r2,color){
        const A=new R.Vector3(...a),B=new R.Vector3(...b),v=B.clone().sub(A);
        const o=mesh(new R.CylinderGeometry(r2,r1,v.length(),20),color);
        o.position.copy(A).add(B).multiplyScalar(.5);
        o.quaternion.setFromUnitVectors(new R.Vector3(0,1,0),v.normalize());
        return o;
      }
      function rebuild(){
        clear();
        const {group,suit,shawl}=current,female=group==="Women";
        const skin="#bca995",c=suit?.color||"#c4b7a4",trim="#bca27c";
        const shoulder=female?.202:.238;
        const flared=suit?.shape==="W01"||suit?.shape==="W02";
        const hem=flared?.22:suit?.shape==="M02"?.47:.61;
        for(const side of [-1,1]){
          tube([side*.115,.09,0],[side*.105,.94,0],.054,.102,c);
          oval(side*.115,.06,.04,.063,.048,.113,"#514539");
        }
        tube([0,1.48,0],[0,1.71,0],.065,.064,skin);
        oval(0,1.801,0,female?.092:.101,.143,.098,skin);
        const rings=[
          [flared?.365:.24,hem],[flared?.34:.233,hem+.09],
          [.205,.93],[female?.151:.183,1.17],[shoulder*.98,1.40],
          [shoulder,1.48],[.155,1.53],[.074,1.55]
        ];
        const geom=new R.LatheGeometry(rings.map(([r,y])=>new R.Vector2(r,y)),80);
        const pos=geom.attributes.position;
        for(let i=0;i<pos.count;i++){
          const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
          const fold=1+.035*Math.cos(14*Math.atan2(x,z))*Math.max(0,(1.24-y));
          pos.setXYZ(i,x*fold,y,z*.68*fold);
        }
        geom.computeVertexNormals();mesh(geom,c);
        tube([0,1.54,0],[0,1.58,0],.074,.070,c);
        for(let i=0;i<4;i++){
          const y=1.48-i*.046;
          oval(0,y,.146,.006,.006,.003,trim);
        }
        for(const side of [-1,1]){
          const a=[side*(shoulder-.018),1.46,0],
            b=[side*(shoulder+.052),1.23,.009],
            d=[side*(shoulder+.065),1.01,.048];
          oval(...a,.071,.074,.069,c);
          tube(a,b,.071,.056,c);oval(...b,.056,.056,.056,c);
          tube(b,d,.056,.041,c);
          oval(d[0],d[1]-.047,d[2],.032,.066,.026,skin);
        }
        if(shawl){
          const wcol=shawl.color;
          const path=[
            [-.205,.37,.196,.26],[-.19,.93,.193,.245],
            [-.16,1.40,.175,.225],[-.16,1.535,.115,.188],
            [-.16,1.565,.015,.181],[-.17,1.53,-.10,.195],
            [-.18,1.33,-.16,.235],[-.205,.46,-.178,.26]
          ];
          function fabric(u,v){
            const f=v*(path.length-1),i=Math.min(path.length-2,Math.floor(f));
            const t=f-i,at=j=>path[i][j]*(1-t)+path[i+1][j]*t;
            return [at(0)+(u-.5)*at(3),at(1)+(u-.5)*.055,
              at(2)+Math.cos(u*7*Math.PI)*.012*Math.cos(Math.PI*v)];
          }
          function sheet(a,b,col,offset){
            const verts=[],idx=[],nx=20,ny=40;
            for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
              const v=j/ny,pt=fabric(a+(b-a)*i/nx,v);
              pt[2]+=offset*Math.cos(Math.PI*v);
              verts.push(...pt);
              const k=j*(nx+1)+i;
              if(i<nx&&j<ny)idx.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1);
            }
            const g=new R.BufferGeometry();
            g.setAttribute("position",new R.Float32BufferAttribute(verts,3));
            g.setIndex(idx);g.computeVertexNormals();mesh(g,col);
          }
          sheet(0,1,wcol,0);sheet(.035,.052,trim,.0015);sheet(.94,.96,trim,.0015);
        }
        render();
      }
      let finger=null,startX=0,startRot=0;
      cv.onpointerdown=e=>{
        finger=e.pointerId;startX=e.clientX;startRot=rotation;
        cv.setPointerCapture?.(e.pointerId);
      };
      cv.onpointermove=e=>{
        if(finger===e.pointerId){rotation=startRot+(e.clientX-startX)*.016;render()}
      };
      cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=()=>{finger=null};
      turnFn=d=>{rotation+=d;render()};
      cv.onkeydown=e=>{
        if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
          e.preventDefault();turnFn(e.key==="ArrowLeft"?-.22:.22);
        }
      };
      const ro=window.ResizeObserver?new ResizeObserver(render):null;
      ro?.observe(box);window.addEventListener("resize",render);
      drawFn=rebuild;
      disposeFn=()=>{
        ro?.disconnect();window.removeEventListener("resize",render);
        cancelAnimationFrame(frame);clear();renderer.dispose();
        renderer.forceContextLoss();cv.remove();
      };
      rebuild();
    }).catch(()=>{
      if(destroyed)return;
      msg.textContent="Is phone par 3D load nahi hua. Internet / WebGL check karein. Asli product photos shop mein hain.";
      if(!msg.isConnected)box.append(msg);
    });
    return {
      dress(s){current=s;drawFn?.()},
      turn(d){turnFn?.(d)},
      destroy(){destroyed=true;disposeFn?.();msg.remove()}
    };
  }

  function gallery(title,rows,missing) {
    const f=node("figure"),frame=node("div","fuPortrait"),choices=node("div","fuChoices");
    f.append(frame,node("figcaption","",title),choices);
    function select(i){
      const im=new Image();im.alt=title+" · "+rows[i].name;
      im.onerror=()=>{frame.replaceChildren(node("span","fuEmpty","Photo load nahi hui."))};
      frame.replaceChildren(im);im.src=rows[i].url;
      [...choices.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    }
    if(rows.length){
      if(rows.length>1)rows.forEach((r,i)=>choices.append(btn(r.name,()=>select(i),"")));
      select(0);
    }else frame.append(node("span","fuEmpty",missing));
    return {f,frame};
  }

  const previews=new Map();
  function populateDetail(panelEl){
    if(!panelEl || panelEl.dataset.fuLayout || isAdmin())return;
    const pb=panelEl.querySelector(".pb"),h=pb?.querySelector('h2[data-p$=":name"]');
    const p=h && product(h.dataset.p.slice(0,-5));
    if(!p)return;
    panelEl.dataset.fuLayout="1";
    const saved=piece(p),photos=realPhotos(p);
    const left=gallery("Product photos",(Array.isArray(p.images)?p.images:[])
      .map((v,i)=>({name:String(i+1),url:publicImage(v)})).filter(r=>r.url),
      "Product photo abhi nahi lagi.");
    const right=gallery(photos.length?"Dummy par asli look":"Dummy preview",photos,
      "Is product ki dummy abhi set nahi hui.");
    const pair=node("div","fuMedia");pair.append(left.f,right.f);
    /* app8 may already have inserted its own gallery: replace it, not checkout. */
    const old=pb.querySelector(".fuPair")||pb.querySelector(".cw");
    if(old){
      const parent=old.parentElement;
      if(parent!==pb && parent.children.length===1 && parent.style.margin)parent.replaceWith(pair);
      else old.replaceWith(pair);
    }else pb.prepend(pair);
    if(saved && !photos.length){
      right.frame.replaceChildren();
      const m=mannequin(right.frame);previews.set(panelEl,m);
      m.dress({group:saved.group,suit:saved.kind==="suit"?saved:null,
        shawl:saved.kind==="shawl"?saved:null});
    }
    for(const b of pb.querySelectorAll("button")){
      if(b.textContent.trim()==="3D Atelier mein dekhein")b.remove();
    }
    const enter=btn(saved?"Dressing Studio · yeh piece pehnao →":"Dressing Studio · rail dekho →",
      ()=>openStudio(saved), "btn fuEnter");
    pair.after(enter);
  }

  const observe=new MutationObserver(records=>{
    for(const r of records)for(const n of r.addedNodes){
      if(n.nodeType===1 && n.matches(".pn"))populateDetail(n);
    }
    for(const [p,m] of previews)if(!p.isConnected){m.destroy();previews.delete(p)}
  });
  observe.observe(document.body,{childList:true});
  document.querySelectorAll(".pn").forEach(populateDetail);

  /* Capture above #shop: the old redirect on configured product cards is bypassed.
     Buttons, editable fields, categories and the real Add to bag remain untouched. */
  document.addEventListener("click",e=>{
    if(isAdmin() || !(e.target instanceof Element))return;
    const card=e.target.closest("#shop .card");
    if(card && !e.target.closest("button,a,input,select,textarea,[contenteditable=true]")){
      const h=card.querySelector('h3[data-p$=":name"]');
      const p=h && product(h.dataset.p.slice(0,-5));
      if(p && p.is_active){
        e.preventDefault();e.stopImmediatePropagation();show(p.id);
      }
      return;
    }
    const a=e.target.closest("a[href]");
    if(!a || e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const u=new URL(a.href,location.href);
    if(u.origin===location.origin && u.pathname.endsWith("/atelier.html") && !u.search){
      e.preventDefault();e.stopImmediatePropagation();openStudio(null);
    }
  },true);

  function hangerSVG(it){
    const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");
    svg.setAttribute("viewBox","0 0 100 130");svg.setAttribute("aria-hidden","true");
    function path(d,fill,stroke,width){
      const p=document.createElementNS(ns,"path");p.setAttribute("d",d);
      p.setAttribute("fill",fill);if(stroke)p.setAttribute("stroke",stroke);
      if(width)p.setAttribute("stroke-width",width);svg.append(p);
    }
    path("M50 32v-7c0-5 7-5 7-11 0-7-10-7-10 0","none","#80776c",2);
    path("M50 28 18 43q-3 3 2 5l30-10 30 10q5-2 2-5Z","#ac855e","#806
