var W=Object.defineProperty;var X=(a,e,t)=>e in a?W(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var M=(a,e,t)=>X(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const u of r)if(u.type==="childList")for(const g of u.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&o(g)}).observe(document,{childList:!0,subtree:!0});function t(r){const u={};return r.integrity&&(u.integrity=r.integrity),r.referrerPolicy&&(u.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?u.credentials="include":r.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function o(r){if(r.ep)return;r.ep=!0;const u=t(r);fetch(r.href,u)}})();const G="Learning Complex Humanoid Behaviors from Motion with Simple Command Control",Y='HumanPACES builds on perceptive parkour distillation <a href="#ref-php" class="cite-link">[1]</a>, whole-body motion tracking <a href="#ref-beyondmimic" class="cite-link">[2]</a>, <a href="#ref-sonic" class="cite-link">[3]</a>, and world-model reinforcement learning <a href="#ref-supermimic" class="cite-link">[4]</a>:',Q=[{id:"ref-php",num:1,authors:"Zhen Wu, Xiaoyu Huang, Lujie Yang, et al.",title:"Perceptive Humanoid Parkour: Chaining Dynamic Human Skills via Motion Matching",venue:"arXiv:2602.15827, 2026",arxivUrl:"https://arxiv.org/abs/2602.15827",projectUrl:"https://php-parkour.github.io/"},{id:"ref-beyondmimic",num:2,authors:"Takara E. Truong, Qiayuan Liao, Xiaoyu Huang, Guy Tevet, C. Karen Liu, and Koushil Sreenath",title:"BeyondMimic: From Motion Tracking to Versatile Humanoid Control via Guided Diffusion",venue:"arXiv:2508.08241, 2025",arxivUrl:"https://arxiv.org/abs/2508.08241"},{id:"ref-sonic",num:3,authors:"Zhengyi Luo, Ye Yuan, Tingwu Wang, et al.",title:"SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control",venue:"Science Robotics, 2026",arxivUrl:"https://arxiv.org/abs/2511.07820"},{id:"ref-supermimic",num:4,authors:"Qiayuan Liao, Yiyang Shao, Junfeng Long, Kevin Zakka, Roberto Horowitz, Pieter Abbeel, and Koushil Sreenath",title:"SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model",venue:"CoRL, 2026",arxivUrl:"https://arxiv.org/abs/2610.28480"}],P=[{id:"act-01",index:"01",shortLabel:"Obstacles & Stairs",eyebrow:"01 · Terrain Traversal",claim:"Obstacle & Stair Traversal",ariaLabel:"Chapter 1: Obstacle and stair traversal",band:!0,clips:[{id:"4033",cardTitle:"35 cm",heightCm:35,summary:"Steps over a 35 cm obstacle and continues walking.",durationS:4.037,frames:121,src:"media/4033.mp4",poster:"media/4033.jpg",role:"primary",isStudio:!0},{id:"4039",cardTitle:"40 cm",heightCm:40,summary:"Steps over a 40 cm obstacle and continues walking.",durationS:5.272,frames:158,src:"media/4039.mp4",poster:"media/4039.jpg",role:"comparison",isStudio:!0},{id:"4035",cardTitle:"55 cm",heightCm:55,summary:"Steps over a 55 cm obstacle and continues walking.",durationS:4.238,frames:127,src:"media/4035.mp4",poster:"media/4035.jpg",role:"comparison",isStudio:!0},{id:"4040",cardTitle:"73 cm",heightCm:73,summary:"Hand-supported climb up 73 cm platform and descent.",durationS:12.579,frames:377,src:"media/4040.mp4",poster:"media/4040.jpg",role:"primary",isStudio:!0},{id:"4082",cardTitle:"Stairs",summary:"Stair ascent, top platform traverse, and descent.",durationS:7.04,frames:211,src:"media/4082.mp4",poster:"media/4082.jpg",role:"comparison",isStudio:!0}]},{id:"act-02",index:"02",shortLabel:"Recovery",eyebrow:"02 · Reactive Control",claim:"Fall Recovery & Person Avoidance",ariaLabel:"Chapter 2: Fall recovery and person avoidance",band:!1,clips:[{id:"4051",cardTitle:"Recovery + walk",summary:"Recovers from a fall on the floor and resumes walking.",durationS:9.543,frames:286,src:"media/4051.mp4",poster:"media/4051.jpg",role:"primary",isStudio:!0},{id:"4060",cardTitle:"Recovery + walk + dodge",summary:"Gets up from prone and steps aside past an approaching person.",durationS:10.21,frames:306,src:"media/4060.mp4",poster:"media/4060.jpg",role:"comparison",isStudio:!0}]},{id:"act-03",index:"03",shortLabel:"Stylized",eyebrow:"03 · Dynamic & Stylized Skills",claim:"Stylized Behaviors",ariaLabel:"Chapter 3: Stylized behaviors",band:!0,clips:[{id:"4046",cardTitle:"Run + 55 cm",summary:"Runs across a 55 cm obstacle.",durationS:9.643,frames:289,src:"media/4046.mp4",poster:"media/4046.jpg",role:"primary",isStudio:!1},{id:"4069",cardTitle:"Recovery + swagger",summary:"Gets up from prone directly into swagger gait.",durationS:12.88,frames:386,src:"media/4069.mp4",poster:"media/4069.jpg",role:"primary",isStudio:!0},{id:"4073",cardTitle:"Walk + dodge",summary:"Stylized walk with contact-free sidestep around a passerby.",durationS:8.575,frames:257,src:"media/4073.mp4",poster:"media/4073.jpg",role:"comparison",isStudio:!0},{id:"4077",cardTitle:"Walk + groin hit + fall",summary:"Walks, acts out a groin hit, then drops to its knees and falls forward.",durationS:10.01,frames:300,src:"media/4077.mp4",poster:"media/4077.jpg",role:"comparison",isStudio:!0},{id:"4078",cardTitle:"Walk + dodge + groin hit + fall",summary:"Dodges a passerby, acts out a groin hit, then falls forward.",durationS:10.577,frames:317,src:"media/4078.mp4",poster:"media/4078.jpg",role:"comparison",isStudio:!0}]},{id:"act-04",index:"04",shortLabel:"Courses",eyebrow:"04 · Continuous Execution",claim:"Multi-Skill Obstacle Courses",ariaLabel:"Chapter 4: Multi-skill obstacle courses",band:!1,clips:[{id:"4105",cardTitle:"Full course",summary:"Gets up, crosses stairs and obstacles, then climbs a 73 cm obstacle.",phases:[{label:"Recovery",startS:0},{label:"Stairs",startS:6},{label:"Obstacles",startS:12.5},{label:"73 cm obstacle",startS:35}],durationS:51.084,frames:1531,src:"media/4105.mp4",poster:"media/4105.jpg",role:"route",isStudio:!1},{id:"4106",cardTitle:"Full course + dodge",summary:"Gets up, crosses stairs and obstacles, dodges a person, crosses another obstacle and climbs a 73 cm obstacle.",phases:[{label:"Recovery",startS:0},{label:"Stairs",startS:3},{label:"Obstacles",startS:9.5},{label:"Dodge",startS:16},{label:"Obstacle",startS:25},{label:"73 cm obstacle",startS:32}],durationS:47.881,frames:1435,src:"media/4106.mp4",poster:"media/4106.jpg",role:"route",isStudio:!1},{id:"4092",cardTitle:"Stairs + continuous obstacles",summary:"Ascends and descends stairs, then crosses four obstacles in succession.",phases:[{label:"Stairs",startS:0},{label:"Continuous obstacles",startS:6.5}],durationS:19.086,frames:572,src:"media/4092.mp4",poster:"media/4092.jpg",role:"route",isStudio:!1}]},{id:"act-05",index:"05",shortLabel:"Fall Recovery",eyebrow:"05 · External Disturbances",claim:"Perturbation & Fall Recovery",ariaLabel:"Chapter 5: Perturbation and fall recovery",band:!0,clips:[{id:"4101",cardTitle:"Fall off the box + recovery",summary:"Climbs onto a box, falls on landing, and gets back up.",phases:[{label:"Climb",startS:0},{label:"Fall",startS:4.5},{label:"Recovery",startS:7}],durationS:10.01,frames:300,src:"media/4101.mp4",poster:"media/4101.jpg",role:"context",isStudio:!1},{id:"4093",cardTitle:"Pushed down + recovery",phases:[{label:"Traversal",startS:0},{label:"Push + fall",startS:12.8},{label:"Recovery",startS:16.5}],summary:"Pushed backward onto the floor, recovers from supine, and continues traversal.",durationS:27.027,frames:810,src:"media/4093.mp4",poster:"media/4093.jpg",role:"primary",isStudio:!1}]}],C=P.flatMap(a=>a.clips),Z=Object.fromEntries(C.map(a=>[a.id,a])),U=[...P.map(a=>a.id),"references"];class V{constructor(e){M(this,"pool");M(this,"reducedMotionQuery");this.pool=e,this.reducedMotionQuery=window.matchMedia("(prefers-reduced-motion: reduce)")}isReducedMotion(){return this.reducedMotionQuery.matches}setBrowseObserver(){const e=U.map(i=>document.getElementById(i)).filter(i=>!!i),t=new Map;for(const i of U){const c=document.querySelector(`.act-rail-link[data-act="${i}"]`);c&&t.set(i,c)}const o=i=>{for(const[c,n]of t.entries())c===i?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current")};if(!("IntersectionObserver"in window))return;const r=new IntersectionObserver(i=>{for(const c of i)c.isIntersecting&&c.intersectionRatio>=.25&&o(c.target.id)},{threshold:[.25,.5]});for(const i of e)r.observe(i);const u=P.map(i=>document.getElementById(i.id)).filter(i=>!!i),g=new IntersectionObserver(i=>{for(const c of i){if(!c.isIntersecting)continue;c.target.querySelectorAll("video[data-clip-id]").forEach(f=>{const E=f.dataset.clipId;E&&this.pool.preloadClip(E)}),g.unobserve(c.target)}},{rootMargin:"900px 0px 900px 0px",threshold:.01});for(const i of u)g.observe(i);const s=new Set,b=new IntersectionObserver(i=>{if(!this.isReducedMotion())for(const c of i){const n=c.target,f=n.dataset.clipId;if(f){if(n.closest("[hidden]")){s.delete(f);continue}if(c.isIntersecting&&c.intersectionRatio>=.18){if(s.add(f),n.dataset.userPaused==="true")continue;if(n.paused){const E=this.pool.bumpToken(f);this.pool.playSafe(f,E).catch(()=>{})}}else(!c.isIntersecting||c.intersectionRatio<=.03)&&(s.delete(f),this.pool.pauseAndBump(f))}}},{threshold:[0,.03,.18,.5]});for(const[,i]of this.pool.all())b.observe(i);document.addEventListener("visibilitychange",()=>{if(document.hidden){this.pool.pauseAll();return}if(!this.isReducedMotion())for(const i of s){const c=this.pool.get(i);if(!c||c.dataset.userPaused==="true"||c.closest("[hidden]"))continue;const n=this.pool.bumpToken(i);this.pool.playSafe(i,n).catch(()=>{})}})}}class F extends Error{constructor(){super("Operation superseded by newer token")}}class J{constructor(){M(this,"videos",new Map);M(this,"tokens",new Map);M(this,"objectUrls",new Map);M(this,"prepareAbort",null);M(this,"isPrepared",!1)}register(e,t){t.controls=!1,t.muted=!0,t.defaultMuted=!0,t.volume=0,t.playsInline=!0,t.disablePictureInPicture=!0,t.playbackRate=1,this.videos.set(e,t),this.tokens.has(e)||this.tokens.set(e,0)}get(e){return this.videos.get(e)}all(){return Array.from(this.videos.entries())}bumpToken(e){const t=(this.tokens.get(e)??0)+1;return this.tokens.set(e,t),t}bumpAllTokens(){for(const e of this.videos.keys())this.bumpToken(e)}checkToken(e,t){if((this.tokens.get(e)??0)!==t)throw new F}pauseAndBump(e){const t=this.bumpToken(e),o=this.videos.get(e);return o&&!o.paused&&o.pause(),t}pauseAll(e=new Set){for(const[t,o]of this.videos.entries())e.has(t)||(this.bumpToken(t),o.paused||o.pause())}setControlsForBrowse(e){document.body.dataset.browseControls=e?"true":"false";for(const t of this.videos.values())t.controls=!1}setLoopAll(e){for(const t of this.videos.values())t.loop=e}ensureSrcAttached(e){const t=this.videos.get(e);if(!t)throw new Error(`Missing registered video for ${e}`);const r=this.objectUrls.get(e)??t.dataset.src??"";return r&&t.getAttribute("src")!==r&&(t.setAttribute("src",r),t.load()),t}preloadClip(e){const t=this.ensureSrcAttached(e);if(t.preload!=="auto"&&(t.preload="auto",t.networkState===HTMLMediaElement.NETWORK_EMPTY&&t.readyState===0))try{t.load()}catch{}}seekSeamless(e,t,o){const r=this.ensureSrcAttached(e);r.preload="auto";const u=Number.isFinite(r.duration)&&r.duration>0?Math.max(0,r.duration-.05):999,g=Math.max(0,Math.min(t,u));Math.abs(r.currentTime-g)>.04&&(r.currentTime=g),this.playSafe(e,o).catch(()=>{})}async waitForReady(e,t,o=2e4){const r=this.ensureSrcAttached(e);return r.preload="auto",r.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA?(this.checkToken(e,t),r):(await new Promise((u,g)=>{let s=!1;const b=()=>{s=!0,clearTimeout(n),r.removeEventListener("canplay",i),r.removeEventListener("loadeddata",i),r.removeEventListener("error",c)},i=()=>{s||(b(),u())},c=()=>{s||(b(),g(new Error(`Failed to decode trial ${e}`)))},n=setTimeout(()=>{s||(b(),g(new Error(`Timed out buffering trial ${e}`)))},o);r.addEventListener("canplay",i),r.addEventListener("loadeddata",i),r.addEventListener("error",c)}),this.checkToken(e,t),r)}async prepareFrameAtTime(e,t,o,r=2e4){const u=await this.waitForReady(e,o,r),g=Math.max(0,Math.min(t,Math.max(0,(u.duration||999)-.05)));return u.paused||u.pause(),Math.abs(u.currentTime-g)>.04&&await new Promise((s,b)=>{let i=!1;const c=()=>{i=!0,clearTimeout(E),u.removeEventListener("seeked",n),u.removeEventListener("error",f)},n=()=>{i||(c(),s())},f=()=>{i||(c(),b(new Error(`Seek failed on trial ${e}`)))},E=setTimeout(()=>{i||(c(),b(new Error(`Timed out seeking trial ${e}`)))},r);u.addEventListener("seeked",n),u.addEventListener("error",f),u.currentTime=g}),this.checkToken(e,o),u}async playSafe(e,t){const o=this.ensureSrcAttached(e);o.muted=!0,o.defaultMuted=!0,o.playsInline=!0,o.playbackRate=1,this.checkToken(e,t);try{await o.play()}catch(r){throw(this.tokens.get(e)??0)!==t?new F:r instanceof DOMException&&r.name==="AbortError"?new F:r}this.checkToken(e,t)}async prepareAllMedia(e){var g;if(this.isPrepared)return e(1,1,C.length,C.length),!0;(g=this.prepareAbort)==null||g.abort();const t=new AbortController;this.prepareAbort=t;let o=0,r=0,u=0;try{for(const s of C){if(t.signal.aborted)return!1;if(this.objectUrls.has(s.id)){o+=1;continue}const b=await fetch(s.src,{signal:t.signal});if(!b.ok)throw new Error(`HTTP ${b.status} loading ${s.id}`);const i=Number(b.headers.get("content-length")??0);r+=i;const c=await b.blob();if(t.signal.aborted)return!1;u+=c.size;const n=URL.createObjectURL(c);this.objectUrls.set(s.id,n);const f=this.videos.get(s.id);if(f){const E=f.currentTime;f.setAttribute("src",n),f.load(),E>.05&&(f.currentTime=E)}o+=1,e(u,Math.max(r,u),o,C.length)}return this.isPrepared=!0,!0}catch(s){if(t.signal.aborted)return!1;throw s}finally{this.prepareAbort===t&&(this.prepareAbort=null)}}cancelPrepare(){var e;(e=this.prepareAbort)==null||e.abort(),this.prepareAbort=null}dispose(){this.cancelPrepare();for(const e of this.objectUrls.values())URL.revokeObjectURL(e);this.objectUrls.clear()}}function ee(a){const e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=window.matchMedia("(max-width: 768px)");let o=!1;const r=Array.from(document.querySelectorAll(".rv")),u=()=>{const c=window.innerHeight||900;for(const n of r){if(n.classList.contains("in"))continue;n.getBoundingClientRect().top<=c+120&&n.classList.add("in")}};if(e.matches||!("IntersectionObserver"in window))r.forEach(c=>c.classList.add("in"));else{const c=new IntersectionObserver(n=>{for(const f of n)f.isIntersecting&&(f.target.classList.add("in"),c.unobserve(f.target))},{rootMargin:"120px 0px 120px 0px",threshold:.01});r.forEach(n=>c.observe(n)),u()}const g=Array.from(document.querySelectorAll("[data-scroll-stage]")),s=()=>{o=!1,u();for(const c of g)c.style.setProperty("--stage-alpha","1"),c.style.setProperty("--stage-scale","1")},b=()=>{o||(o=!0,requestAnimationFrame(s))};window.addEventListener("scroll",b,{passive:!0}),window.addEventListener("resize",b,{passive:!0}),e.addEventListener("change",b),t.addEventListener("change",b),s();const i=a.heroVideo;if(i){let c=!0;const n=()=>{var d;try{const m=(d=i.play)==null?void 0:d.call(i);m&&typeof m.catch=="function"&&m.catch(()=>{})}catch{}},f=()=>c&&!e.matches&&!document.hidden&&i.dataset.userPaused!=="true",E=d=>{var l;i.loop=!0,i.poster="media/hero-full.jpg";const m="media/hero-full.mp4";if(i.getAttribute("src")!==m){i.setAttribute("src",m);try{(l=i.load)==null||l.call(i)}catch{}}f()&&n()};"IntersectionObserver"in window&&new IntersectionObserver(d=>{const m=d[0];c=!!(m&&m.isIntersecting&&m.intersectionRatio>=.15),!c||e.matches?i.paused||i.pause():f()&&n()},{threshold:[0,.15]}).observe(i),document.addEventListener("visibilitychange",()=>{document.hidden?i.pause():f()&&n()}),e.matches||E()}return{refresh:b}}function te(){return`
    <section class="refs-section" id="references" aria-label="References">
      <div class="section-inner">
        <div class="refs-block rv">
          <h2 class="refs-heading">References</h2>
          <p class="refs-intro">${Y}</p>
          <ol class="refs-list">
            ${Q.map(a=>`
              <li class="ref-item" id="${a.id}">
                <span class="ref-num">[${a.num}]</span>
                <p class="ref-citation">
                  ${a.authors}, &ldquo;<span class="ref-title">${a.title}</span>,&rdquo; <em>${a.venue}</em>.
                  <span class="ref-links">
                    <a href="${a.arxivUrl}" target="_blank" rel="noopener noreferrer" class="cite-link">arXiv ↗</a>
                    ${a.projectUrl?`<a href="${a.projectUrl}" target="_blank" rel="noopener noreferrer" class="cite-link">Project ↗</a>`:""}
                  </span>
                </p>
              </li>
            `).join("")}
          </ol>
        </div>
      </div>
    </section>
  `}const N='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.2 2.8v10.4L13 8 4.2 2.8z"/></svg>',H='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10" rx="0.8"/><rect x="9.5" y="3" width="3" height="10" rx="0.8"/></svg>';function _(a,e){const t=e?"metadata":"none";return`
    <div class="video-frame" data-paused="false" data-studio="${a.isStudio?"true":"false"}">
      <video
        id="video-${a.id}"
        data-clip-id="${a.id}"
        data-src="${a.src}"
        src="${a.src}"
        poster="${a.poster}"
        preload="${t}"
        muted
        loop
        playsinline
        disablepictureinpicture
        aria-label="${a.cardTitle}: ${a.summary}"
      ></video>
      <button type="button" class="vbtn" data-video-toggle="${a.id}" aria-label="Pause ${a.cardTitle}">
        ${H}
      </button>
    </div>
  `.trim()}function $(a,e,t=!1,o=!1){return`
    <div class="trial-slot ${t?"showcase-card":""}" data-clip-id="${a.id}" data-slot="${e}">
      ${_(a,o)}
      ${z(a)}
      <div class="trial-meta">
        <strong class="trial-title">${a.cardTitle}</strong>
      </div>
    </div>
  `.trim()}function z(a){const{phases:e,id:t}=a;return e?`
    <div class="seg-rail" data-rail-clip="${t}" role="group" aria-label="${a.cardTitle} timeline">
      ${e.map((o,r)=>{var g;const u=((g=e[r+1])==null?void 0:g.startS)??a.durationS;return`
            <button
              type="button"
              class="seg-phase"
              data-start="${o.startS}"
              data-end="${u}"
              data-state="upcoming"
            >
              <span class="seg-track" aria-hidden="true"><i class="seg-fill"></i></span>
              <span class="seg-label">${o.label}</span>
            </button>
          `}).join("")}
    </div>
  `:""}function j(a,e,t=""){return`
    <div class="act-header rv">
      <div class="act-head-left">
        <span class="act-eyebrow">${a.eyebrow}</span>
        <h2 class="act-claim" id="claim-${e}">${a.claim}</h2>
      </div>
      ${t?`<div class="act-head-right">${t}</div>`:""}
    </div>
  `}function D(a){const e=Math.max(0,Math.floor(Number.isFinite(a)?a:0)),t=Math.floor(e/60),o=e%60;return`${t}:${String(o).padStart(2,"0")}`}function ae(a){const[e,t,o,r,u]=a.clips;return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${j(a,1)}

        <div class="act01-stage scroll-stage stage-dissolve" id="act01-stage" data-scroll-stage data-act01-mode="compare" style="--relay-step: 0;">
          <div class="act01-viewport">
            <div class="act01-track" id="act01-track">
              <div class="act01-pane" data-clip-id="${e.id}" data-pane="0">
                ${$(e,0,!0,!0)}
              </div>
              <div class="act01-pane" data-clip-id="${t.id}" data-pane="1">
                ${$(t,1,!0,!0)}
              </div>
              <div class="act01-pane" data-clip-id="${o.id}" data-pane="2">
                ${$(o,2,!0,!0)}
              </div>
            </div>
          </div>
        </div>

        <div class="dual-stage act01-bottom-row scroll-stage" id="act01-bottom-stage" data-scroll-stage data-dual-mode="dual">
          ${$(r,0,!0,!0)}
          ${$(u,1,!0,!0)}
        </div>
      </div>
    </section>
  `}function re(a,e){const[t,o]=a.clips;return`
    <section class="act-section" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${j(a,e)}

        <div class="dual-stage scroll-stage" id="${a.id}-stage" data-scroll-stage data-dual-mode="dual">
          ${$(t,0,!1,!1)}
          ${$(o,1,!1,!1)}
        </div>
      </div>
    </section>
  `}function se(a){return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${j(a,3)}

        <div class="act03-stage scroll-stage" id="act03-stage" data-scroll-stage>
          ${a.clips.map((e,t)=>$(e,t,!0)).join(`
`)}
        </div>
      </div>
    </section>
  `}function ie(a){const e=`
    <div class="seg-capsule" role="tablist" aria-label="Continuous execution routes">
      ${a.clips.map((t,o)=>`
        <button
          type="button"
          class="seg-btn"
          role="tab"
          data-route-select="${t.id}"
          aria-selected="${o===0?"true":"false"}"
        >
          ${t.cardTitle}
        </button>
      `).join("")}
    </div>
  `;return`
    <section class="act-section" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${j(a,4,e)}

        <div class="single-stage-wrap scroll-stage stage-dissolve" id="act04-stage" data-scroll-stage>
          ${a.clips.map((t,o)=>{const r=o!==0;return`
                <div class="route-panel" data-route-panel="${t.id}" ${r?"hidden":""}>
                  ${_(t,o===0)}
                  ${z(t)}
                </div>
              `}).join("")}
        </div>
      </div>
    </section>
  `}function oe(a){const e=a.clips.find(o=>o.id==="4093"),t=a.clips.find(o=>o.id==="4101");return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${j(a,5)}

        <div class="dual-stage scroll-stage" id="act05-stage" data-scroll-stage data-dual-mode="dual">
          ${$(e,0,!0)}
          ${$(t,1,!0)}
        </div>
      </div>
    </section>
  `}function ne(a){a.innerHTML=`
    <section class="hero-section" id="top" aria-label="HumanPACES Introduction">
      <div class="section-inner">
        <div class="hero-copy-wrap">
          <h1 class="hero-title rv in">HumanPACES</h1>
          <p class="hero-paper-sub rv in">${G}</p>
          <p class="hero-expansion rv in">
            a <span class="acr">P</span>erceptive and <span class="acr">A</span>daptive
            <span class="acr">C</span>ommand <span class="acr">E</span>xecution <span class="acr">S</span>ystem
          </p>
        </div>

        <div class="hero-stage">
          <div class="hero-reel-wrap" id="hero-reel-wrap">
            <video
              id="hero-ambient"
              poster="media/hero-full.jpg"
              muted
              loop
              playsinline
              preload="auto"
              fetchpriority="high"
              disablepictureinpicture
              aria-label="HumanPACES overview video"
            ></video>
          </div>

          <div class="hero-player-bar" id="hero-player-bar" aria-label="Overview video controls">
            <button type="button" class="hero-vid-btn is-icon" id="hero-vid-toggle" aria-label="Pause overview video">
              ${H}
            </button>
            <div
              class="hero-timeline"
              id="hero-timeline"
              role="slider"
              aria-label="Seek overview video"
              aria-valuemin="0"
              aria-valuemax="244"
              aria-valuenow="0"
              tabindex="0"
            >
              <div class="hero-timeline-fill" id="hero-timeline-fill"></div>
            </div>
            <span class="hero-vid-time" id="hero-vid-time">0:00 / 4:04</span>
            <button type="button" class="hero-vid-btn" id="hero-vid-mute" aria-pressed="false">
              Unmute
            </button>
            <button type="button" class="hero-vid-btn" id="hero-vid-fs" aria-label="Fullscreen overview video">
              ⛶
            </button>
          </div>
        </div>
      </div>
    </section>

    ${ae(P[0])}
    ${re(P[1],2)}
    ${se(P[2])}
    ${ie(P[3])}
    ${oe(P[4])}
    ${te()}

    <footer class="site-footer" id="footer" aria-label="Footer">
      <div class="section-inner">
        <div class="site-footer-inner">
          <span class="footer-colophon"><span class="brand-dot" aria-hidden="true"></span>HumanPACES — Perceptive and Adaptive Command Execution System</span>
          <a href="#top" class="footer-top-link" id="ending-top-btn">Back to top ↑</a>
        </div>
      </div>
    </footer>
  `;const e=new J;a.querySelectorAll("video[data-clip-id]").forEach(d=>{const m=d.dataset.clipId;m&&e.register(m,d)});const t=document.getElementById("chapters-btn"),o=document.getElementById("chapters-menu"),r=d=>{!t||!o||(t.setAttribute("aria-expanded",d?"true":"false"),o.hidden=!d)};t==null||t.addEventListener("click",d=>{d.stopPropagation(),r((o==null?void 0:o.hidden)??!1)}),document.addEventListener("click",d=>{o&&!o.hidden&&!o.contains(d.target)&&r(!1)});const u=new V(e),g=(d,m=!1)=>{document.querySelectorAll("[data-route-select]").forEach(y=>{y.setAttribute("aria-selected",y.dataset.routeSelect===d?"true":"false")}),document.querySelectorAll("[data-route-panel]").forEach(y=>{const S=y.dataset.routePanel,h=S===d;y.hidden=!h,h||e.pauseAndBump(S)});const l=e.get(d);if(l&&(delete l.dataset.userPaused,l.readyState>=1&&(l.currentTime=0)),m&&!u.isReducedMotion()){const y=e.bumpToken(d);e.seekSeamless(d,0,y)}},s=document.getElementById("hero-ambient"),b=document.getElementById("hero-vid-toggle"),i=document.getElementById("hero-vid-mute"),c=document.getElementById("hero-vid-fs"),n=document.getElementById("hero-timeline"),f=document.getElementById("hero-timeline-fill"),E=document.getElementById("hero-vid-time");if(s){let d=!1,m=0,l=0;const y=()=>Number.isFinite(s.duration)&&s.duration>0?s.duration:243.9,S=(p,v)=>{const w=Math.max(0,Math.min(1,p/v));f&&(f.style.transform=`scaleX(${w.toFixed(4)})`),n&&(n.setAttribute("aria-valuenow",String(Math.round(p))),n.setAttribute("aria-valuemax",String(Math.round(v)))),E&&(E.textContent=`${D(p)} / ${D(v)}`)},h=()=>{if(!d){const p=y(),v=Math.min(p,s.currentTime||0);S(v,p)}if(b&&(b.innerHTML=s.paused?N:H,b.setAttribute("aria-label",s.paused?"Play overview video":"Pause overview video")),i){const p=!s.muted;i.textContent=p?"Sound On":"Unmute",i.setAttribute("aria-pressed",p?"true":"false")}},A=()=>{l&&(cancelAnimationFrame(l),l=0)},R=()=>{if(l=0,!d){const p=y();S(Math.min(p,s.currentTime||0),p)}!s.paused&&!s.ended&&!document.hidden&&(l=requestAnimationFrame(R))},O=()=>{!l&&typeof requestAnimationFrame=="function"&&(l=requestAnimationFrame(R))},L=()=>{var p;if(s.paused){delete s.dataset.userPaused;try{const v=(p=s.play)==null?void 0:p.call(s);v&&typeof v.catch=="function"&&v.catch(()=>{})}catch{}}else s.dataset.userPaused="true",s.pause();h()},k=(p,v)=>{if(!n)return;const w=n.getBoundingClientRect();if(w.width<=0)return;const x=Math.max(0,Math.min(1,(p-w.left)/w.width)),B=y(),I=x*B;S(I,B);const q=performance.now();(v||q-m>=60)&&(s.currentTime=I,m=q)};b==null||b.addEventListener("click",p=>{p.stopPropagation(),L()}),s.addEventListener("click",()=>{L()}),i==null||i.addEventListener("click",p=>{var v;if(p.stopPropagation(),s.muted=!s.muted,!s.muted&&s.paused&&s.dataset.userPaused!=="true")try{const w=(v=s.play)==null?void 0:v.call(s);w&&typeof w.catch=="function"&&w.catch(()=>{})}catch{}h()}),c==null||c.addEventListener("click",p=>{var v,w,x;p.stopPropagation(),document.fullscreenElement?(v=document.exitFullscreen)==null||v.call(document).catch(()=>{}):(x=(w=s.requestFullscreen)==null?void 0:w.call(s))==null||x.catch(()=>{})}),n==null||n.addEventListener("pointerdown",p=>{var v;p.preventDefault(),d=!0,(v=n.setPointerCapture)==null||v.call(n,p.pointerId),k(p.clientX,!0)}),n==null||n.addEventListener("pointermove",p=>{d&&k(p.clientX,!1)});const T=p=>{var v;if(d){k(p.clientX,!0),d=!1;try{(v=n==null?void 0:n.releasePointerCapture)==null||v.call(n,p.pointerId)}catch{}h()}};n==null||n.addEventListener("pointerup",T),n==null||n.addEventListener("pointercancel",T),n==null||n.addEventListener("keydown",p=>{if(p.key!=="ArrowLeft"&&p.key!=="ArrowRight")return;p.preventDefault();const v=y(),w=p.key==="ArrowRight"?5:-5;s.currentTime=Math.max(0,Math.min(v,(s.currentTime||0)+w)),h()}),s.addEventListener("timeupdate",h),s.addEventListener("seeked",h),s.addEventListener("loadedmetadata",h),s.addEventListener("play",()=>{h(),O()}),s.addEventListener("pause",()=>{A(),h()}),s.addEventListener("ended",()=>{A(),h()}),s.addEventListener("volumechange",h),h()}return ee({heroVideo:s}),window.addEventListener("keydown",d=>{d.key==="Escape"&&r(!1)}),a.querySelectorAll(".seg-rail").forEach(d=>{const m=d.dataset.railClip,l=e.get(m),y=Array.from(d.querySelectorAll(".seg-phase"));let S=0;const h=()=>{if(!l)return;const L=l.currentTime;for(const k of y){const T=Number(k.dataset.start??0),p=Number(k.dataset.end??1),v=k.querySelector(".seg-fill"),w=Math.max(.1,p-T),x=Math.max(0,Math.min(1,(L-T)/w));v&&(v.style.transform=`scaleX(${x.toFixed(3)})`),L>=p?k.dataset.state="done":L>=T?k.dataset.state="active":k.dataset.state="upcoming"}},A=()=>{S&&(cancelAnimationFrame(S),S=0)},R=()=>{S=0,h(),l&&!l.paused&&!l.ended&&!document.hidden&&(S=requestAnimationFrame(R))},O=()=>{!S&&typeof requestAnimationFrame=="function"&&(S=requestAnimationFrame(R))};l==null||l.addEventListener("timeupdate",h),l==null||l.addEventListener("seeked",h),l==null||l.addEventListener("play",O),l==null||l.addEventListener("pause",()=>{A(),h()}),l==null||l.addEventListener("ended",()=>{A(),h()});for(const L of y)L.addEventListener("click",()=>{const k=Number(L.dataset.start),T=e.bumpToken(m);l&&delete l.dataset.userPaused,e.seekSeamless(m,k,T),h()});h()}),a.querySelectorAll("video[data-clip-id]").forEach(d=>{const m=d.dataset.clipId,l=d.closest(".video-frame"),y=l==null?void 0:l.querySelector(`[data-video-toggle="${m}"]`),S=Z[m].cardTitle,h=()=>{l&&(l.dataset.paused=d.paused?"true":"false"),y&&(y.innerHTML=d.paused?N:H,y.setAttribute("aria-label",`${d.paused?"Play":"Pause"} ${S}`))},A=()=>{d.paused?(delete d.dataset.userPaused,e.bumpToken(m),e.ensureSrcAttached(m),d.preload="auto",d.ended&&(d.currentTime=0),d.play().catch(()=>{})):(d.dataset.userPaused="true",e.pauseAndBump(m))};y==null||y.addEventListener("click",R=>{R.stopPropagation(),A()}),d.addEventListener("click",()=>{A()}),d.addEventListener("play",h),d.addEventListener("pause",h),d.addEventListener("ended",h),h()}),document.querySelectorAll('a[href^="#"]').forEach(d=>{d.addEventListener("click",m=>{m.defaultPrevented||m.metaKey||m.ctrlKey||m.shiftKey||m.button!==0||r(!1)})}),document.querySelectorAll("[data-route-select]").forEach(d=>{d.addEventListener("click",()=>{const m=d.dataset.routeSelect;g(m,!0)})}),u.setBrowseObserver(),{pool:e,director:u}}const K=document.getElementById("app-main");if(!K)throw new Error("Missing #app-main mount element");ne(K);
