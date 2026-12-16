var X=Object.defineProperty;var Y=(a,e,t)=>e in a?X(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var M=(a,e,t)=>Y(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const u of r)if(u.type==="childList")for(const g of u.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&n(g)}).observe(document,{childList:!0,subtree:!0});function t(r){const u={};return r.integrity&&(u.integrity=r.integrity),r.referrerPolicy&&(u.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?u.credentials="include":r.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function n(r){if(r.ep)return;r.ep=!0;const u=t(r);fetch(r.href,u)}})();const W="Learning Complex Humanoid Behaviors from Motion with Simple Command Control",Q='HumanPACES builds on perceptive parkour distillation <a href="#ref-php" class="cite-link">[1]</a>, whole-body motion tracking <a href="#ref-beyondmimic" class="cite-link">[2]</a>, <a href="#ref-sonic" class="cite-link">[3]</a>, and world-model reinforcement learning <a href="#ref-supermimic" class="cite-link">[4]</a>:',G=[{id:"ref-php",num:1,authors:"Zhen Wu, Xiaoyu Huang, Lujie Yang, et al.",title:"Perceptive Humanoid Parkour: Chaining Dynamic Human Skills via Motion Matching",venue:"arXiv:2602.15827, 2026",arxivUrl:"https://arxiv.org/abs/2602.15827",projectUrl:"https://php-parkour.github.io/"},{id:"ref-beyondmimic",num:2,authors:"Takara E. Truong, Qiayuan Liao, Xiaoyu Huang, Guy Tevet, C. Karen Liu, and Koushil Sreenath",title:"BeyondMimic: From Motion Tracking to Versatile Humanoid Control via Guided Diffusion",venue:"arXiv:2508.08241, 2025",arxivUrl:"https://arxiv.org/abs/2508.08241"},{id:"ref-sonic",num:3,authors:"Zhengyi Luo, Ye Yuan, Tingwu Wang, et al.",title:"SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control",venue:"Science Robotics, 2026",arxivUrl:"https://arxiv.org/abs/2511.07820"},{id:"ref-supermimic",num:4,authors:"Qiayuan Liao, Yiyang Shao, Junfeng Long, Kevin Zakka, Roberto Horowitz, Pieter Abbeel, and Koushil Sreenath",title:"SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model",venue:"CoRL, 2026",arxivUrl:"https://arxiv.org/abs/2610.28480"}],P=[{id:"act-01",index:"01",shortLabel:"Obstacles & Stairs",eyebrow:"01 · Terrain Traversal",claim:"Obstacle and Stair Traversal",ariaLabel:"Chapter 1: Obstacle and stair traversal",band:!0,clips:[{id:"4033",cardTitle:"35 cm",heightCm:35,summary:"Steps over a 35 cm-high obstacle.",durationS:4.037,frames:121,src:"media/4033.mp4",poster:"media/4033.jpg",role:"primary",isStudio:!0},{id:"4039",cardTitle:"40 cm",heightCm:40,summary:"Steps over a 40 cm-high obstacle.",durationS:5.272,frames:158,src:"media/4039.mp4",poster:"media/4039.jpg",role:"comparison",isStudio:!0},{id:"4035",cardTitle:"55 cm",heightCm:55,summary:"Steps over a 55 cm-high obstacle.",durationS:4.238,frames:127,src:"media/4035.mp4",poster:"media/4035.jpg",role:"comparison",isStudio:!0},{id:"4040",cardTitle:"73 cm",heightCm:73,summary:"Uses its hands and feet to climb onto the top of a 73 cm-high obstacle and then jumps down.",durationS:12.579,frames:377,src:"media/4040.mp4",poster:"media/4040.jpg",role:"primary",isStudio:!0},{id:"4082",cardTitle:"Stair Ascent and Descent",summary:"Ascends and descends stairs.",durationS:7.04,frames:211,src:"media/4082.mp4",poster:"media/4082.jpg",role:"comparison",isStudio:!0}]},{id:"act-02",index:"02",shortLabel:"Fall Recovery and Person Avoidance",eyebrow:"02 · Reactive Control",claim:"Fall Recovery and Person Avoidance",ariaLabel:"Chapter 2: Fall recovery and person avoidance",band:!1,clips:[{id:"4051",cardTitle:"Fall Recovery",summary:"Uses its arms to push itself up from the ground, returns to a standing posture, and resumes walking.",durationS:9.543,frames:286,src:"media/4051.mp4",poster:"media/4051.jpg",role:"primary",isStudio:!0},{id:"4060",cardTitle:"Fall Recovery and Person Avoidance",summary:"Recovers from a fall, then moves aside to avoid a person and continues walking.",durationS:10.21,frames:306,src:"media/4060.mp4",poster:"media/4060.jpg",role:"comparison",isStudio:!0}]},{id:"act-03",index:"03",shortLabel:"Stylized Behaviors",eyebrow:"03 · Dynamic & Stylized Skills",claim:"Stylized Behaviors",ariaLabel:"Chapter 3: Stylized behaviors",band:!0,clips:[{id:"4046",cardTitle:"Running Obstacle Crossing",summary:"Running obstacle crossing.",durationS:9.643,frames:289,src:"media/4046.mp4",poster:"media/4046.jpg",role:"primary",isStudio:!1},{id:"4069",cardTitle:"Swaggering",summary:"Swaggering.",durationS:12.88,frames:386,src:"media/4069.mp4",poster:"media/4069.jpg",role:"primary",isStudio:!0},{id:"4073",cardTitle:"Person Avoidance",summary:"When a person enters its path, the robot moves aside to avoid the person and then continues walking.",durationS:8.575,frames:257,src:"media/4073.mp4",poster:"media/4073.jpg",role:"comparison",isStudio:!0},{id:"4077",cardTitle:"Stylized Behavior",summary:"Stylized behavior.",durationS:10.01,frames:300,src:"media/4077.mp4",poster:"media/4077.jpg",role:"comparison",isStudio:!0},{id:"4078",cardTitle:"Person Avoidance and Stylized Behavior",summary:"Moves aside to avoid a person, then falls forward.",durationS:10.577,frames:317,src:"media/4078.mp4",poster:"media/4078.jpg",role:"comparison",isStudio:!0}]},{id:"act-04",index:"04",shortLabel:"Multiple Skills",eyebrow:"04 · Continuous Execution",claim:"Multiple Skills",ariaLabel:"Chapter 4: Multiple skills",band:!1,clips:[{id:"4105",cardTitle:"Multiple Skills",summary:"Begins with recovery, continues through stair ascent and descent and obstacle traversal, and ends with climbing and landing.",phases:[{label:"Fall Recovery",startS:0},{label:"Stair Traversal",startS:6},{label:"Obstacle Traversal",startS:12.5},{label:"Climbing and Landing",startS:35}],durationS:51.084,frames:1531,src:"media/4105.mp4",poster:"media/4105.jpg",role:"route",isStudio:!1},{id:"4106",cardTitle:"Multiple Skills and Person Avoidance",summary:"Begins with recovery, continues through stair ascent and descent, obstacle traversal, and person avoidance, and ends with climbing and landing.",phases:[{label:"Fall Recovery",startS:0},{label:"Stair Traversal",startS:3},{label:"Obstacle Traversal",startS:9.5},{label:"Person Avoidance",startS:16},{label:"Obstacle Traversal",startS:25},{label:"Climbing and Landing",startS:32}],durationS:47.881,frames:1435,src:"media/4106.mp4",poster:"media/4106.jpg",role:"route",isStudio:!1},{id:"4092",cardTitle:"Obstacle and Stair Traversal",summary:"Ascends and descends stairs, then crosses four obstacles in succession.",phases:[{label:"Stair Traversal",startS:0},{label:"Obstacle Traversal",startS:6.5}],durationS:19.086,frames:572,src:"media/4092.mp4",poster:"media/4092.jpg",role:"route",isStudio:!1}]},{id:"act-05",index:"05",shortLabel:"External Pushes",eyebrow:"05 · External Disturbances",claim:"External Pushes",ariaLabel:"Chapter 5: External pushes",band:!0,clips:[{id:"4101",cardTitle:"Climbing and Landing",summary:"Climbing and landing, then recovers from a fall.",phases:[{label:"Climbing and Landing",startS:0},{label:"Fall Recovery",startS:7}],durationS:10.01,frames:300,src:"media/4101.mp4",poster:"media/4101.jpg",role:"context",isStudio:!1},{id:"4093",cardTitle:"External Push",phases:[{label:"Obstacle and Stair Traversal",startS:0},{label:"External Push",startS:12.8},{label:"Fall Recovery",startS:16.5}],summary:"An external push, then fall recovery.",durationS:27.027,frames:810,src:"media/4093.mp4",poster:"media/4093.jpg",role:"primary",isStudio:!1}]}],R=P.flatMap(a=>a.clips),Z=Object.fromEntries(R.map(a=>[a.id,a])),q=[...P.map(a=>a.id),"references"];class V{constructor(e){M(this,"pool");M(this,"reducedMotionQuery");this.pool=e,this.reducedMotionQuery=window.matchMedia("(prefers-reduced-motion: reduce)")}isReducedMotion(){return this.reducedMotionQuery.matches}setBrowseObserver(){const e=q.map(i=>document.getElementById(i)).filter(i=>!!i),t=new Map;for(const i of q){const c=document.querySelector(`.act-rail-link[data-act="${i}"]`);c&&t.set(i,c)}const n=i=>{for(const[c,o]of t.entries())c===i?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current")};if(!("IntersectionObserver"in window))return;const r=new IntersectionObserver(i=>{for(const c of i)c.isIntersecting&&c.intersectionRatio>=.25&&n(c.target.id)},{threshold:[.25,.5]});for(const i of e)r.observe(i);const u=P.map(i=>document.getElementById(i.id)).filter(i=>!!i),g=new IntersectionObserver(i=>{for(const c of i){if(!c.isIntersecting)continue;c.target.querySelectorAll("video[data-clip-id]").forEach(f=>{const E=f.dataset.clipId;E&&this.pool.preloadClip(E)}),g.unobserve(c.target)}},{rootMargin:"900px 0px 900px 0px",threshold:.01});for(const i of u)g.observe(i);const s=new Set,b=new IntersectionObserver(i=>{if(!this.isReducedMotion())for(const c of i){const o=c.target,f=o.dataset.clipId;if(f){if(o.closest("[hidden]")){s.delete(f);continue}if(c.isIntersecting&&c.intersectionRatio>=.18){if(s.add(f),o.dataset.userPaused==="true")continue;if(o.paused){const E=this.pool.bumpToken(f);this.pool.playSafe(f,E).catch(()=>{})}}else(!c.isIntersecting||c.intersectionRatio<=.03)&&(s.delete(f),this.pool.pauseAndBump(f))}}},{threshold:[0,.03,.18,.5]});for(const[,i]of this.pool.all())b.observe(i);document.addEventListener("visibilitychange",()=>{if(document.hidden){this.pool.pauseAll();return}if(!this.isReducedMotion())for(const i of s){const c=this.pool.get(i);if(!c||c.dataset.userPaused==="true"||c.closest("[hidden]"))continue;const o=this.pool.bumpToken(i);this.pool.playSafe(i,o).catch(()=>{})}})}}class H extends Error{constructor(){super("Operation superseded by newer token")}}class J{constructor(){M(this,"videos",new Map);M(this,"tokens",new Map);M(this,"objectUrls",new Map);M(this,"prepareAbort",null);M(this,"isPrepared",!1)}register(e,t){t.controls=!1,t.muted=!0,t.defaultMuted=!0,t.volume=0,t.playsInline=!0,t.disablePictureInPicture=!0,t.playbackRate=1,this.videos.set(e,t),this.tokens.has(e)||this.tokens.set(e,0)}get(e){return this.videos.get(e)}all(){return Array.from(this.videos.entries())}bumpToken(e){const t=(this.tokens.get(e)??0)+1;return this.tokens.set(e,t),t}bumpAllTokens(){for(const e of this.videos.keys())this.bumpToken(e)}checkToken(e,t){if((this.tokens.get(e)??0)!==t)throw new H}pauseAndBump(e){const t=this.bumpToken(e),n=this.videos.get(e);return n&&!n.paused&&n.pause(),t}pauseAll(e=new Set){for(const[t,n]of this.videos.entries())e.has(t)||(this.bumpToken(t),n.paused||n.pause())}setControlsForBrowse(e){document.body.dataset.browseControls=e?"true":"false";for(const t of this.videos.values())t.controls=!1}setLoopAll(e){for(const t of this.videos.values())t.loop=e}ensureSrcAttached(e){const t=this.videos.get(e);if(!t)throw new Error(`Missing registered video for ${e}`);const r=this.objectUrls.get(e)??t.dataset.src??"";return r&&t.getAttribute("src")!==r&&(t.setAttribute("src",r),t.load()),t}preloadClip(e){const t=this.ensureSrcAttached(e);if(t.preload!=="auto"&&(t.preload="auto",t.networkState===HTMLMediaElement.NETWORK_EMPTY&&t.readyState===0))try{t.load()}catch{}}seekSeamless(e,t,n){const r=this.ensureSrcAttached(e);r.preload="auto";const u=Number.isFinite(r.duration)&&r.duration>0?Math.max(0,r.duration-.05):999,g=Math.max(0,Math.min(t,u));Math.abs(r.currentTime-g)>.04&&(r.currentTime=g),this.playSafe(e,n).catch(()=>{})}async waitForReady(e,t,n=2e4){const r=this.ensureSrcAttached(e);return r.preload="auto",r.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA?(this.checkToken(e,t),r):(await new Promise((u,g)=>{let s=!1;const b=()=>{s=!0,clearTimeout(o),r.removeEventListener("canplay",i),r.removeEventListener("loadeddata",i),r.removeEventListener("error",c)},i=()=>{s||(b(),u())},c=()=>{s||(b(),g(new Error(`Failed to decode trial ${e}`)))},o=setTimeout(()=>{s||(b(),g(new Error(`Timed out buffering trial ${e}`)))},n);r.addEventListener("canplay",i),r.addEventListener("loadeddata",i),r.addEventListener("error",c)}),this.checkToken(e,t),r)}async prepareFrameAtTime(e,t,n,r=2e4){const u=await this.waitForReady(e,n,r),g=Math.max(0,Math.min(t,Math.max(0,(u.duration||999)-.05)));return u.paused||u.pause(),Math.abs(u.currentTime-g)>.04&&await new Promise((s,b)=>{let i=!1;const c=()=>{i=!0,clearTimeout(E),u.removeEventListener("seeked",o),u.removeEventListener("error",f)},o=()=>{i||(c(),s())},f=()=>{i||(c(),b(new Error(`Seek failed on trial ${e}`)))},E=setTimeout(()=>{i||(c(),b(new Error(`Timed out seeking trial ${e}`)))},r);u.addEventListener("seeked",o),u.addEventListener("error",f),u.currentTime=g}),this.checkToken(e,n),u}async playSafe(e,t){const n=this.ensureSrcAttached(e);n.muted=!0,n.defaultMuted=!0,n.playsInline=!0,n.playbackRate=1,this.checkToken(e,t);try{await n.play()}catch(r){throw(this.tokens.get(e)??0)!==t?new H:r instanceof DOMException&&r.name==="AbortError"?new H:r}this.checkToken(e,t)}async prepareAllMedia(e){var g;if(this.isPrepared)return e(1,1,R.length,R.length),!0;(g=this.prepareAbort)==null||g.abort();const t=new AbortController;this.prepareAbort=t;let n=0,r=0,u=0;try{for(const s of R){if(t.signal.aborted)return!1;if(this.objectUrls.has(s.id)){n+=1;continue}const b=await fetch(s.src,{signal:t.signal});if(!b.ok)throw new Error(`HTTP ${b.status} loading ${s.id}`);const i=Number(b.headers.get("content-length")??0);r+=i;const c=await b.blob();if(t.signal.aborted)return!1;u+=c.size;const o=URL.createObjectURL(c);this.objectUrls.set(s.id,o);const f=this.videos.get(s.id);if(f){const E=f.currentTime;f.setAttribute("src",o),f.load(),E>.05&&(f.currentTime=E)}n+=1,e(u,Math.max(r,u),n,R.length)}return this.isPrepared=!0,!0}catch(s){if(t.signal.aborted)return!1;throw s}finally{this.prepareAbort===t&&(this.prepareAbort=null)}}cancelPrepare(){var e;(e=this.prepareAbort)==null||e.abort(),this.prepareAbort=null}dispose(){this.cancelPrepare();for(const e of this.objectUrls.values())URL.revokeObjectURL(e);this.objectUrls.clear()}}function ee(a){const e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=window.matchMedia("(max-width: 768px)");let n=!1;const r=Array.from(document.querySelectorAll(".rv")),u=()=>{const c=window.innerHeight||900;for(const o of r){if(o.classList.contains("in"))continue;o.getBoundingClientRect().top<=c+120&&o.classList.add("in")}};if(e.matches||!("IntersectionObserver"in window))r.forEach(c=>c.classList.add("in"));else{const c=new IntersectionObserver(o=>{for(const f of o)f.isIntersecting&&(f.target.classList.add("in"),c.unobserve(f.target))},{rootMargin:"120px 0px 120px 0px",threshold:.01});r.forEach(o=>c.observe(o)),u()}const g=Array.from(document.querySelectorAll("[data-scroll-stage]")),s=()=>{n=!1,u();for(const c of g)c.style.setProperty("--stage-alpha","1"),c.style.setProperty("--stage-scale","1")},b=()=>{n||(n=!0,requestAnimationFrame(s))};window.addEventListener("scroll",b,{passive:!0}),window.addEventListener("resize",b,{passive:!0}),e.addEventListener("change",b),t.addEventListener("change",b),s();const i=a.heroVideo;if(i){let c=!0;const o=()=>{var d;try{const m=(d=i.play)==null?void 0:d.call(i);m&&typeof m.catch=="function"&&m.catch(()=>{})}catch{}},f=()=>c&&!e.matches&&!document.hidden&&i.dataset.userPaused!=="true",E=d=>{var l;i.loop=!0,i.poster="media/hero-full.jpg";const m="media/hero-full.mp4";if(i.getAttribute("src")!==m){i.setAttribute("src",m);try{(l=i.load)==null||l.call(i)}catch{}}f()&&o()};"IntersectionObserver"in window&&new IntersectionObserver(d=>{const m=d[0];c=!!(m&&m.isIntersecting&&m.intersectionRatio>=.15),!c||e.matches?i.paused||i.pause():f()&&o()},{threshold:[0,.15]}).observe(i),document.addEventListener("visibilitychange",()=>{document.hidden?i.pause():f()&&o()}),e.matches||E()}return{refresh:b}}function te(){return`
    <section class="refs-section" id="references" aria-label="References">
      <div class="section-inner">
        <div class="refs-block rv">
          <h2 class="refs-heading">References</h2>
          <p class="refs-intro">${Q}</p>
          <ol class="refs-list">
            ${G.map(a=>`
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
  `}const N='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.2 2.8v10.4L13 8 4.2 2.8z"/></svg>',O='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10" rx="0.8"/><rect x="9.5" y="3" width="3" height="10" rx="0.8"/></svg>';function D(a,e){const t=e?"metadata":"none";return`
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
        ${O}
      </button>
    </div>
  `.trim()}function A(a,e,t=!1,n=!1){return`
    <div class="trial-slot ${t?"showcase-card":""}" data-clip-id="${a.id}" data-slot="${e}">
      ${D(a,n)}
      ${z(a)}
      <div class="trial-meta">
        <strong class="trial-title">${a.cardTitle}</strong>
      </div>
    </div>
  `.trim()}function z(a){const{phases:e,id:t}=a;return e?`
    <div class="seg-rail" data-rail-clip="${t}" role="group" aria-label="${a.cardTitle} timeline">
      ${e.map((n,r)=>{var g;const u=((g=e[r+1])==null?void 0:g.startS)??a.durationS;return`
            <button
              type="button"
              class="seg-phase"
              data-start="${n.startS}"
              data-end="${u}"
              data-state="upcoming"
            >
              <span class="seg-track" aria-hidden="true"><i class="seg-fill"></i></span>
              <span class="seg-label">${n.label}</span>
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
  `}function _(a){const e=Math.max(0,Math.floor(Number.isFinite(a)?a:0)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}function ae(a){const[e,t,n,r,u]=a.clips;return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${j(a,1)}

        <div class="act01-stage scroll-stage stage-dissolve" id="act01-stage" data-scroll-stage data-act01-mode="compare" style="--relay-step: 0;">
          <div class="act01-viewport">
            <div class="act01-track" id="act01-track">
              <div class="act01-pane" data-clip-id="${e.id}" data-pane="0">
                ${A(e,0,!0,!0)}
              </div>
              <div class="act01-pane" data-clip-id="${t.id}" data-pane="1">
                ${A(t,1,!0,!0)}
              </div>
              <div class="act01-pane" data-clip-id="${n.id}" data-pane="2">
                ${A(n,2,!0,!0)}
              </div>
            </div>
          </div>
        </div>

        <div class="dual-stage act01-bottom-row scroll-stage" id="act01-bottom-stage" data-scroll-stage data-dual-mode="dual">
          ${A(r,0,!0,!0)}
          ${A(u,1,!0,!0)}
        </div>
      </div>
    </section>
  `}function re(a,e){const[t,n]=a.clips;return`
    <section class="act-section" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${j(a,e)}

        <div class="dual-stage scroll-stage" id="${a.id}-stage" data-scroll-stage data-dual-mode="dual">
          ${A(t,0,!1,!1)}
          ${A(n,1,!1,!1)}
        </div>
      </div>
    </section>
  `}function se(a){return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${j(a,3)}

        <div class="act03-stage scroll-stage" id="act03-stage" data-scroll-stage>
          ${a.clips.map((e,t)=>A(e,t,!0)).join(`
`)}
        </div>
      </div>
    </section>
  `}function ie(a){const e=`
    <div class="seg-capsule" role="tablist" aria-label="Continuous execution routes">
      ${a.clips.map((t,n)=>`
        <button
          type="button"
          class="seg-btn"
          role="tab"
          data-route-select="${t.id}"
          aria-selected="${n===0?"true":"false"}"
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
          ${a.clips.map((t,n)=>{const r=n!==0;return`
                <div class="route-panel" data-route-panel="${t.id}" ${r?"hidden":""}>
                  ${D(t,n===0)}
                  ${z(t)}
                </div>
              `}).join("")}
        </div>
      </div>
    </section>
  `}function ne(a){const e=a.clips.find(n=>n.id==="4093"),t=a.clips.find(n=>n.id==="4101");return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${j(a,5)}

        <div class="dual-stage scroll-stage" id="act05-stage" data-scroll-stage data-dual-mode="dual">
          ${A(e,0,!0)}
          ${A(t,1,!0)}
        </div>
      </div>
    </section>
  `}function oe(a){a.innerHTML=`
    <section class="hero-section" id="top" aria-label="HumanPACES Introduction">
      <div class="section-inner">
        <div class="hero-copy-wrap">
          <h1 class="hero-title rv in">HumanPACES</h1>
          <p class="hero-paper-sub rv in">${W}</p>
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
              ${O}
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
    ${ne(P[4])}
    ${te()}

    <footer class="site-footer" id="footer" aria-label="Footer">
      <div class="section-inner">
        <div class="site-footer-inner">
          <span class="footer-colophon"><span class="brand-dot" aria-hidden="true"></span>HumanPACES — Perceptive and Adaptive Command Execution System</span>
          <a href="#top" class="footer-top-link" id="ending-top-btn">Back to top ↑</a>
        </div>
      </div>
    </footer>
  `;const e=new J;a.querySelectorAll("video[data-clip-id]").forEach(d=>{const m=d.dataset.clipId;m&&e.register(m,d)});const t=document.getElementById("chapters-btn"),n=document.getElementById("chapters-menu"),r=d=>{!t||!n||(t.setAttribute("aria-expanded",d?"true":"false"),n.hidden=!d)};t==null||t.addEventListener("click",d=>{d.stopPropagation(),r((n==null?void 0:n.hidden)??!1)}),document.addEventListener("click",d=>{n&&!n.hidden&&!n.contains(d.target)&&r(!1)});const u=new V(e),g=(d,m=!1)=>{document.querySelectorAll("[data-route-select]").forEach(y=>{y.setAttribute("aria-selected",y.dataset.routeSelect===d?"true":"false")}),document.querySelectorAll("[data-route-panel]").forEach(y=>{const S=y.dataset.routePanel,h=S===d;y.hidden=!h,h||e.pauseAndBump(S)});const l=e.get(d);if(l&&(delete l.dataset.userPaused,l.readyState>=1&&(l.currentTime=0)),m&&!u.isReducedMotion()){const y=e.bumpToken(d);e.seekSeamless(d,0,y)}},s=document.getElementById("hero-ambient"),b=document.getElementById("hero-vid-toggle"),i=document.getElementById("hero-vid-mute"),c=document.getElementById("hero-vid-fs"),o=document.getElementById("hero-timeline"),f=document.getElementById("hero-timeline-fill"),E=document.getElementById("hero-vid-time");if(s){let d=!1,m=0,l=0;const y=()=>Number.isFinite(s.duration)&&s.duration>0?s.duration:243.9,S=(p,v)=>{const w=Math.max(0,Math.min(1,p/v));f&&(f.style.transform=`scaleX(${w.toFixed(4)})`),o&&(o.setAttribute("aria-valuenow",String(Math.round(p))),o.setAttribute("aria-valuemax",String(Math.round(v)))),E&&(E.textContent=`${_(p)} / ${_(v)}`)},h=()=>{if(!d){const p=y(),v=Math.min(p,s.currentTime||0);S(v,p)}if(b&&(b.innerHTML=s.paused?N:O,b.setAttribute("aria-label",s.paused?"Play overview video":"Pause overview video")),i){const p=!s.muted;i.textContent=p?"Sound On":"Unmute",i.setAttribute("aria-pressed",p?"true":"false")}},k=()=>{l&&(cancelAnimationFrame(l),l=0)},x=()=>{if(l=0,!d){const p=y();S(Math.min(p,s.currentTime||0),p)}!s.paused&&!s.ended&&!document.hidden&&(l=requestAnimationFrame(x))},B=()=>{!l&&typeof requestAnimationFrame=="function"&&(l=requestAnimationFrame(x))},$=()=>{var p;if(s.paused){delete s.dataset.userPaused;try{const v=(p=s.play)==null?void 0:p.call(s);v&&typeof v.catch=="function"&&v.catch(()=>{})}catch{}}else s.dataset.userPaused="true",s.pause();h()},L=(p,v)=>{if(!o)return;const w=o.getBoundingClientRect();if(w.width<=0)return;const C=Math.max(0,Math.min(1,(p-w.left)/w.width)),F=y(),I=C*F;S(I,F);const U=performance.now();(v||U-m>=60)&&(s.currentTime=I,m=U)};b==null||b.addEventListener("click",p=>{p.stopPropagation(),$()}),s.addEventListener("click",()=>{$()}),i==null||i.addEventListener("click",p=>{var v;if(p.stopPropagation(),s.muted=!s.muted,!s.muted&&s.paused&&s.dataset.userPaused!=="true")try{const w=(v=s.play)==null?void 0:v.call(s);w&&typeof w.catch=="function"&&w.catch(()=>{})}catch{}h()}),c==null||c.addEventListener("click",p=>{var v,w,C;p.stopPropagation(),document.fullscreenElement?(v=document.exitFullscreen)==null||v.call(document).catch(()=>{}):(C=(w=s.requestFullscreen)==null?void 0:w.call(s))==null||C.catch(()=>{})}),o==null||o.addEventListener("pointerdown",p=>{var v;p.preventDefault(),d=!0,(v=o.setPointerCapture)==null||v.call(o,p.pointerId),L(p.clientX,!0)}),o==null||o.addEventListener("pointermove",p=>{d&&L(p.clientX,!1)});const T=p=>{var v;if(d){L(p.clientX,!0),d=!1;try{(v=o==null?void 0:o.releasePointerCapture)==null||v.call(o,p.pointerId)}catch{}h()}};o==null||o.addEventListener("pointerup",T),o==null||o.addEventListener("pointercancel",T),o==null||o.addEventListener("keydown",p=>{if(p.key!=="ArrowLeft"&&p.key!=="ArrowRight")return;p.preventDefault();const v=y(),w=p.key==="ArrowRight"?5:-5;s.currentTime=Math.max(0,Math.min(v,(s.currentTime||0)+w)),h()}),s.addEventListener("timeupdate",h),s.addEventListener("seeked",h),s.addEventListener("loadedmetadata",h),s.addEventListener("play",()=>{h(),B()}),s.addEventListener("pause",()=>{k(),h()}),s.addEventListener("ended",()=>{k(),h()}),s.addEventListener("volumechange",h),h()}return ee({heroVideo:s}),window.addEventListener("keydown",d=>{d.key==="Escape"&&r(!1)}),a.querySelectorAll(".seg-rail").forEach(d=>{const m=d.dataset.railClip,l=e.get(m),y=Array.from(d.querySelectorAll(".seg-phase"));let S=0;const h=()=>{if(!l)return;const $=l.currentTime;for(const L of y){const T=Number(L.dataset.start??0),p=Number(L.dataset.end??1),v=L.querySelector(".seg-fill"),w=Math.max(.1,p-T),C=Math.max(0,Math.min(1,($-T)/w));v&&(v.style.transform=`scaleX(${C.toFixed(3)})`),$>=p?L.dataset.state="done":$>=T?L.dataset.state="active":L.dataset.state="upcoming"}},k=()=>{S&&(cancelAnimationFrame(S),S=0)},x=()=>{S=0,h(),l&&!l.paused&&!l.ended&&!document.hidden&&(S=requestAnimationFrame(x))},B=()=>{!S&&typeof requestAnimationFrame=="function"&&(S=requestAnimationFrame(x))};l==null||l.addEventListener("timeupdate",h),l==null||l.addEventListener("seeked",h),l==null||l.addEventListener("play",B),l==null||l.addEventListener("pause",()=>{k(),h()}),l==null||l.addEventListener("ended",()=>{k(),h()});for(const $ of y)$.addEventListener("click",()=>{const L=Number($.dataset.start),T=e.bumpToken(m);l&&delete l.dataset.userPaused,e.seekSeamless(m,L,T),h()});h()}),a.querySelectorAll("video[data-clip-id]").forEach(d=>{const m=d.dataset.clipId,l=d.closest(".video-frame"),y=l==null?void 0:l.querySelector(`[data-video-toggle="${m}"]`),S=Z[m].cardTitle,h=()=>{l&&(l.dataset.paused=d.paused?"true":"false"),y&&(y.innerHTML=d.paused?N:O,y.setAttribute("aria-label",`${d.paused?"Play":"Pause"} ${S}`))},k=()=>{d.paused?(delete d.dataset.userPaused,e.bumpToken(m),e.ensureSrcAttached(m),d.preload="auto",d.ended&&(d.currentTime=0),d.play().catch(()=>{})):(d.dataset.userPaused="true",e.pauseAndBump(m))};y==null||y.addEventListener("click",x=>{x.stopPropagation(),k()}),d.addEventListener("click",()=>{k()}),d.addEventListener("play",h),d.addEventListener("pause",h),d.addEventListener("ended",h),h()}),document.querySelectorAll('a[href^="#"]').forEach(d=>{d.addEventListener("click",m=>{m.defaultPrevented||m.metaKey||m.ctrlKey||m.shiftKey||m.button!==0||r(!1)})}),document.querySelectorAll("[data-route-select]").forEach(d=>{d.addEventListener("click",()=>{const m=d.dataset.routeSelect;g(m,!0)})}),u.setBrowseObserver(),{pool:e,director:u}}const K=document.getElementById("app-main");if(!K)throw new Error("Missing #app-main mount element");oe(K);
