var X=Object.defineProperty;var z=(a,e,t)=>e in a?X(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var P=(a,e,t)=>z(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const u of r)if(u.type==="childList")for(const g of u.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&n(g)}).observe(document,{childList:!0,subtree:!0});function t(r){const u={};return r.integrity&&(u.integrity=r.integrity),r.referrerPolicy&&(u.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?u.credentials="include":r.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function n(r){if(r.ep)return;r.ep=!0;const u=t(r);fetch(r.href,u)}})();const Y="Learning Complex Humanoid Behaviors from Motion with Simple Command Control",G='HumanPACES builds on perceptive parkour distillation <a href="#ref-php" class="cite-link">[1]</a>, whole-body motion tracking <a href="#ref-beyondmimic" class="cite-link">[2]</a>, <a href="#ref-sonic" class="cite-link">[3]</a>, and world-model reinforcement learning <a href="#ref-supermimic" class="cite-link">[4]</a>:',Q=[{id:"ref-php",num:1,authors:"Zhen Wu, Xiaoyu Huang, Lujie Yang, et al.",title:"Perceptive Humanoid Parkour: Chaining Dynamic Human Skills via Motion Matching",venue:"arXiv:2602.15827, 2026",arxivUrl:"https://arxiv.org/abs/2602.15827",projectUrl:"https://php-parkour.github.io/"},{id:"ref-beyondmimic",num:2,authors:"Takara E. Truong, Qiayuan Liao, Xiaoyu Huang, Guy Tevet, C. Karen Liu, and Koushil Sreenath",title:"BeyondMimic: From Motion Tracking to Versatile Humanoid Control via Guided Diffusion",venue:"arXiv:2508.08241, 2025",arxivUrl:"https://arxiv.org/abs/2508.08241"},{id:"ref-sonic",num:3,authors:"Zhengyi Luo, Ye Yuan, Tingwu Wang, et al.",title:"SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control",venue:"Science Robotics, 2026",arxivUrl:"https://arxiv.org/abs/2511.07820"},{id:"ref-supermimic",num:4,authors:"Qiayuan Liao, Yiyang Shao, Junfeng Long, Kevin Zakka, Roberto Horowitz, Pieter Abbeel, and Koushil Sreenath",title:"SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model",venue:"CoRL, 2026",arxivUrl:"https://arxiv.org/abs/2610.28480"}],M=[{id:"act-01",index:"01",shortLabel:"Obstacles & Stairs",eyebrow:"01 · Terrain Traversal",claim:"Obstacle & Stair Traversal",ariaLabel:"Chapter 1: Obstacle and stair traversal",band:!0,clips:[{id:"4033",cardTitle:"35 cm",heightCm:35,summary:"Steps over a 35 cm obstacle and continues walking.",durationS:4.037,frames:121,src:"media/4033.mp4",poster:"media/4033.jpg",role:"primary",isStudio:!0},{id:"4039",cardTitle:"40 cm",heightCm:40,summary:"Steps over a 40 cm obstacle and continues walking.",durationS:5.272,frames:158,src:"media/4039.mp4",poster:"media/4039.jpg",role:"comparison",isStudio:!0},{id:"4035",cardTitle:"55 cm",heightCm:55,summary:"Steps over a 55 cm obstacle and continues walking.",durationS:4.238,frames:127,src:"media/4035.mp4",poster:"media/4035.jpg",role:"comparison",isStudio:!0},{id:"4040",cardTitle:"73 cm",heightCm:73,summary:"Uses its hands and feet to climb onto a 73 cm obstacle, then jumps down.",durationS:12.579,frames:377,src:"media/4040.mp4",poster:"media/4040.jpg",role:"primary",isStudio:!0},{id:"4082",cardTitle:"Stairs",summary:"Ascends and descends the stairs.",durationS:7.04,frames:211,src:"media/4082.mp4",poster:"media/4082.jpg",role:"comparison",isStudio:!0}]},{id:"act-02",index:"02",shortLabel:"Fall Recovery & Person Avoidance",eyebrow:"02 · Reactive Control",claim:"Fall Recovery & Person Avoidance",ariaLabel:"Chapter 2: Fall recovery and person avoidance",band:!1,clips:[{id:"4051",cardTitle:"Fall Recovery + Walking",summary:"Pushes itself up from the ground, stands up, and resumes walking.",durationS:9.543,frames:286,src:"media/4051.mp4",poster:"media/4051.jpg",role:"primary",isStudio:!0},{id:"4060",cardTitle:"Fall Recovery + Walking + Person Avoidance",summary:"Gets up, resumes walking, and moves aside to avoid a person crossing its path.",durationS:10.21,frames:306,src:"media/4060.mp4",poster:"media/4060.jpg",role:"comparison",isStudio:!0}]},{id:"act-03",index:"03",shortLabel:"Stylized Behaviors",eyebrow:"03 · Dynamic & Stylized Skills",claim:"Stylized Behaviors",ariaLabel:"Chapter 3: Stylized behaviors",band:!0,clips:[{id:"4046",cardTitle:"Running over a 55 cm Obstacle",summary:"Crosses a 55 cm obstacle while running.",durationS:9.643,frames:289,src:"media/4046.mp4",poster:"media/4046.jpg",role:"primary",isStudio:!1},{id:"4069",cardTitle:"Fall Recovery + Swaggering",summary:"Gets up from the ground and walks with a swagger.",durationS:12.88,frames:386,src:"media/4069.mp4",poster:"media/4069.jpg",role:"primary",isStudio:!0},{id:"4073",cardTitle:"Walking + Person Avoidance",summary:"Moves aside to avoid a person and then continues walking.",durationS:8.575,frames:257,src:"media/4073.mp4",poster:"media/4073.jpg",role:"comparison",isStudio:!0},{id:"4077",cardTitle:"Walking + Forward Fall",summary:"Walks forward, drops to its knees, and falls forward.",durationS:10.01,frames:300,src:"media/4077.mp4",poster:"media/4077.jpg",role:"comparison",isStudio:!0},{id:"4078",cardTitle:"Walking + Person Avoidance + Forward Fall",summary:"Moves aside to avoid a person, then drops to its knees and falls forward.",durationS:10.577,frames:317,src:"media/4078.mp4",poster:"media/4078.jpg",role:"comparison",isStudio:!0}]},{id:"act-04",index:"04",shortLabel:"Courses",eyebrow:"04 · Continuous Execution",claim:"Multi-Skill Obstacle Courses",ariaLabel:"Chapter 4: Multi-skill obstacle courses",band:!1,clips:[{id:"4105",cardTitle:"Full Course",summary:"Recovers from a fall, traverses stairs and obstacles, then climbs onto a 73 cm obstacle and jumps down.",phases:[{label:"Fall Recovery",startS:0},{label:"Stair Traversal",startS:6},{label:"Obstacle Traversal",startS:12.5},{label:"Climbing (73 cm)",startS:35}],durationS:51.084,frames:1531,src:"media/4105.mp4",poster:"media/4105.jpg",role:"route",isStudio:!1},{id:"4106",cardTitle:"Full Course with Person Avoidance",summary:"Recovers from a fall, traverses stairs and obstacles, and moves aside to avoid a person. It then crosses another obstacle, climbs onto a 73 cm obstacle, and jumps down.",phases:[{label:"Fall Recovery",startS:0},{label:"Stair Traversal",startS:3},{label:"Obstacle Traversal",startS:9.5},{label:"Person Avoidance",startS:16},{label:"Obstacle Traversal",startS:25},{label:"Climbing (73 cm)",startS:32}],durationS:47.881,frames:1435,src:"media/4106.mp4",poster:"media/4106.jpg",role:"route",isStudio:!1},{id:"4092",cardTitle:"Stair and Obstacle Traversal",summary:"Ascends and descends stairs, then crosses four obstacles in succession.",phases:[{label:"Stair Traversal",startS:0},{label:"Obstacle Traversal",startS:6.5}],durationS:19.086,frames:572,src:"media/4092.mp4",poster:"media/4092.jpg",role:"route",isStudio:!1}]},{id:"act-05",index:"05",shortLabel:"Fall Recovery",eyebrow:"05 · External Disturbances",claim:"Perturbation & Fall Recovery",ariaLabel:"Chapter 5: Perturbation and fall recovery",band:!0,clips:[{id:"4101",cardTitle:"Fall Recovery after Landing",summary:"Climbs onto an obstacle, jumps down, falls on landing, and returns to a standing posture.",phases:[{label:"Climbing",startS:0},{label:"Landing and Fall",startS:4.5},{label:"Fall Recovery",startS:7}],durationS:10.01,frames:300,src:"media/4101.mp4",poster:"media/4101.jpg",role:"context",isStudio:!1},{id:"4093",cardTitle:"Fall Recovery after an External Push",phases:[{label:"Obstacle and Stair Traversal",startS:0},{label:"External Push and Fall",startS:12.8},{label:"Fall Recovery",startS:16.5}],summary:"Falls backward after an external push, gets back up, and resumes obstacle traversal.",durationS:27.027,frames:810,src:"media/4093.mp4",poster:"media/4093.jpg",role:"primary",isStudio:!1}]}],x=M.flatMap(a=>a.clips),Z=Object.fromEntries(x.map(a=>[a.id,a])),U=[...M.map(a=>a.id),"references"];class V{constructor(e){P(this,"pool");P(this,"reducedMotionQuery");this.pool=e,this.reducedMotionQuery=window.matchMedia("(prefers-reduced-motion: reduce)")}isReducedMotion(){return this.reducedMotionQuery.matches}setBrowseObserver(){const e=U.map(i=>document.getElementById(i)).filter(i=>!!i),t=new Map;for(const i of U){const l=document.querySelector(`.act-rail-link[data-act="${i}"]`);l&&t.set(i,l)}const n=i=>{for(const[l,o]of t.entries())l===i?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current")};if(!("IntersectionObserver"in window))return;const r=new IntersectionObserver(i=>{for(const l of i)l.isIntersecting&&l.intersectionRatio>=.25&&n(l.target.id)},{threshold:[.25,.5]});for(const i of e)r.observe(i);const u=M.map(i=>document.getElementById(i.id)).filter(i=>!!i),g=new IntersectionObserver(i=>{for(const l of i){if(!l.isIntersecting)continue;l.target.querySelectorAll("video[data-clip-id]").forEach(f=>{const E=f.dataset.clipId;E&&this.pool.preloadClip(E)}),g.unobserve(l.target)}},{rootMargin:"900px 0px 900px 0px",threshold:.01});for(const i of u)g.observe(i);const s=new Set,b=new IntersectionObserver(i=>{if(!this.isReducedMotion())for(const l of i){const o=l.target,f=o.dataset.clipId;if(f){if(o.closest("[hidden]")){s.delete(f);continue}if(l.isIntersecting&&l.intersectionRatio>=.18){if(s.add(f),o.dataset.userPaused==="true")continue;if(o.paused){const E=this.pool.bumpToken(f);this.pool.playSafe(f,E).catch(()=>{})}}else(!l.isIntersecting||l.intersectionRatio<=.03)&&(s.delete(f),this.pool.pauseAndBump(f))}}},{threshold:[0,.03,.18,.5]});for(const[,i]of this.pool.all())b.observe(i);document.addEventListener("visibilitychange",()=>{if(document.hidden){this.pool.pauseAll();return}if(!this.isReducedMotion())for(const i of s){const l=this.pool.get(i);if(!l||l.dataset.userPaused==="true"||l.closest("[hidden]"))continue;const o=this.pool.bumpToken(i);this.pool.playSafe(i,o).catch(()=>{})}})}}class H extends Error{constructor(){super("Operation superseded by newer token")}}class J{constructor(){P(this,"videos",new Map);P(this,"tokens",new Map);P(this,"objectUrls",new Map);P(this,"prepareAbort",null);P(this,"isPrepared",!1)}register(e,t){t.controls=!1,t.muted=!0,t.defaultMuted=!0,t.volume=0,t.playsInline=!0,t.disablePictureInPicture=!0,t.playbackRate=1,this.videos.set(e,t),this.tokens.has(e)||this.tokens.set(e,0)}get(e){return this.videos.get(e)}all(){return Array.from(this.videos.entries())}bumpToken(e){const t=(this.tokens.get(e)??0)+1;return this.tokens.set(e,t),t}bumpAllTokens(){for(const e of this.videos.keys())this.bumpToken(e)}checkToken(e,t){if((this.tokens.get(e)??0)!==t)throw new H}pauseAndBump(e){const t=this.bumpToken(e),n=this.videos.get(e);return n&&!n.paused&&n.pause(),t}pauseAll(e=new Set){for(const[t,n]of this.videos.entries())e.has(t)||(this.bumpToken(t),n.paused||n.pause())}setControlsForBrowse(e){document.body.dataset.browseControls=e?"true":"false";for(const t of this.videos.values())t.controls=!1}setLoopAll(e){for(const t of this.videos.values())t.loop=e}ensureSrcAttached(e){const t=this.videos.get(e);if(!t)throw new Error(`Missing registered video for ${e}`);const r=this.objectUrls.get(e)??t.dataset.src??"";return r&&t.getAttribute("src")!==r&&(t.setAttribute("src",r),t.load()),t}preloadClip(e){const t=this.ensureSrcAttached(e);if(t.preload!=="auto"&&(t.preload="auto",t.networkState===HTMLMediaElement.NETWORK_EMPTY&&t.readyState===0))try{t.load()}catch{}}seekSeamless(e,t,n){const r=this.ensureSrcAttached(e);r.preload="auto";const u=Number.isFinite(r.duration)&&r.duration>0?Math.max(0,r.duration-.05):999,g=Math.max(0,Math.min(t,u));Math.abs(r.currentTime-g)>.04&&(r.currentTime=g),this.playSafe(e,n).catch(()=>{})}async waitForReady(e,t,n=2e4){const r=this.ensureSrcAttached(e);return r.preload="auto",r.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA?(this.checkToken(e,t),r):(await new Promise((u,g)=>{let s=!1;const b=()=>{s=!0,clearTimeout(o),r.removeEventListener("canplay",i),r.removeEventListener("loadeddata",i),r.removeEventListener("error",l)},i=()=>{s||(b(),u())},l=()=>{s||(b(),g(new Error(`Failed to decode trial ${e}`)))},o=setTimeout(()=>{s||(b(),g(new Error(`Timed out buffering trial ${e}`)))},n);r.addEventListener("canplay",i),r.addEventListener("loadeddata",i),r.addEventListener("error",l)}),this.checkToken(e,t),r)}async prepareFrameAtTime(e,t,n,r=2e4){const u=await this.waitForReady(e,n,r),g=Math.max(0,Math.min(t,Math.max(0,(u.duration||999)-.05)));return u.paused||u.pause(),Math.abs(u.currentTime-g)>.04&&await new Promise((s,b)=>{let i=!1;const l=()=>{i=!0,clearTimeout(E),u.removeEventListener("seeked",o),u.removeEventListener("error",f)},o=()=>{i||(l(),s())},f=()=>{i||(l(),b(new Error(`Seek failed on trial ${e}`)))},E=setTimeout(()=>{i||(l(),b(new Error(`Timed out seeking trial ${e}`)))},r);u.addEventListener("seeked",o),u.addEventListener("error",f),u.currentTime=g}),this.checkToken(e,n),u}async playSafe(e,t){const n=this.ensureSrcAttached(e);n.muted=!0,n.defaultMuted=!0,n.playsInline=!0,n.playbackRate=1,this.checkToken(e,t);try{await n.play()}catch(r){throw(this.tokens.get(e)??0)!==t?new H:r instanceof DOMException&&r.name==="AbortError"?new H:r}this.checkToken(e,t)}async prepareAllMedia(e){var g;if(this.isPrepared)return e(1,1,x.length,x.length),!0;(g=this.prepareAbort)==null||g.abort();const t=new AbortController;this.prepareAbort=t;let n=0,r=0,u=0;try{for(const s of x){if(t.signal.aborted)return!1;if(this.objectUrls.has(s.id)){n+=1;continue}const b=await fetch(s.src,{signal:t.signal});if(!b.ok)throw new Error(`HTTP ${b.status} loading ${s.id}`);const i=Number(b.headers.get("content-length")??0);r+=i;const l=await b.blob();if(t.signal.aborted)return!1;u+=l.size;const o=URL.createObjectURL(l);this.objectUrls.set(s.id,o);const f=this.videos.get(s.id);if(f){const E=f.currentTime;f.setAttribute("src",o),f.load(),E>.05&&(f.currentTime=E)}n+=1,e(u,Math.max(r,u),n,x.length)}return this.isPrepared=!0,!0}catch(s){if(t.signal.aborted)return!1;throw s}finally{this.prepareAbort===t&&(this.prepareAbort=null)}}cancelPrepare(){var e;(e=this.prepareAbort)==null||e.abort(),this.prepareAbort=null}dispose(){this.cancelPrepare();for(const e of this.objectUrls.values())URL.revokeObjectURL(e);this.objectUrls.clear()}}function ee(a){const e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=window.matchMedia("(max-width: 768px)");let n=!1;const r=Array.from(document.querySelectorAll(".rv")),u=()=>{const l=window.innerHeight||900;for(const o of r){if(o.classList.contains("in"))continue;o.getBoundingClientRect().top<=l+120&&o.classList.add("in")}};if(e.matches||!("IntersectionObserver"in window))r.forEach(l=>l.classList.add("in"));else{const l=new IntersectionObserver(o=>{for(const f of o)f.isIntersecting&&(f.target.classList.add("in"),l.unobserve(f.target))},{rootMargin:"120px 0px 120px 0px",threshold:.01});r.forEach(o=>l.observe(o)),u()}const g=Array.from(document.querySelectorAll("[data-scroll-stage]")),s=()=>{n=!1,u();for(const l of g)l.style.setProperty("--stage-alpha","1"),l.style.setProperty("--stage-scale","1")},b=()=>{n||(n=!0,requestAnimationFrame(s))};window.addEventListener("scroll",b,{passive:!0}),window.addEventListener("resize",b,{passive:!0}),e.addEventListener("change",b),t.addEventListener("change",b),s();const i=a.heroVideo;if(i){let l=!0;const o=()=>{var d;try{const p=(d=i.play)==null?void 0:d.call(i);p&&typeof p.catch=="function"&&p.catch(()=>{})}catch{}},f=()=>l&&!e.matches&&!document.hidden&&i.dataset.userPaused!=="true",E=d=>{var c;i.loop=!0,i.poster="media/hero-full.jpg";const p="media/hero-full.mp4";if(i.getAttribute("src")!==p){i.setAttribute("src",p);try{(c=i.load)==null||c.call(i)}catch{}}f()&&o()};"IntersectionObserver"in window&&new IntersectionObserver(d=>{const p=d[0];l=!!(p&&p.isIntersecting&&p.intersectionRatio>=.15),!l||e.matches?i.paused||i.pause():f()&&o()},{threshold:[0,.15]}).observe(i),document.addEventListener("visibilitychange",()=>{document.hidden?i.pause():f()&&o()}),e.matches||E()}return{refresh:b}}function te(){return`
    <section class="refs-section" id="references" aria-label="References">
      <div class="section-inner">
        <div class="refs-block rv">
          <h2 class="refs-heading">References</h2>
          <p class="refs-intro">${G}</p>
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
  `}const N='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.2 2.8v10.4L13 8 4.2 2.8z"/></svg>',j='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10" rx="0.8"/><rect x="9.5" y="3" width="3" height="10" rx="0.8"/></svg>';function D(a,e){const t=e?"metadata":"none";return`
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
        ${j}
      </button>
    </div>
  `.trim()}function L(a,e,t=!1,n=!1){return`
    <div class="trial-slot ${t?"showcase-card":""}" data-clip-id="${a.id}" data-slot="${e}">
      ${D(a,n)}
      ${W(a)}
      <div class="trial-meta">
        <strong class="trial-title">${a.cardTitle}</strong>
      </div>
    </div>
  `.trim()}function W(a){const{phases:e,id:t}=a;return e?`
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
  `:""}function F(a,e,t=""){return`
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
        ${F(a,1)}

        <div class="act01-stage scroll-stage stage-dissolve" id="act01-stage" data-scroll-stage data-act01-mode="compare" style="--relay-step: 0;">
          <div class="act01-viewport">
            <div class="act01-track" id="act01-track">
              <div class="act01-pane" data-clip-id="${e.id}" data-pane="0">
                ${L(e,0,!0,!0)}
              </div>
              <div class="act01-pane" data-clip-id="${t.id}" data-pane="1">
                ${L(t,1,!0,!0)}
              </div>
              <div class="act01-pane" data-clip-id="${n.id}" data-pane="2">
                ${L(n,2,!0,!0)}
              </div>
            </div>
          </div>
        </div>

        <div class="dual-stage act01-bottom-row scroll-stage" id="act01-bottom-stage" data-scroll-stage data-dual-mode="dual">
          ${L(r,0,!0,!0)}
          ${L(u,1,!0,!0)}
        </div>
      </div>
    </section>
  `}function re(a,e){const[t,n]=a.clips;return`
    <section class="act-section" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${F(a,e)}

        <div class="dual-stage scroll-stage" id="${a.id}-stage" data-scroll-stage data-dual-mode="dual">
          ${L(t,0,!1,!1)}
          ${L(n,1,!1,!1)}
        </div>
      </div>
    </section>
  `}function se(a){return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${F(a,3)}

        <div class="act03-stage scroll-stage" id="act03-stage" data-scroll-stage>
          ${a.clips.map((e,t)=>L(e,t,!0)).join(`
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
        ${F(a,4,e)}

        <div class="single-stage-wrap scroll-stage stage-dissolve" id="act04-stage" data-scroll-stage>
          ${a.clips.map((t,n)=>{const r=n!==0;return`
                <div class="route-panel" data-route-panel="${t.id}" ${r?"hidden":""}>
                  ${D(t,n===0)}
                  ${W(t)}
                </div>
              `}).join("")}
        </div>
      </div>
    </section>
  `}function ne(a){const e=a.clips.find(n=>n.id==="4093"),t=a.clips.find(n=>n.id==="4101");return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${F(a,5)}

        <div class="dual-stage scroll-stage" id="act05-stage" data-scroll-stage data-dual-mode="dual">
          ${L(e,0,!0)}
          ${L(t,1,!0)}
        </div>
      </div>
    </section>
  `}function oe(a){a.innerHTML=`
    <section class="hero-section" id="top" aria-label="HumanPACES Introduction">
      <div class="section-inner">
        <div class="hero-copy-wrap">
          <h1 class="hero-title rv in">HumanPACES</h1>
          <p class="hero-paper-sub rv in">${Y}</p>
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
              ${j}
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

    ${ae(M[0])}
    ${re(M[1],2)}
    ${se(M[2])}
    ${ie(M[3])}
    ${ne(M[4])}
    ${te()}

    <footer class="site-footer" id="footer" aria-label="Footer">
      <div class="section-inner">
        <div class="site-footer-inner">
          <span class="footer-colophon"><span class="brand-dot" aria-hidden="true"></span>HumanPACES — Perceptive and Adaptive Command Execution System</span>
          <a href="#top" class="footer-top-link" id="ending-top-btn">Back to top ↑</a>
        </div>
      </div>
    </footer>
  `;const e=new J;a.querySelectorAll("video[data-clip-id]").forEach(d=>{const p=d.dataset.clipId;p&&e.register(p,d)});const t=document.getElementById("chapters-btn"),n=document.getElementById("chapters-menu"),r=d=>{!t||!n||(t.setAttribute("aria-expanded",d?"true":"false"),n.hidden=!d)};t==null||t.addEventListener("click",d=>{d.stopPropagation(),r((n==null?void 0:n.hidden)??!1)}),document.addEventListener("click",d=>{n&&!n.hidden&&!n.contains(d.target)&&r(!1)});const u=new V(e),g=(d,p=!1)=>{document.querySelectorAll("[data-route-select]").forEach(y=>{y.setAttribute("aria-selected",y.dataset.routeSelect===d?"true":"false")}),document.querySelectorAll("[data-route-panel]").forEach(y=>{const S=y.dataset.routePanel,v=S===d;y.hidden=!v,v||e.pauseAndBump(S)});const c=e.get(d);if(c&&(delete c.dataset.userPaused,c.readyState>=1&&(c.currentTime=0)),p&&!u.isReducedMotion()){const y=e.bumpToken(d);e.seekSeamless(d,0,y)}},s=document.getElementById("hero-ambient"),b=document.getElementById("hero-vid-toggle"),i=document.getElementById("hero-vid-mute"),l=document.getElementById("hero-vid-fs"),o=document.getElementById("hero-timeline"),f=document.getElementById("hero-timeline-fill"),E=document.getElementById("hero-vid-time");if(s){let d=!1,p=0,c=0;const y=()=>Number.isFinite(s.duration)&&s.duration>0?s.duration:243.9,S=(m,h)=>{const w=Math.max(0,Math.min(1,m/h));f&&(f.style.transform=`scaleX(${w.toFixed(4)})`),o&&(o.setAttribute("aria-valuenow",String(Math.round(m))),o.setAttribute("aria-valuemax",String(Math.round(h)))),E&&(E.textContent=`${_(m)} / ${_(h)}`)},v=()=>{if(!d){const m=y(),h=Math.min(m,s.currentTime||0);S(h,m)}if(b&&(b.innerHTML=s.paused?N:j,b.setAttribute("aria-label",s.paused?"Play overview video":"Pause overview video")),i){const m=!s.muted;i.textContent=m?"Sound On":"Unmute",i.setAttribute("aria-pressed",m?"true":"false")}},$=()=>{c&&(cancelAnimationFrame(c),c=0)},R=()=>{if(c=0,!d){const m=y();S(Math.min(m,s.currentTime||0),m)}!s.paused&&!s.ended&&!document.hidden&&(c=requestAnimationFrame(R))},O=()=>{!c&&typeof requestAnimationFrame=="function"&&(c=requestAnimationFrame(R))},A=()=>{var m;if(s.paused){delete s.dataset.userPaused;try{const h=(m=s.play)==null?void 0:m.call(s);h&&typeof h.catch=="function"&&h.catch(()=>{})}catch{}}else s.dataset.userPaused="true",s.pause();v()},k=(m,h)=>{if(!o)return;const w=o.getBoundingClientRect();if(w.width<=0)return;const C=Math.max(0,Math.min(1,(m-w.left)/w.width)),B=y(),I=C*B;S(I,B);const q=performance.now();(h||q-p>=60)&&(s.currentTime=I,p=q)};b==null||b.addEventListener("click",m=>{m.stopPropagation(),A()}),s.addEventListener("click",()=>{A()}),i==null||i.addEventListener("click",m=>{var h;if(m.stopPropagation(),s.muted=!s.muted,!s.muted&&s.paused&&s.dataset.userPaused!=="true")try{const w=(h=s.play)==null?void 0:h.call(s);w&&typeof w.catch=="function"&&w.catch(()=>{})}catch{}v()}),l==null||l.addEventListener("click",m=>{var h,w,C;m.stopPropagation(),document.fullscreenElement?(h=document.exitFullscreen)==null||h.call(document).catch(()=>{}):(C=(w=s.requestFullscreen)==null?void 0:w.call(s))==null||C.catch(()=>{})}),o==null||o.addEventListener("pointerdown",m=>{var h;m.preventDefault(),d=!0,(h=o.setPointerCapture)==null||h.call(o,m.pointerId),k(m.clientX,!0)}),o==null||o.addEventListener("pointermove",m=>{d&&k(m.clientX,!1)});const T=m=>{var h;if(d){k(m.clientX,!0),d=!1;try{(h=o==null?void 0:o.releasePointerCapture)==null||h.call(o,m.pointerId)}catch{}v()}};o==null||o.addEventListener("pointerup",T),o==null||o.addEventListener("pointercancel",T),o==null||o.addEventListener("keydown",m=>{if(m.key!=="ArrowLeft"&&m.key!=="ArrowRight")return;m.preventDefault();const h=y(),w=m.key==="ArrowRight"?5:-5;s.currentTime=Math.max(0,Math.min(h,(s.currentTime||0)+w)),v()}),s.addEventListener("timeupdate",v),s.addEventListener("seeked",v),s.addEventListener("loadedmetadata",v),s.addEventListener("play",()=>{v(),O()}),s.addEventListener("pause",()=>{$(),v()}),s.addEventListener("ended",()=>{$(),v()}),s.addEventListener("volumechange",v),v()}return ee({heroVideo:s}),window.addEventListener("keydown",d=>{d.key==="Escape"&&r(!1)}),a.querySelectorAll(".seg-rail").forEach(d=>{const p=d.dataset.railClip,c=e.get(p),y=Array.from(d.querySelectorAll(".seg-phase"));let S=0;const v=()=>{if(!c)return;const A=c.currentTime;for(const k of y){const T=Number(k.dataset.start??0),m=Number(k.dataset.end??1),h=k.querySelector(".seg-fill"),w=Math.max(.1,m-T),C=Math.max(0,Math.min(1,(A-T)/w));h&&(h.style.transform=`scaleX(${C.toFixed(3)})`),A>=m?k.dataset.state="done":A>=T?k.dataset.state="active":k.dataset.state="upcoming"}},$=()=>{S&&(cancelAnimationFrame(S),S=0)},R=()=>{S=0,v(),c&&!c.paused&&!c.ended&&!document.hidden&&(S=requestAnimationFrame(R))},O=()=>{!S&&typeof requestAnimationFrame=="function"&&(S=requestAnimationFrame(R))};c==null||c.addEventListener("timeupdate",v),c==null||c.addEventListener("seeked",v),c==null||c.addEventListener("play",O),c==null||c.addEventListener("pause",()=>{$(),v()}),c==null||c.addEventListener("ended",()=>{$(),v()});for(const A of y)A.addEventListener("click",()=>{const k=Number(A.dataset.start),T=e.bumpToken(p);c&&delete c.dataset.userPaused,e.seekSeamless(p,k,T),v()});v()}),a.querySelectorAll("video[data-clip-id]").forEach(d=>{const p=d.dataset.clipId,c=d.closest(".video-frame"),y=c==null?void 0:c.querySelector(`[data-video-toggle="${p}"]`),S=Z[p].cardTitle,v=()=>{c&&(c.dataset.paused=d.paused?"true":"false"),y&&(y.innerHTML=d.paused?N:j,y.setAttribute("aria-label",`${d.paused?"Play":"Pause"} ${S}`))},$=()=>{d.paused?(delete d.dataset.userPaused,e.bumpToken(p),e.ensureSrcAttached(p),d.preload="auto",d.ended&&(d.currentTime=0),d.play().catch(()=>{})):(d.dataset.userPaused="true",e.pauseAndBump(p))};y==null||y.addEventListener("click",R=>{R.stopPropagation(),$()}),d.addEventListener("click",()=>{$()}),d.addEventListener("play",v),d.addEventListener("pause",v),d.addEventListener("ended",v),v()}),document.querySelectorAll('a[href^="#"]').forEach(d=>{d.addEventListener("click",p=>{p.defaultPrevented||p.metaKey||p.ctrlKey||p.shiftKey||p.button!==0||r(!1)})}),document.querySelectorAll("[data-route-select]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.routeSelect;g(p,!0)})}),u.setBrowseObserver(),{pool:e,director:u}}const K=document.getElementById("app-main");if(!K)throw new Error("Missing #app-main mount element");oe(K);
