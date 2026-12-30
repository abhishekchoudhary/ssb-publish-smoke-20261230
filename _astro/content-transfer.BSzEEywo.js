import{t as e}from"./bytes.CqOkc1kT.js";import{t}from"./elements.En6MJfCp.js";import{a as n,c as r,g as i,h as a,m as o,o as s,r as c,t as l,u}from"./transfer-error.y1EuZjEc.js";import{t as d}from"./download.Sb9uFUDH.js";function f({source:r,mode:f,key:h,slug:g,title:_,folder:v,apply:y,assistant:b}){let x=document.createElement(`dialog`);x.id=`content-transfer-dialog`,x.setAttribute(`aria-labelledby`,`transfer-heading`),x.innerHTML=` <div class="transfer-bar">
      <h2 id="transfer-heading" tabindex="-1"></h2>
      <button type="button" aria-label="Close" class="button small" id="transfer-close">✕</button>
    </div>
    <div class="transfer-tabs" role="group" aria-label="Action">
      <button type="button">Export</button><button type="button">Import</button>
    </div>
    <div class="transfer-panel" id="transfer-scope">
      <div class="transfer-choices" role="group" aria-label="Selection">
        <button type="button" id="transfer-current"></button>
        <button type="button" id="transfer-folder"></button>
      </div>
      <strong id="transfer-title"></strong>
    </div>
    <section class="transfer-panel" data-screen="Export">
      <p>Both formats include writing and settings. Choose ZIP to include linked files.</p>
      <div class="transfer-actions">
        <button class="button primary" id="transfer-zip">Download ZIP</button>
        <button class="button" id="transfer-json">Download JSON</button>
      </div>
    </section>
    <section class="transfer-panel" data-screen="Import">
      <input
        type="file"
        hidden
        accept=".json,.zip"
        id="transfer-file"
        aria-label="SSB content file"
      />
      <button class="button" id="transfer-choose">Choose ZIP or JSON</button>
      <label
        >Or paste JSON<textarea
          id="transfer-text"
          spellcheck="false"
          rows="6"
          placeholder="Paste exported content here"
        ></textarea>
      </label>
      <button class="button primary" id="transfer-read">Review import</button>
    </section>
    <section class="transfer-panel" data-screen="Review">
      <div class="transfer-destination">
        <label
          >Save at<input id="transfer-target" placeholder="Top level" spellcheck="false"
        /></label>
        <button class="button" id="transfer-remap" hidden>Check address</button>
      </div>
      <p id="transfer-moved" hidden>Links inside the writing keep their original addresses.</p>
      <div id="transfer-items"></div>
      <p id="transfer-note"></p>
      <label class="check-label" id="transfer-confirm" hidden
        ><input type="checkbox" /><span id="transfer-consent">Update existing content</span></label
      >
      <div class="transfer-actions">
        <button class="button" id="transfer-back">Back</button>
        <button class="button primary" id="transfer-apply" disabled>Apply changes</button>
      </div>
    </section>
    <p id="transfer-status" role="status" aria-live="polite"></p>`,t(`admin`).append(x);let S=[...x.querySelectorAll(`.transfer-tabs button`)],C=[...x.querySelectorAll(`.transfer-choices button`)],w=t(`transfer-target`,x),T=t(`transfer-confirm`,x).querySelector(`input`),E=t(`transfer-text`,x),D=t(`transfer-file`,x),O=f===`pages`?`page`:`post`,k=r.choices.find(e=>e.key===h),A=!!k&&!(k.draft?.data.trashed??k.entry?.data.trashed);t(`transfer-current`,x).textContent=`This `+O,t(`transfer-current`,x).hidden=!A,t(`transfer-folder`,x).textContent=v?`This folder`:`All pages`,t(`transfer-folder`,x).hidden=f===`posts`;let j=A?`current`:`folder`,M=!1,N,P,F=b?.packet.format===`ssb-site`?b.packet:void 0,I=0;function L(e=``,n=!1){t(`transfer-status`,x).textContent=e,t(`transfer-status`,x).classList.toggle(`transfer-error`,n)}function R(e){L(l(e),!0)}function z(e){I++,L(),j=e;for(let t of C)t.setAttribute(`aria-pressed`,String(t.id===`transfer-${e}`));t(`transfer-title`,x).textContent=e===`folder`?(v?`/`+v+`/`:`All pages`)+` · Includes subfolders and drafts`:_||`Untitled `+O}function B(e){let n=e===`Review`;t(`transfer-heading`,x).textContent=n?`Review changes`:f===`pages`?`Pages`:`Posts`,x.querySelector(`.transfer-tabs`).hidden=n;for(let t of S)t.setAttribute(`aria-pressed`,String(t.textContent===e));for(let t of x.querySelectorAll(`[data-screen]`))t.hidden=t.dataset.screen!==e;t(`transfer-scope`,x).hidden=n||e===`Import`,x.querySelector(`.transfer-choices`).hidden=C.filter(e=>!e.hidden).length<2,z(j),x.scrollTop=0,n&&t(`transfer-heading`,x).focus()}let V=e=>e.trim().replace(/^\/+|\/+$/g,``),H=()=>i(r,j===`folder`?{kind:`folder`,path:v}:{kind:f,path:g},h),U=()=>`ssb-`+((j===`folder`?v:g)||`pages`).replaceAll(`/`,`-`);function W(e,t){e.onclick=async()=>{let n=I,r=()=>x.open&&I===n;e.disabled=!0,L();try{await t(r)}catch(e){r()&&R(e)}finally{e.disabled=!1}}}for(let e of S)e.onclick=()=>B(e.textContent);!A&&f===`posts`&&(S[0].hidden=!0);for(let e of C)e.onclick=()=>z(e.id.slice(9));t(`transfer-close`,x).onclick=()=>x.close(),x.onclose=()=>{window.removeEventListener(`pagehide`,G),x.remove(),b?.close(M)};let G=()=>x.close();window.addEventListener(`pagehide`,G),W(t(`transfer-zip`,x),async t=>{L(`Collecting linked files…`);let n=await c(await u(r,H()));t()&&(d(new Blob([e(n)],{type:`application/zip`}),U()+`.zip`),L())}),W(t(`transfer-json`,x),()=>d(JSON.stringify(H(),null,2),U()+`.json`,`application/json`)),t(`transfer-choose`,x).onclick=()=>D.click(),D.onchange=async()=>{let e=D.files?.[0];if(D.value=``,!e)return;let t=++I;L(`Reading file…`);try{let r=await n(e);x.open&&t===I&&K(r)}catch(e){t===I&&R(e)}},W(t(`transfer-read`,x),()=>K({packet:a(E.value),files:[]}));function K(e){N=e,w.value=e.packet.scope.path,B(`Review`),J()}function q(){I++,P=void 0,L(),t(`transfer-items`,x).replaceChildren(),t(`transfer-note`,x).textContent=``,t(`transfer-confirm`,x).hidden=!0,T.checked=!1,t(`transfer-remap`,x).hidden=!1,t(`transfer-apply`,x).disabled=!0,t(`transfer-moved`,x).hidden=!!F||V(w.value)===N.packet.scope.path}async function J(){q();let e=I;L(`Checking content…`);try{let n=F?await s(r,F):await o(r,N,V(w.value));if(I!==e||!x.open)return;P=n;let i=n.edits.filter(e=>e.previous).length,a=n.panels??[];for(let e of a)t(`transfer-items`,x).append(p(e));for(let e of n.edits)t(`transfer-items`,x).append(m(e,!a.length&&n.edits.length===1));if(F&&n.folders.length){let e=document.createElement(`p`);e.textContent=`New folders · `+n.folders.map(e=>`/`+e+`/`).join(`, `),t(`transfer-items`,x).append(e)}let c=n.files.length,l=a.some(e=>e.draft.mode===`customize`||e.changes.some(e=>/^(Theme|Background|Footer)/.test(e.label)))||n.edits.some(e=>e.draft.data.format===`html`||String(e.draft.data.body).includes(`ssb-html`)||String(e.draft.data.background).includes(`canvas`));t(`transfer-note`,x).textContent=[l?`Check the embedded code before applying.`:``,i?`Updates keep their visibility.`:``,i<n.edits.length?`New items start as drafts.`:``,!F&&n.folders.length?n.folders.length+` new folder`+(n.folders.length===1?``:`s`)+`.`:``,c?c+` new file`+(c===1?``:`s`)+`.`:``].filter(Boolean).join(` `);let u=!!(i||a.length);t(`transfer-confirm`,x).hidden=!u,t(`transfer-apply`,x).disabled=u,t(`transfer-remap`,x).hidden=!0,L(),!n.edits.length&&!n.folders.length&&!a.length&&(L(F?`Already up to date.`:`Already up to date. Change the address to save a copy.`),t(`transfer-apply`,x).disabled=!0)}catch(t){I===e&&R(t)}}w.oninput=q,w.onkeydown=e=>{e.key===`Enter`&&J()},t(`transfer-remap`,x).onclick=J,T.onchange=()=>{t(`transfer-apply`,x).disabled=!P||!T.checked},b&&(t(`transfer-back`,x).textContent=`Back to assistant`),t(`transfer-back`,x).onclick=b?G:()=>{B(`Import`),t(`transfer-choose`,x).focus()},t(`transfer-apply`,x).onclick=()=>{if(P&&(t(`transfer-confirm`,x).hidden||T.checked))try{y(P),M=!0,x.close()}catch(e){R(e)}},F?(x.querySelector(`.transfer-destination`).hidden=!0,t(`transfer-consent`,x).textContent=`I’ve reviewed these changes`,B(`Review`),J()):b?.packet.format===`ssb-content`?K({packet:b.packet,files:[]}):B(A?`Export`:`Import`),x.showModal()}function p(e){let t=document.createElement(`details`),n=document.createElement(`summary`);n.textContent=e.label,t.append(n),t.open=!0;let r=e=>typeof e==`boolean`?e?`On`:`Off`:e===``?`Empty`:typeof e==`object`&&e&&`page`in e?`/`+e.page+`/`:typeof e==`object`?JSON.stringify(e,null,2):String(e);for(let{label:n,before:i,after:a}of e.changes){let e=document.createElement(`p`),o=document.createElement(`pre`);if(e.textContent=n,i!==void 0){let e=document.createElement(`del`);e.textContent=r(i),o.append(e,` → `)}o.append(a===void 0?`Removed`:r(a)),t.append(e,o)}return t}function m({draft:e,previous:t},n){let r=document.createElement(`details`);r.open=n;let i=document.createElement(`summary`),a=document.createElement(`strong`),o=document.createElement(`span`);a.textContent=(t?`Update · `:`Add · `)+e.data.title,o.textContent=String(e.data.slug),i.append(a,o),r.append(i);let s=new Set([`pageMove`,`moveRedirect`,`draft`,`trashed`,`publishedSlug`,`slug`,`body`]),c={showHeader:!0,showFooter:!0,noindex:!1,format:`markdown`},l=t?.data??{},u=Object.entries(e.data).flatMap(([e,n])=>{let r=l[e]??c[e]??``;if(s.has(e)||r===n||!t&&e===`title`)return[];let i=e.replace(/[A-Z]/g,e=>` `+e.toLowerCase());return[i[0].toUpperCase()+i.slice(1)+` · `+(r!==``&&t?r+` → `:``)+(n===``?`Removed`:n)]}),d=document.createElement(`pre`);if(e.data.body!==l.body&&u.push(String(e.data.body||(t?`Body removed`:``))),d.textContent=u.filter(Boolean).join(`

`),d.textContent&&r.append(d),t&&e.data.body!==l.body&&l.body){let e=document.createElement(`details`),t=document.createElement(`summary`),n=document.createElement(`pre`);t.textContent=`Original writing`,n.textContent=String(l.body),e.append(t,n),r.append(e)}return r}export{r as applyImport,f as openTransfer};