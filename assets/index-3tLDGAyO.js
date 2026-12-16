var J=Object.defineProperty;var K=(a,e,t)=>e in a?J(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var R=(a,e,t)=>K(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const c of r)if(c.type==="childList")for(const g of c.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&s(g)}).observe(document,{childList:!0,subtree:!0});function t(r){const c={};return r.integrity&&(c.integrity=r.integrity),r.referrerPolicy&&(c.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?c.credentials="include":r.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(r){if(r.ep)return;r.ep=!0;const c=t(r);fetch(r.href,c)}})();const X="Learning Complex Humanoid Behaviors from Motion with Simple Command Control",Y="<strong>Unified command-driven controller.</strong> Uses only <strong>onboard depth</strong>, proprioception, and <strong>simple movement/turning commands</strong> to execute terrain traversal, stylized locomotion, and fall recovery&mdash;<strong>without reference motions at deployment</strong>.",G='HumanPACES builds on perceptive parkour distillation <a href="#ref-php" class="cite-link">[1]</a>, whole-body motion tracking <a href="#ref-beyondmimic" class="cite-link">[2]</a>, <a href="#ref-sonic" class="cite-link">[3]</a>, and world-model reinforcement learning <a href="#ref-supermimic" class="cite-link">[4]</a>:',Q=[{id:"ref-php",num:1,authors:"Zhen Wu, Xiaoyu Huang, Lujie Yang, et al.",title:"Perceptive Humanoid Parkour: Chaining Dynamic Human Skills via Motion Matching",venue:"arXiv:2602.15827, 2026",arxivUrl:"https://arxiv.org/abs/2602.15827",projectUrl:"https://php-parkour.github.io/"},{id:"ref-beyondmimic",num:2,authors:"Takara E. Truong, Qiayuan Liao, Xiaoyu Huang, Guy Tevet, C. Karen Liu, and Koushil Sreenath",title:"BeyondMimic: From Motion Tracking to Versatile Humanoid Control via Guided Diffusion",venue:"arXiv:2508.08241, 2025",arxivUrl:"https://arxiv.org/abs/2508.08241"},{id:"ref-sonic",num:3,authors:"Zhengyi Luo, Ye Yuan, Tingwu Wang, et al.",title:"SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control",venue:"Science Robotics, 2026",arxivUrl:"https://arxiv.org/abs/2511.07820"},{id:"ref-supermimic",num:4,authors:"Qiayuan Liao, Yiyang Shao, Junfeng Long, Kevin Zakka, Roberto Horowitz, Pieter Abbeel, and Koushil Sreenath",title:"SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model",venue:"CoRL, 2026",arxivUrl:"https://arxiv.org/abs/2610.28480"}],Z=[{id:"approach",label:"01 Approach",startS:0,endS:12.8},{id:"contact",label:"02 External Push",startS:12.8,endS:14.2,accent:!0},{id:"fall",label:"03 Fall",startS:14.2,endS:16.5},{id:"recover",label:"04 Supine Recovery",startS:16.5,endS:18.8},{id:"resume",label:"05 Continue",startS:18.8,endS:27.03}],V={4105:[{id:"rec",label:"01 Prone Get-Up",startS:0,endS:9},{id:"stairs",label:"02 Staircase",startS:9,endS:19},{id:"boxes",label:"03 Box Obstacles",startS:19,endS:35},{id:"climb",label:"04 Hand Climb",startS:35,endS:46},{id:"exit",label:"05 Walk Exit",startS:46,endS:51.08}],4106:[{id:"rec",label:"01 Prone Get-Up",startS:0,endS:6},{id:"stairs",label:"02 Staircase",startS:6,endS:16},{id:"climb",label:"03 Boxes & Platform",startS:16,endS:31},{id:"avoid",label:"04 Person Sidestep",startS:31,endS:47.88}],4092:[{id:"walk",label:"01 Walk Approach",startS:0,endS:3},{id:"stairs",label:"02 Staircase",startS:3,endS:11.5},{id:"plat",label:"03 Platform & Exit",startS:11.5,endS:19.09}]},C=[{id:"act-01",index:"01",shortLabel:"Obstacles & Stairs",eyebrow:"01 · Terrain Traversal",claim:"Obstacle & Stair Traversal",note:"Switches from bipedal jumping (35–55 cm) to hand-supported climbing (73 cm) and stairs.",ariaLabel:"Chapter 1: Obstacle and stair traversal",band:!0,clips:[{id:"4033",label:"35 cm",cardTitle:"35 cm Box Jump",whisperLabel:"35 cm Box Jump",badge:"35 cm Box Jump",heightCm:35,summary:"Approaches, jumps onto 35 cm box, and steps down.",durationS:4.037,frames:121,src:"media/4033.mp4",poster:"media/4033.jpg",role:"primary",isStudio:!0},{id:"4039",label:"40 cm",cardTitle:"40 cm Box Jump",whisperLabel:"40 cm Box Jump",badge:"40 cm Box Jump",heightCm:40,summary:"Jumps onto 40 cm box surface and steps down.",durationS:5.272,frames:158,src:"media/4039.mp4",poster:"media/4039.jpg",role:"comparison",isStudio:!0},{id:"4035",label:"55 cm",cardTitle:"55 cm Box Jump",whisperLabel:"55 cm Box Jump",badge:"55 cm Box Jump",heightCm:55,summary:"Jumps onto 55 cm box platform and steps down.",durationS:4.238,frames:127,src:"media/4035.mp4",poster:"media/4035.jpg",role:"comparison",isStudio:!0},{id:"4040",label:"73 cm Climb",cardTitle:"73 cm Hand-Supported Climb",cardNote:"Uses hands on box top to climb up and descend",whisperLabel:"73 cm Hand-Supported Climb",badge:"73 cm Hand-Supported Climb",heightCm:73,summary:"Hand-supported climb up 73 cm platform and descent.",durationS:12.579,frames:377,src:"media/4040.mp4",poster:"media/4040.jpg",role:"primary",isStudio:!0},{id:"4082",label:"Stairs",cardTitle:"Staircase Ascent & Descent",cardNote:"Continuous ascent, top platform crossing, and descent",whisperLabel:"Staircase Ascent & Descent",badge:"Staircase Ascent & Descent",summary:"Stair ascent, top platform traverse, and descent.",durationS:7.04,frames:211,src:"media/4082.mp4",poster:"media/4082.jpg",role:"comparison",isStudio:!0}]},{id:"act-02",index:"02",shortLabel:"Recovery",eyebrow:"02 · Reactive Control",claim:"Floor Recovery & Person Avoidance",note:"Recovers from prone on the floor and steps aside online when a person enters depth view.",ariaLabel:"Chapter 2: Floor recovery and person avoidance",band:!1,clips:[{id:"4051",label:"Recovery",cardTitle:"Prone Recovery → Walk",whisperLabel:"Prone Recovery → Walk",badge:"Prone Recovery → Walk",summary:"Starts prone on floor, stands up, and resumes walking.",durationS:9.543,frames:286,src:"media/4051.mp4",poster:"media/4051.jpg",role:"primary",isStudio:!0},{id:"4060",label:"Sidestep",cardTitle:"Prone Recovery → Person Avoidance",cardNote:"Contact-free sidestep triggered online from onboard depth",whisperLabel:"Prone Recovery → Person Avoidance",badge:"Prone Recovery → Person Avoidance",summary:"Gets up from prone and steps aside past an approaching person.",durationS:10.21,frames:306,src:"media/4060.mp4",poster:"media/4060.jpg",role:"comparison",isStudio:!0}]},{id:"act-03",index:"03",shortLabel:"Stylized",eyebrow:"03 · Dynamic & Stylized Skills",claim:"Running & Stylized Motions",note:"Executes running traversal, expressive character gaits, live person avoidance, and stylized protective falls.",ariaLabel:"Chapter 3: Running and stylized motions",band:!0,clips:[{id:"4046",label:"Running",cardTitle:"Running Obstacle Crossing",whisperLabel:"Running Obstacle Crossing",badge:"Running Obstacle Crossing",summary:"Running traverse across obstacle terrain.",durationS:9.643,frames:289,src:"media/4046.mp4",poster:"media/4046.jpg",role:"primary",isStudio:!1},{id:"4069",label:"Swagger",cardTitle:"Prone Recovery → Swagger Walk",whisperLabel:"Prone Recovery → Swagger Walk",badge:"Prone Recovery → Swagger Walk",summary:"Gets up from prone directly into swagger gait.",durationS:12.88,frames:386,src:"media/4069.mp4",poster:"media/4069.jpg",role:"primary",isStudio:!0},{id:"4073",label:"Avoidance",cardTitle:"Stylized Walk + Person Avoidance",whisperLabel:"Stylized Walk + Person Avoidance",badge:"Stylized Walk + Person Avoidance",summary:"Stylized walk with contact-free sidestep around a passerby.",durationS:8.575,frames:257,src:"media/4073.mp4",poster:"media/4073.jpg",role:"comparison",isStudio:!0},{id:"4077",label:"Protective Fall I",cardTitle:"Stylized Walk + Protective Fall I",whisperLabel:"Stylized Walk + Protective Fall I",badge:"Stylized Walk + Protective Fall I",summary:"Stylized walk transitioning into a knee-cushioned protective fall.",durationS:10.01,frames:300,src:"media/4077.mp4",poster:"media/4077.jpg",role:"comparison",isStudio:!0},{id:"4080",label:"Protective Fall II",cardTitle:"Stylized Walk + Protective Fall II",whisperLabel:"Stylized Walk + Protective Fall II",badge:"Stylized Walk + Protective Fall II",summary:"Stylized walk with lateral sway into a controlled protective fall.",durationS:10.711,frames:321,src:"media/4080.mp4",poster:"media/4080.jpg",role:"comparison",isStudio:!0},{id:"4078",label:"Avoidance + Protective Fall",cardTitle:"Stylized Walk + Avoidance + Protective Fall",whisperLabel:"Stylized Walk + Avoidance + Protective Fall",badge:"Stylized Walk + Avoidance + Protective Fall",summary:"Stylized walk, person sidestep, and controlled self-protective fall.",durationS:10.577,frames:317,src:"media/4078.mp4",poster:"media/4078.jpg",role:"comparison",isStudio:!0}]},{id:"act-04",index:"04",shortLabel:"Courses",eyebrow:"04 · Continuous Execution",claim:"Multi-Skill Obstacle Courses",note:"Chains recovery, stairs, box jumping, hand climbing, and avoidance in one continuous run.",ariaLabel:"Chapter 4: Multi-skill obstacle courses",band:!1,clips:[{id:"4105",label:"Course 1",cardTitle:"Course 1 · Recovery, Stairs & Hand Climb",whisperLabel:"Course 1 · Recovery, Stairs & Hand Climb",badge:"Course 1 · Recovery, Stairs & Hand Climb",summary:"Prone recovery, staircase, box obstacles, hand-supported climb, and walk exit.",durationS:51.084,frames:1531,src:"media/4105.mp4",poster:"media/4105.jpg",role:"route",isStudio:!1},{id:"4106",label:"Course 2",cardTitle:"Course 2 · Recovery, Stairs & Person Avoidance",whisperLabel:"Course 2 · Recovery, Stairs & Person Avoidance",badge:"Course 2 · Recovery, Stairs & Person Avoidance",summary:"Prone recovery, staircase, boxes, platform, and person avoidance.",durationS:47.881,frames:1435,src:"media/4106.mp4",poster:"media/4106.jpg",role:"route",isStudio:!1},{id:"4092",label:"Course 3",cardTitle:"Course 3 · Staircase & Platform",whisperLabel:"Course 3 · Staircase & Platform",badge:"Course 3 · Staircase & Platform",summary:"Walking, stair ascent and descent, and low platform crossing.",durationS:19.086,frames:572,src:"media/4092.mp4",poster:"media/4092.jpg",role:"route",isStudio:!1}]},{id:"act-05",index:"05",shortLabel:"Fall Recovery",eyebrow:"05 · External Disturbances",claim:"Fall & Drop Recovery",note:"Recovers autonomously after unexpected external pushes or balance loss off a high platform.",ariaLabel:"Chapter 5: Fall and drop recovery",band:!0,clips:[{id:"4101",label:"Fall Off Box + Recovery",cardTitle:"Fall Off Box + Recovery",cardNote:"Recovers to standing after balance loss stepping off high box",whisperLabel:"Fall Off Box + Recovery",badge:"Fall Off Box + Recovery",summary:"Steps off a high box, falls onto the floor, and recovers to standing.",durationS:10.01,frames:300,src:"media/4101.mp4",poster:"media/4101.jpg",role:"context",isStudio:!1},{id:"4093",label:"Pushed Down + Recovery",cardTitle:"Pushed Down + Recovery",cardNote:"External push during approach → supine recovery → continues course",whisperLabel:"Pushed Down + Recovery",badge:"Pushed Down + Recovery",summary:"Pushed backward onto the floor, recovers from supine, and continues traversal.",durationS:27.027,frames:810,src:"media/4093.mp4",poster:"media/4093.jpg",role:"primary",isStudio:!1}]}],B=C.flatMap(a=>a.clips),ee=Object.fromEntries(B.map(a=>[a.id,a])),z=[...C.map(a=>a.id),"references"];class te{constructor(e){R(this,"pool");R(this,"reducedMotionQuery");this.pool=e,this.reducedMotionQuery=window.matchMedia("(prefers-reduced-motion: reduce)")}isReducedMotion(){return this.reducedMotionQuery.matches}setBrowseObserver(){const e=z.map(o=>document.getElementById(o)).filter(o=>!!o),t=new Map;for(const o of z){const l=document.querySelector(`.act-rail-link[data-act="${o}"]`);l&&t.set(o,l)}const s=o=>{for(const[l,n]of t.entries())l===o?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current")};if(!("IntersectionObserver"in window))return;const r=new IntersectionObserver(o=>{for(const l of o)l.isIntersecting&&l.intersectionRatio>=.25&&s(l.target.id)},{threshold:[.25,.5]});for(const o of e)r.observe(o);const c=C.map(o=>document.getElementById(o.id)).filter(o=>!!o),g=new IntersectionObserver(o=>{for(const l of o){if(!l.isIntersecting)continue;l.target.querySelectorAll("video[data-clip-id]").forEach(f=>{const k=f.dataset.clipId;k&&this.pool.preloadClip(k)}),g.unobserve(l.target)}},{rootMargin:"900px 0px 900px 0px",threshold:.01});for(const o of c)g.observe(o);const i=new Set,b=new IntersectionObserver(o=>{if(!this.isReducedMotion())for(const l of o){const n=l.target,f=n.dataset.clipId;if(f){if(n.closest("[hidden]")){i.delete(f);continue}if(l.isIntersecting&&l.intersectionRatio>=.18){if(i.add(f),n.dataset.userPaused==="true")continue;if(n.paused){const k=this.pool.bumpToken(f);this.pool.playSafe(f,k).catch(()=>{})}}else(!l.isIntersecting||l.intersectionRatio<=.03)&&(i.delete(f),this.pool.pauseAndBump(f))}}},{threshold:[0,.03,.18,.5]});for(const[,o]of this.pool.all())b.observe(o);document.addEventListener("visibilitychange",()=>{if(document.hidden){this.pool.pauseAll();return}if(!this.isReducedMotion())for(const o of i){const l=this.pool.get(o);if(!l||l.dataset.userPaused==="true"||l.closest("[hidden]"))continue;const n=this.pool.bumpToken(o);this.pool.playSafe(o,n).catch(()=>{})}})}}class I extends Error{constructor(){super("Operation superseded by newer token")}}class ae{constructor(){R(this,"videos",new Map);R(this,"tokens",new Map);R(this,"objectUrls",new Map);R(this,"prepareAbort",null);R(this,"isPrepared",!1)}register(e,t){t.controls=!1,t.muted=!0,t.defaultMuted=!0,t.volume=0,t.playsInline=!0,t.disablePictureInPicture=!0,t.playbackRate=1,this.videos.set(e,t),this.tokens.has(e)||this.tokens.set(e,0)}get(e){return this.videos.get(e)}all(){return Array.from(this.videos.entries())}bumpToken(e){const t=(this.tokens.get(e)??0)+1;return this.tokens.set(e,t),t}bumpAllTokens(){for(const e of this.videos.keys())this.bumpToken(e)}checkToken(e,t){if((this.tokens.get(e)??0)!==t)throw new I}pauseAndBump(e){const t=this.bumpToken(e),s=this.videos.get(e);return s&&!s.paused&&s.pause(),t}pauseAll(e=new Set){for(const[t,s]of this.videos.entries())e.has(t)||(this.bumpToken(t),s.paused||s.pause())}setControlsForBrowse(e){document.body.dataset.browseControls=e?"true":"false";for(const t of this.videos.values())t.controls=!1}setLoopAll(e){for(const t of this.videos.values())t.loop=e}ensureSrcAttached(e){const t=this.videos.get(e);if(!t)throw new Error(`Missing registered video for ${e}`);const r=this.objectUrls.get(e)??t.dataset.src??"";return r&&t.getAttribute("src")!==r&&(t.setAttribute("src",r),t.load()),t}preloadClip(e){const t=this.ensureSrcAttached(e);if(t.preload!=="auto"&&(t.preload="auto",t.networkState===HTMLMediaElement.NETWORK_EMPTY&&t.readyState===0))try{t.load()}catch{}}seekSeamless(e,t,s){const r=this.ensureSrcAttached(e);r.preload="auto";const c=Number.isFinite(r.duration)&&r.duration>0?Math.max(0,r.duration-.05):999,g=Math.max(0,Math.min(t,c));Math.abs(r.currentTime-g)>.04&&(r.currentTime=g),this.playSafe(e,s).catch(()=>{})}async waitForReady(e,t,s=2e4){const r=this.ensureSrcAttached(e);return r.preload="auto",r.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA?(this.checkToken(e,t),r):(await new Promise((c,g)=>{let i=!1;const b=()=>{i=!0,clearTimeout(n),r.removeEventListener("canplay",o),r.removeEventListener("loadeddata",o),r.removeEventListener("error",l)},o=()=>{i||(b(),c())},l=()=>{i||(b(),g(new Error(`Failed to decode trial ${e}`)))},n=setTimeout(()=>{i||(b(),g(new Error(`Timed out buffering trial ${e}`)))},s);r.addEventListener("canplay",o),r.addEventListener("loadeddata",o),r.addEventListener("error",l)}),this.checkToken(e,t),r)}async prepareFrameAtTime(e,t,s,r=2e4){const c=await this.waitForReady(e,s,r),g=Math.max(0,Math.min(t,Math.max(0,(c.duration||999)-.05)));return c.paused||c.pause(),Math.abs(c.currentTime-g)>.04&&await new Promise((i,b)=>{let o=!1;const l=()=>{o=!0,clearTimeout(k),c.removeEventListener("seeked",n),c.removeEventListener("error",f)},n=()=>{o||(l(),i())},f=()=>{o||(l(),b(new Error(`Seek failed on trial ${e}`)))},k=setTimeout(()=>{o||(l(),b(new Error(`Timed out seeking trial ${e}`)))},r);c.addEventListener("seeked",n),c.addEventListener("error",f),c.currentTime=g}),this.checkToken(e,s),c}async playSafe(e,t){const s=this.ensureSrcAttached(e);s.muted=!0,s.defaultMuted=!0,s.playsInline=!0,s.playbackRate=1,this.checkToken(e,t);try{await s.play()}catch(r){throw(this.tokens.get(e)??0)!==t?new I:r instanceof DOMException&&r.name==="AbortError"?new I:r}this.checkToken(e,t)}async prepareAllMedia(e){var g;if(this.isPrepared)return e(1,1,B.length,B.length),!0;(g=this.prepareAbort)==null||g.abort();const t=new AbortController;this.prepareAbort=t;let s=0,r=0,c=0;try{for(const i of B){if(t.signal.aborted)return!1;if(this.objectUrls.has(i.id)){s+=1;continue}const b=await fetch(i.src,{signal:t.signal});if(!b.ok)throw new Error(`HTTP ${b.status} loading ${i.id}`);const o=Number(b.headers.get("content-length")??0);r+=o;const l=await b.blob();if(t.signal.aborted)return!1;c+=l.size;const n=URL.createObjectURL(l);this.objectUrls.set(i.id,n);const f=this.videos.get(i.id);if(f){const k=f.currentTime;f.setAttribute("src",n),f.load(),k>.05&&(f.currentTime=k)}s+=1,e(c,Math.max(r,c),s,B.length)}return this.isPrepared=!0,!0}catch(i){if(t.signal.aborted)return!1;throw i}finally{this.prepareAbort===t&&(this.prepareAbort=null)}}cancelPrepare(){var e;(e=this.prepareAbort)==null||e.abort(),this.prepareAbort=null}dispose(){this.cancelPrepare();for(const e of this.objectUrls.values())URL.revokeObjectURL(e);this.objectUrls.clear()}}function re(a){const e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=window.matchMedia("(max-width: 768px)");let s=!1;const r=Array.from(document.querySelectorAll(".rv")),c=()=>{const l=window.innerHeight||900;for(const n of r){if(n.classList.contains("in"))continue;n.getBoundingClientRect().top<=l+120&&n.classList.add("in")}};if(e.matches||!("IntersectionObserver"in window))r.forEach(l=>l.classList.add("in"));else{const l=new IntersectionObserver(n=>{for(const f of n)f.isIntersecting&&(f.target.classList.add("in"),l.unobserve(f.target))},{rootMargin:"120px 0px 120px 0px",threshold:.01});r.forEach(n=>l.observe(n)),c()}const g=Array.from(document.querySelectorAll("[data-scroll-stage]")),i=()=>{s=!1,c();for(const l of g)l.style.setProperty("--stage-alpha","1"),l.style.setProperty("--stage-scale","1")},b=()=>{s||(s=!0,requestAnimationFrame(i))};window.addEventListener("scroll",b,{passive:!0}),window.addEventListener("resize",b,{passive:!0}),e.addEventListener("change",b),t.addEventListener("change",b),i();const o=a.heroVideo;if(o){let l=!0;const n=()=>{var d;try{const m=(d=o.play)==null?void 0:d.call(o);m&&typeof m.catch=="function"&&m.catch(()=>{})}catch{}},f=()=>l&&!e.matches&&!document.hidden&&o.dataset.userPaused!=="true",k=d=>{var u;o.loop=!0,o.poster="media/hero-full.jpg";const m="media/hero-full.mp4";if(o.getAttribute("src")!==m){o.setAttribute("src",m);try{(u=o.load)==null||u.call(o)}catch{}}f()&&n()};"IntersectionObserver"in window&&new IntersectionObserver(d=>{const m=d[0];l=!!(m&&m.isIntersecting&&m.intersectionRatio>=.15),!l||e.matches?o.paused||o.pause():f()&&n()},{threshold:[0,.15]}).observe(o),document.addEventListener("visibilitychange",()=>{document.hidden?o.pause():f()&&n()}),e.matches||k()}return{refresh:b}}function se(){return`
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
  `}const W='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.2 2.8v10.4L13 8 4.2 2.8z"/></svg>',H='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10" rx="0.8"/><rect x="9.5" y="3" width="3" height="10" rx="0.8"/></svg>';function O(a,e={}){const t=e.eagerMeta===!1?"none":"metadata",s=e.describedBy?` aria-describedby="${e.describedBy}"`:"";return`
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
        aria-label="${a.badge}: ${a.summary}"${s}
      ></video>
      <button type="button" class="vbtn" data-video-toggle="${a.id}" aria-label="Pause ${a.badge}">
        ${H}
      </button>
    </div>
  `.trim()}function $(a,e,t=!1,s=!1){return`
    <div class="trial-slot ${t?"showcase-card":""}" data-clip-id="${a.id}" data-slot="${e}">
      ${O(a,{eagerMeta:s})}
      <div class="trial-meta">
        <strong class="trial-title">${a.cardTitle}</strong>
        ${a.cardNote?`<span class="trial-sub">${a.cardNote}</span>`:""}
      </div>
    </div>
  `.trim()}function D(a,e,t,s){return`
    <div class="seg-rail" id="${s}" data-rail-clip="${a}" aria-label="Interactive phase timeline">
      ${t.map(r=>{const c=Math.max(1,(r.endS-r.startS)/Math.max(1,e)).toFixed(3);return`
            <button
              type="button"
              class="seg-phase ${r.accent?"is-accent":""}"
              style="flex-grow: ${c}"
              data-seek-clip="${a}"
              data-seek-time="${r.startS}"
              data-phase-id="${r.id}"
              data-start="${r.startS}"
              data-end="${r.endS}"
              data-state="upcoming"
            >
              <span class="seg-track" aria-hidden="true"><i class="seg-fill"></i></span>
              <span class="seg-label">${r.label}</span>
            </button>
          `}).join("")}
    </div>
  `}function F(a,e,t=""){return`
    <div class="act-header rv">
      <div class="act-head-left">
        <p class="act-eyebrow">${a.eyebrow}</p>
        <h2 class="act-claim" id="claim-${e}">${a.claim}</h2>
        <p class="act-note">${a.note}</p>
      </div>
      ${t?`<div class="act-head-right">${t}</div>`:""}
    </div>
  `}function q(a){const e=Math.max(0,Math.floor(Number.isFinite(a)?a:0)),t=Math.floor(e/60),s=e%60;return`${t}:${String(s).padStart(2,"0")}`}function ie(a){const[e,t,s,r,c]=a.clips;return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${F(a,1)}

        <div class="act01-stage scroll-stage stage-dissolve" id="act01-stage" data-scroll-stage data-act01-mode="compare" style="--relay-step: 0;">
          <div class="act01-viewport">
            <div class="act01-track" id="act01-track">
              <div class="act01-pane" data-clip-id="${e.id}" data-pane="0">
                ${$(e,0,!0,!0)}
              </div>
              <div class="act01-pane" data-clip-id="${t.id}" data-pane="1">
                ${$(t,1,!0,!0)}
              </div>
              <div class="act01-pane" data-clip-id="${s.id}" data-pane="2">
                ${$(s,2,!0,!0)}
              </div>
            </div>
          </div>
        </div>

        <div class="dual-stage act01-bottom-row scroll-stage" id="act01-bottom-stage" data-scroll-stage data-dual-mode="dual">
          ${$(r,0,!0,!0)}
          ${$(c,1,!0,!0)}
        </div>
      </div>
    </section>
  `}function oe(a,e){const[t,s]=a.clips;return`
    <section class="act-section" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${F(a,e)}

        <div class="dual-stage scroll-stage" id="${a.id}-stage" data-scroll-stage data-dual-mode="dual">
          ${$(t,0,!1,!1)}
          ${$(s,1,!1,!1)}
        </div>
      </div>
    </section>
  `}function ne(a){const[e,t,...s]=a.clips;return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${F(a,3)}

        <div class="act03-stage scroll-stage stage-dissolve" id="act03-stage" data-scroll-stage data-act03-phase="browse">
          <div class="act03-lead-wrap">
            ${$(e,0,!0,!1)}
            ${$(t,1,!0,!1)}
          </div>

          <div class="act03-subhead">
            <span class="subhead-label">Stylized Motion Sequences</span>
            <span class="subhead-desc">Expressive walking with live avoidance &amp; self-protective falls</span>
          </div>

          <div class="act03-grid">
            ${s.map((r,c)=>$(r,c+2,!0,!1)).join(`
`)}
          </div>
        </div>
      </div>
    </section>
  `}function de(a){const e=`
    <div class="seg-capsule" role="tablist" aria-label="Continuous execution routes">
      ${a.clips.map((t,s)=>`
        <button
          type="button"
          class="seg-btn"
          role="tab"
          data-route-select="${t.id}"
          aria-selected="${s===0?"true":"false"}"
        >
          ${t.label}
        </button>
      `).join("")}
    </div>
  `;return`
    <section class="act-section" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${F(a,4,e)}

        <div class="single-stage-wrap scroll-stage stage-dissolve" id="act04-stage" data-scroll-stage>
          ${a.clips.map((t,s)=>{const r=s!==0,c=V[t.id]??[];return`
              <div class="route-panel" data-route-panel="${t.id}" ${r?"hidden":""}>
                ${O(t,{eagerMeta:s===0})}
                ${c.length>0?D(t.id,t.durationS,c,`course-rail-${t.id}`):""}
                <div class="trial-meta is-centered">
                  <strong class="trial-title">${t.cardTitle}</strong>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>
    </section>
  `}function le(a){const e=a.clips.find(s=>s.id==="4093"),t=a.clips.find(s=>s.id==="4101");return`
    <section class="act-section band" id="${a.id}" aria-label="${a.ariaLabel}">
      <div class="section-inner">
        ${F(a,5)}

        <div class="dual-stage scroll-stage" id="act05-stage" data-scroll-stage data-dual-mode="dual">
          <div class="trial-slot showcase-card" data-slot="0" data-band="true">
            ${O(e,{describedBy:"claim-5",eagerMeta:!1})}
            ${D("4093",e.durationS,Z,"causal-rail-4093")}
            <div class="trial-meta">
              <strong class="trial-title">${e.cardTitle}</strong>
              ${e.cardNote?`<span class="trial-sub">${e.cardNote}</span>`:""}
            </div>
          </div>

          <div class="trial-slot showcase-card" data-slot="1" data-band="true">
            ${O(t,{describedBy:"claim-5",eagerMeta:!1})}
            <div class="trial-meta">
              <strong class="trial-title">${t.cardTitle}</strong>
              ${t.cardNote?`<span class="trial-sub">${t.cardNote}</span>`:""}
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function ce(a){a.innerHTML=`
    <section class="hero-section" id="top" aria-label="HumanPACES Introduction">
      <div class="section-inner">
        <div class="hero-copy-wrap">
          <h1 class="hero-title rv in">HumanPACES</h1>
          <p class="hero-paper-sub rv in">${X}</p>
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

          <p class="hero-summary rv in" id="hero-summary">${Y}</p>
        </div>
      </div>
    </section>

    ${ie(C[0])}
    ${oe(C[1],2)}
    ${ne(C[2])}
    ${de(C[3])}
    ${le(C[4])}
    ${se()}

    <footer class="site-footer" id="footer" aria-label="Footer">
      <div class="section-inner">
        <div class="site-footer-inner">
          <span class="footer-colophon"><span class="brand-dot" aria-hidden="true"></span>HumanPACES — Perceptive and Adaptive Command Execution System</span>
          <a href="#top" class="footer-top-link" id="ending-top-btn">Back to top ↑</a>
        </div>
      </div>
    </footer>
  `;const e=new ae;a.querySelectorAll("video[data-clip-id]").forEach(d=>{const m=d.dataset.clipId;m&&e.register(m,d)});const t=document.getElementById("chapters-btn"),s=document.getElementById("chapters-menu"),r=d=>{!t||!s||(t.setAttribute("aria-expanded",d?"true":"false"),s.hidden=!d)};t==null||t.addEventListener("click",d=>{d.stopPropagation(),r((s==null?void 0:s.hidden)??!1)}),document.addEventListener("click",d=>{s&&!s.hidden&&!s.contains(d.target)&&r(!1)});const c=new te(e),g=(d,m=!1)=>{document.querySelectorAll("[data-route-select]").forEach(y=>{y.setAttribute("aria-selected",y.dataset.routeSelect===d?"true":"false")}),document.querySelectorAll("[data-route-panel]").forEach(y=>{const S=y.dataset.routePanel,v=S===d;y.hidden=!v,v||e.pauseAndBump(S)});const u=e.get(d);if(u&&(delete u.dataset.userPaused,u.readyState>=1&&(u.currentTime=0)),m&&!c.isReducedMotion()){const y=e.bumpToken(d);e.seekSeamless(d,0,y)}},i=document.getElementById("hero-ambient"),b=document.getElementById("hero-vid-toggle"),o=document.getElementById("hero-vid-mute"),l=document.getElementById("hero-vid-fs"),n=document.getElementById("hero-timeline"),f=document.getElementById("hero-timeline-fill"),k=document.getElementById("hero-vid-time");if(i){let d=!1,m=0,u=0;const y=()=>Number.isFinite(i.duration)&&i.duration>0?i.duration:243.9,S=(p,h)=>{const w=Math.max(0,Math.min(1,p/h));f&&(f.style.transform=`scaleX(${w.toFixed(4)})`),n&&(n.setAttribute("aria-valuenow",String(Math.round(p))),n.setAttribute("aria-valuemax",String(Math.round(h)))),k&&(k.textContent=`${q(p)} / ${q(h)}`)},v=()=>{if(!d){const p=y(),h=Math.min(p,i.currentTime||0);S(h,p)}if(b&&(b.innerHTML=i.paused?W:H,b.setAttribute("aria-label",i.paused?"Play overview video":"Pause overview video")),o){const p=!i.muted;o.textContent=p?"Sound On":"Unmute",o.setAttribute("aria-pressed",p?"true":"false")}},A=()=>{u&&(cancelAnimationFrame(u),u=0)},P=()=>{if(u=0,!d){const p=y();S(Math.min(p,i.currentTime||0),p)}!i.paused&&!i.ended&&!document.hidden&&(u=requestAnimationFrame(P))},T=()=>{!u&&typeof requestAnimationFrame=="function"&&(u=requestAnimationFrame(P))},L=()=>{var p;if(i.paused){delete i.dataset.userPaused;try{const h=(p=i.play)==null?void 0:p.call(i);h&&typeof h.catch=="function"&&h.catch(()=>{})}catch{}}else i.dataset.userPaused="true",i.pause();v()},E=(p,h)=>{if(!n)return;const w=n.getBoundingClientRect();if(w.width<=0)return;const M=Math.max(0,Math.min(1,(p-w.left)/w.width)),j=y(),U=M*j;S(U,j);const N=performance.now();(h||N-m>=60)&&(i.currentTime=U,m=N)};b==null||b.addEventListener("click",p=>{p.stopPropagation(),L()}),i.addEventListener("click",()=>{L()}),o==null||o.addEventListener("click",p=>{var h;if(p.stopPropagation(),i.muted=!i.muted,!i.muted&&i.paused&&i.dataset.userPaused!=="true")try{const w=(h=i.play)==null?void 0:h.call(i);w&&typeof w.catch=="function"&&w.catch(()=>{})}catch{}v()}),l==null||l.addEventListener("click",p=>{var h,w,M;p.stopPropagation(),document.fullscreenElement?(h=document.exitFullscreen)==null||h.call(document).catch(()=>{}):(M=(w=i.requestFullscreen)==null?void 0:w.call(i))==null||M.catch(()=>{})}),n==null||n.addEventListener("pointerdown",p=>{var h;p.preventDefault(),d=!0,(h=n.setPointerCapture)==null||h.call(n,p.pointerId),E(p.clientX,!0)}),n==null||n.addEventListener("pointermove",p=>{d&&E(p.clientX,!1)});const x=p=>{var h;if(d){E(p.clientX,!0),d=!1;try{(h=n==null?void 0:n.releasePointerCapture)==null||h.call(n,p.pointerId)}catch{}v()}};n==null||n.addEventListener("pointerup",x),n==null||n.addEventListener("pointercancel",x),n==null||n.addEventListener("keydown",p=>{if(p.key!=="ArrowLeft"&&p.key!=="ArrowRight")return;p.preventDefault();const h=y(),w=p.key==="ArrowRight"?5:-5;i.currentTime=Math.max(0,Math.min(h,(i.currentTime||0)+w)),v()}),i.addEventListener("timeupdate",v),i.addEventListener("seeked",v),i.addEventListener("loadedmetadata",v),i.addEventListener("play",()=>{v(),T()}),i.addEventListener("pause",()=>{A(),v()}),i.addEventListener("ended",()=>{A(),v()}),i.addEventListener("volumechange",v),v()}return re({heroVideo:i}),window.addEventListener("keydown",d=>{d.key==="Escape"&&r(!1)}),a.querySelectorAll(".seg-rail").forEach(d=>{const m=d.dataset.railClip,u=e.get(m),y=Array.from(d.querySelectorAll(".seg-phase"));let S=0;const v=()=>{if(!u)return;const L=u.currentTime;for(const E of y){const x=Number(E.dataset.start??0),p=Number(E.dataset.end??1),h=E.querySelector(".seg-fill"),w=Math.max(.1,p-x),M=Math.max(0,Math.min(1,(L-x)/w));h&&(h.style.transform=`scaleX(${M.toFixed(3)})`),L>=p?E.dataset.state="done":L>=x?E.dataset.state="active":E.dataset.state="upcoming"}},A=()=>{S&&(cancelAnimationFrame(S),S=0)},P=()=>{S=0,v(),u&&!u.paused&&!u.ended&&!document.hidden&&(S=requestAnimationFrame(P))},T=()=>{!S&&typeof requestAnimationFrame=="function"&&(S=requestAnimationFrame(P))};u==null||u.addEventListener("timeupdate",v),u==null||u.addEventListener("seeked",v),u==null||u.addEventListener("play",T),u==null||u.addEventListener("pause",()=>{A(),v()}),u==null||u.addEventListener("ended",()=>{A(),v()});for(const L of y)L.addEventListener("click",()=>{const E=Number(L.dataset.seekTime??0),x=e.bumpToken(m);u&&delete u.dataset.userPaused,e.seekSeamless(m,E,x),v()});v()}),a.querySelectorAll("video[data-clip-id]").forEach(d=>{var P;const m=d.dataset.clipId,u=d.closest(".video-frame"),y=u==null?void 0:u.querySelector(`[data-video-toggle="${m}"]`),S=((P=ee[m])==null?void 0:P.badge)??m,v=()=>{u&&(u.dataset.paused=d.paused?"true":"false"),y&&(y.innerHTML=d.paused?W:H,y.setAttribute("aria-label",`${d.paused?"Play":"Pause"} ${S}`))},A=()=>{d.paused?(delete d.dataset.userPaused,e.bumpToken(m),e.ensureSrcAttached(m),d.preload="auto",d.ended&&(d.currentTime=0),d.play().catch(()=>{})):(d.dataset.userPaused="true",e.pauseAndBump(m))};y==null||y.addEventListener("click",T=>{T.stopPropagation(),A()}),d.addEventListener("click",()=>{A()}),d.addEventListener("play",v),d.addEventListener("pause",v),d.addEventListener("ended",v),v()}),document.querySelectorAll('a[href^="#"]').forEach(d=>{d.addEventListener("click",m=>{m.defaultPrevented||m.metaKey||m.ctrlKey||m.shiftKey||m.button!==0||r(!1)})}),document.querySelectorAll("[data-route-select]").forEach(d=>{d.addEventListener("click",()=>{const m=d.dataset.routeSelect;g(m,!0)})}),c.setBrowseObserver(),{pool:e,director:c}}const _=document.getElementById("app-main");if(!_)throw new Error("Missing #app-main mount element");ce(_);
