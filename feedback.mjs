const y="《雲海拾光》試玩回饋",L={手感:["順手","反應偏慢","移動太靈敏","按鍵不好按"],畫面:["清楚舒服","角色不明顯","太暗","太亮"],難度:["偏簡單","剛剛好","有點難","卡關了"],效能:["流暢","偶爾卡頓","常常卡頓","無法遊玩"]};function z(){const s=/^([a-z\d-]+)\.github\.io$/i.exec(location.hostname);if(!s)return null;const t=location.pathname.split("/")[1],a=!t||/^index\.html?$/i.test(t)?location.hostname:t;return!/^[\w.-]+$/.test(a)||a==="."||a===".."?null:new URL(`https://github.com/${s[1]}/${a}/issues/new`)}const $=`
#tide-feedback {
  --gold:#f6d28e; --paper:#fff8e6; --dim:#c1dad6; --line:#82b9af70;
  --pad:clamp(14px,4vw,26px);
  --edge:max(10px,env(safe-area-inset-left),env(safe-area-inset-right));
  --inset:max(8px,env(safe-area-inset-top),env(safe-area-inset-bottom));
  box-sizing:border-box; color-scheme:dark; position:fixed;
  inset:var(--vtop,0px) 0 auto;
  width:620px; max-width:calc(100% - 2 * var(--edge));
  max-height:calc(var(--vh,100vh) - 2 * var(--inset));
  margin:0 auto; overflow:auto; overscroll-behavior:contain;
  border:1px solid #f6d28e99; border-radius:18px; padding:0 var(--pad) 18px;
  background:linear-gradient(150deg,#16494b,#0a2e35 70%);
  box-shadow:0 16px 72px #001115a6; color:var(--paper);
  font:16px/1.5 "Microsoft JhengHei","PingFang TC",system-ui,sans-serif;
}
#tide-feedback[open] { top:calc(var(--vtop,0px) + var(--vh,100vh) / 2); transform:translateY(-50%) }
#tide-feedback::backdrop { background:rgba(3,20,24,.74) }
#tide-feedback * { box-sizing:border-box; min-width:0 }
#tide-feedback [hidden] { display:none }
#tide-feedback header { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; padding-top:11px }
#tide-feedback h2 { font:600 23px/1.25 "Noto Serif TC","Songti TC","PMingLiU",serif; letter-spacing:.1em; margin:0 }
#tide-feedback header svg { width:23px; height:23px; color:var(--gold) }
#tide-feedback header::after { content:""; height:1px; flex:1; background:linear-gradient(90deg,#f6d28e99,transparent) }
#tide-feedback p { margin:0; font-size:14px; color:var(--dim) }
#tide-feedback header p { order:2; flex-basis:100% }
#tide-feedback .choices { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:11px 14px; margin:15px 0 11px }
#tide-feedback label { display:block; color:var(--gold); font-size:15px; font-weight:600 }
#tide-feedback :is(select,textarea,button,a) {
  min-height:44px; padding:8px 10px; border-radius:9px; border:1px solid var(--line);
  color:var(--paper); background:#082a30; font:400 16px/1.4 "Microsoft JhengHei","PingFang TC",system-ui,sans-serif;
}
#tide-feedback :is(select,textarea) { width:100%; margin-top:4px; display:block }
#tide-feedback textarea { resize:vertical; user-select:text; -webkit-user-select:text }
#tide-feedback textarea::placeholder { color:#adc8c4 }
#tide-feedback :is(button,a) { cursor:pointer; touch-action:manipulation; background:#214e50; font-weight:600 }
#tide-feedback :focus-visible { outline:2px solid var(--gold); outline-offset:2px }
#tide-feedback [data-close] { order:1; margin-right:-7px; width:44px; font:26px/1 sans-serif; border:0; background:transparent }
#tide-feedback .buttons { display:flex; gap:10px; margin-top:16px }
#tide-feedback .buttons button { flex:1 }
#tide-feedback [data-copy] { background:var(--gold); color:#10373a; border-color:var(--gold) }
#tide-feedback [role=status]:not(:empty) { margin-top:8px; color:var(--paper) }
#tide-feedback footer { display:flex; align-items:center; gap:10px; margin-top:10px }
#tide-feedback footer a { flex:none; color:var(--gold); background:none; border:0; text-decoration:underline; text-underline-offset:4px; padding:10px 0 }
#tide-feedback :is(button,a):active { filter:brightness(.88) }
@media (min-width:540px) {
  #tide-feedback .choices { grid-template-columns:repeat(4,minmax(0,1fr)); gap:9px }
  #tide-feedback select { padding-inline:5px }
}
@media (max-height:460px) {
  #tide-feedback { padding-bottom:8px; --pad:14px }
  #tide-feedback header { padding:0 }
  #tide-feedback h2 { font-size:20px }
  #tide-feedback .choices { margin:5px 0; gap:5px }
  #tide-feedback :is(select,textarea) { margin-top:1px }
  #tide-feedback textarea { height:52px }
  #tide-feedback .buttons { margin-top:8px }
  #tide-feedback footer { margin-top:0 }
}
@media (max-height:460px) and (min-width:540px) {
  #tide-feedback header::after { display:none }
  #tide-feedback header p { order:0; flex:1; font-size:13px }
  #tide-feedback textarea { height:46px }
  #tide-feedback footer { gap:14px }
}
@media (max-width:400px) and (max-height:600px) {
  #tide-feedback { padding-bottom:10px }
  #tide-feedback header { padding-top:4px }
  #tide-feedback textarea { height:68px }
}
@media (max-width:400px) {
  #tide-feedback .choices { column-gap:8px }
  #tide-feedback select { padding-inline:5px }
  #tide-feedback footer { align-items:flex-start; gap:4px; flex-direction:column }
}`;function T(){const s=document.createElement("style");s.textContent=$,document.head.append(s);const t=document.createElement("dialog");t.id="tide-feedback",t.lang="zh-Hant",t.setAttribute("aria-labelledby","tide-feedback-title"),t.setAttribute("aria-describedby","tide-feedback-intro"),t.innerHTML=`
      <header>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4Z"/></svg>
        <h2 id="tide-feedback-title">試玩回饋</h2>
        <p id="tide-feedback-intro">每一項都可以略過，內容不會自動送出。</p>
        <button type="button" data-close autofocus aria-label="關閉試玩回饋">×</button>
      </header>
      <div class="choices">${Object.entries(L).map(([e,i])=>`
        <label>${e}<select name="${e}">
          <option value="">未選擇</option>${i.map(d=>`<option>${d}</option>`).join("")}
        </select></label>`).join("")}
      </div>
      <label>建議<textarea name="建議" rows="3" maxlength="360" placeholder="哪一段最喜歡？在哪裡卡住了？"></textarea></label>
      <div class="buttons">
        <button type="button" data-copy>複製回饋</button>
        <button type="button" data-share>分享</button>
      </div>
      <p role="status" aria-live="polite"></p>
      <textarea hidden readonly aria-label="可手動複製的回饋內容" rows="5"></textarea>
      <footer hidden>
        <a target="_blank" rel="noopener noreferrer" aria-describedby="tide-public">在 GitHub 開啟草稿 ↗</a>
        <p id="tide-public">在 GitHub 送出後，內容會公開。請勿填寫個人資料。</p>
      </footer>`,document.body.append(t);const a=e=>t.querySelector(e),u=[...t.querySelectorAll("[name]")],p=a('[role="status"]'),l=a("[readonly]"),o=z(),E=a("[data-share]"),f=a("a");let g,n=y;const C=new Map,m=()=>[n,...u.map(e=>`${e.name}：${e.value.trim()||"未填"}`)].join(`
`);function b(){p.textContent="",l.hidden=!0,o&&(f.href=o.origin+o.pathname)}t.addEventListener("input",b),a("[data-copy]").onclick=async()=>{const e=m();b();try{await navigator.clipboard.writeText(e),p.textContent="已複製，可以貼給開發者了。"}catch{p.textContent="瀏覽器無法直接複製，請選取下方文字並複製。",l.value=e,l.hidden=!1,l.focus(),l.select()}},E.hidden=typeof navigator.share!="function",E.onclick=async()=>{b();try{await navigator.share({title:n,text:m()})}catch(e){e.name!=="AbortError"&&(p.textContent="目前無法分享，請改用「複製回饋」。")}},o&&(a("footer").hidden=!1,f.href=o.href,f.onclick=()=>{o.search=new URLSearchParams({title:n,body:m()}),f.href=o.href});const r=window.visualViewport;function x(){t.style.setProperty("--vh",`${r?.height||innerHeight}px`),t.style.setProperty("--vtop",`${r?.offsetTop||0}px`)}function h(){x();const e=document.activeElement;e?.matches("#tide-feedback textarea")&&e.scrollIntoView({block:"nearest"})}function k(){t.open&&(t.close(),r?.removeEventListener("resize",h),r?.removeEventListener("scroll",x),window.removeEventListener("resize",h),window.dispatchEvent(new CustomEvent("tide-feedback-close")),g?.isConnected&&g.focus({preventScroll:!0}))}return a("[data-close]").onclick=k,t.oncancel=e=>{e.preventDefault(),k()},t.onkeydown=e=>{if(e.stopPropagation(),e.key==="Escape"&&!e.isComposing)e.preventDefault(),k();else if(e.key==="Tab"){const i=[...t.querySelectorAll("button,select,textarea,a[href]")].filter(v=>v.getClientRects().length),d=i[0],c=i[i.length-1];(e.shiftKey&&e.target===d||!e.shiftKey&&e.target===c)&&(e.preventDefault(),(e.shiftKey?c:d).focus())}},t.onkeyup=e=>e.stopPropagation(),()=>{if(t.open)return;const e=document.getElementById("tide"),i=e.dataset.voyage&&e.dataset.chapter,d=i?y+" · "+i:y;d!==n&&(C.set(n,u.map(c=>c.value)),n=d,u.forEach((c,v)=>{c.value=C.get(n)?.[v]??""})),a("#tide-feedback-title").textContent=i?"試玩回饋 · "+i.split("・").pop():"試玩回饋",g=document.activeElement===document.body?document.getElementById("feedbackButton"):document.activeElement,window.dispatchEvent(new CustomEvent("tide-feedback-open")),b(),x(),r?.addEventListener("resize",h),r?.addEventListener("scroll",x),window.addEventListener("resize",h),t.showModal(),t.scrollTop=0}}let w;window.showFeedback=()=>{w||(w=T()),w()};
