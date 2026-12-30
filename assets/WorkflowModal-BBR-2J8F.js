const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MathRenderer-DtrgguwI.js","assets/rolldown-runtime-9C0vUP4u.js","assets/main-CyRtwnV3.js","assets/main-D9Ne1BWb.css","assets/DocxExporter-5GD6o0Fs.js","assets/RenderMarkdown-BQA-loZb.js","assets/MarkdownBlocks-8Awqw2di.js","assets/PdfExporter-CnfgfVYm.js","assets/MarkdownToHtml-C-qhO9J9.js"])))=>i.map(i=>d[i]);
import{t as e}from"./nodeInputKeys-CcbQRclJ.js";import{t}from"./MarkdownToHtml-C-qhO9J9.js";import{n}from"./RenderMarkdown-BQA-loZb.js";import{h as r}from"./main-CyRtwnV3.js";var i=[{type:`text`,label:`Text`},{type:`image`,label:`Image`},{type:`video`,label:`Video`},{type:`speech`,label:`Speech (TTS)`,configFields:[{key:`voice`,label:`Voice`,placeholder:`alloy`}]},{type:`music`,label:`Music`},{type:`coding`,label:`Coding`,configFields:[{key:`language`,label:`Language`,placeholder:`JavaScript`}]},{type:`research`,label:`Research (academic papers)`},{type:`agents`,label:`Agent (general task)`},{type:`gamegen`,label:`Game`}],a=class{kernel;steps=[];isBusy=!1;constructor(e){this.kernel=e}open(){this.ensureDom(),this.steps.length===0&&this.addStep(`text`),this.renderSteps(),document.getElementById(`workflowModal`)?.classList.add(`open`)}close(){document.getElementById(`workflowModal`)?.classList.remove(`open`)}ensureDom(){if(document.getElementById(`workflowModal`))return;let e=document.createElement(`div`);e.className=`modal-backdrop`,e.id=`workflowModal`,e.innerHTML=`
      <div class="modal" style="max-width:640px;">
        <button class="modal-close" id="closeWorkflow">×</button>
        <h3>Workflow</h3>
        <p class="hint">Chain steps together — each step's output feeds directly into the next one's input. Example: Research → Text (summarize the findings) → Speech (narrate the summary).</p>
        <div class="field">
          <label class="field-label">Starting input</label>
          <textarea id="wfSeedInput" rows="2" placeholder="e.g. Recent advances in quantum error correction"></textarea>
        </div>
        <div id="wfStepsList" style="display:flex; flex-direction:column; gap:10px; margin:12px 0;"></div>
        <button class="ghost-btn" id="wfAddStepBtn" style="width:100%;">+ Add step</button>
        <div class="divider"></div>
        <button class="run-btn" id="wfRunBtn">▸ Run Workflow</button>
        <div id="wfOutput" style="margin-top:14px; display:flex; flex-direction:column; gap:10px;"></div>
      </div>
    `,document.body.appendChild(e),e.querySelector(`#closeWorkflow`)?.addEventListener(`click`,()=>this.close()),e.addEventListener(`click`,t=>{t.target===e&&this.close()}),e.querySelector(`#wfAddStepBtn`)?.addEventListener(`click`,()=>{this.addStep(`text`),this.renderSteps()}),e.querySelector(`#wfRunBtn`)?.addEventListener(`click`,()=>this.runWorkflowGuarded())}addStep(e){this.steps.push({id:`step`+Date.now()+Math.random().toString(36).slice(2,5),type:e,config:{}})}renderSteps(){let e=document.getElementById(`wfStepsList`);e&&(e.innerHTML=``,this.steps.forEach((t,r)=>{let a=i.find(e=>e.type===t.type),o=document.createElement(`div`);o.className=`provider-row`,o.innerHTML=`
        <div class="provider-row-top">
          <span class="provider-name">Step ${r+1}${r===0?` <span class="provider-meta">(uses Starting input)</span>`:` <span class="provider-meta">(uses previous step's output)</span>`}</span>
          ${this.steps.length>1?`<button class="ghost-btn small" data-action="remove">Remove</button>`:``}
        </div>
        <select data-action="type">
          ${i.map(e=>`<option value="${e.type}" ${e.type===t.type?`selected`:``}>${e.label}</option>`).join(``)}
        </select>
        <div class="step-config-fields"></div>
      `;let s=o.querySelector(`.step-config-fields`);s.innerHTML=(a.configFields||[]).map(e=>`
          <input type="text" data-config-key="${e.key}" placeholder="${e.label}${e.placeholder?` (e.g. `+e.placeholder+`)`:``}" value="${n(t.config[e.key]||``)}" style="margin-top:6px;">
        `).join(``),s.querySelectorAll(`[data-config-key]`).forEach(e=>{e.addEventListener(`change`,()=>{let n=e.dataset.configKey;t.config[n]=e.value})}),o.querySelector(`[data-action="type"]`)?.addEventListener(`change`,e=>{t.type=e.target.value,t.config={},this.renderSteps()}),o.querySelector(`[data-action="remove"]`)?.addEventListener(`click`,()=>{this.steps=this.steps.filter(e=>e.id!==t.id),this.renderSteps()}),e.appendChild(o)}))}async runWorkflowGuarded(){if(this.isBusy)return;this.isBusy=!0;let e=document.getElementById(`wfRunBtn`),t=e?.textContent??``;e&&(e.disabled=!0,e.textContent=`Working…`);try{await this.runWorkflow()}finally{this.isBusy=!1,e&&(e.disabled=!1,e.textContent=t)}}async runWorkflow(){let r=document.getElementById(`wfSeedInput`)?.value.trim();if(!r){alert(`Enter a starting input.`);return}let a=document.getElementById(`wfOutput`);a&&(a.innerHTML=`<div class="spinner"></div><div class="empty-text">Running workflow…</div>`);let o=this.steps.map((t,n)=>{let a=i.find(e=>e.type===t.type),o=n===0?r:`\${${this.steps[n-1].id}}`,s=e[t.type]||`prompt`;return{id:t.id,type:t.type,label:a.label,config:t.config,inputs:{[s]:o},enabled:!0}}),s=this.steps.slice(1).map((e,t)=>({from:this.steps[t].id,to:e.id})),c={id:`wf-`+Date.now(),name:`Custom Workflow`,graph:{nodes:o,edges:s},createdAt:Date.now(),updatedAt:Date.now()};try{let e=await this.kernel.getWorkflowEngine().execute(c,{prompt:r});a&&(a.innerHTML=e.nodeResults.map((a,o)=>{let s=i.find(e=>e.type===this.steps[o]?.type),c=a.output,l;if(a.status===`failed`)l=`<span style="color:var(--rust);">Failed: ${n(a.error||`unknown error`)}</span>`;else if(c===`__BROWSER_TTS_PENDING__`){let t=String(o===0?r:e.nodeResults[o-1]?.output??a.output??``);l=`<div class="result-media"><div class="audio-controls">
              <button type="button" class="ghost-btn wf-speak-btn" data-speak="${encodeURIComponent(t)}">▶ Play (browser voice)</button>
              <button type="button" class="ghost-btn wf-speak-stop">⏹ Stop</button>
            </div><div class="hint">🔊 No downloadable audio file — plays live via your browser's built-in voice.</div></div>`}else l=typeof c==`string`&&c.startsWith(`blob:`)?s?.type===`image`?`<img src="${c}" style="max-height:160px; border-radius:var(--radius);">`:`<audio src="${c}" controls></audio>`:c&&typeof c==`object`&&c.url?`<video src="${c.url}" controls style="max-height:200px;"></video>`:`<div class="result-text">${t(``,String(c??``))}</div>`;return`<div><p class="field-label">Step ${o+1} — ${s?.label||a.nodeId}</p>${l}</div>`}).join(``)+`
          <div class="save-bar" style="margin-top:8px; display:flex; gap:6px; align-items:center;">
            <button type="button" class="ghost-btn small" data-wf-save="docx">Word</button>
            <button type="button" class="ghost-btn small" data-wf-save="pdf">PDF</button>
          </div>`,typeof window<`u`&&window.speechSynthesis&&(a.querySelectorAll(`.wf-speak-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=decodeURIComponent(e.dataset.speak||``);t&&(window.speechSynthesis.cancel(),window.speechSynthesis.speak(new SpeechSynthesisUtterance(t)))})}),a.querySelectorAll(`.wf-speak-stop`).forEach(e=>{e.addEventListener(`click`,()=>window.speechSynthesis.cancel())})),this.wireWorkflowSaveButtons(a,r,e.nodeResults),this.renderWorkflowMath(a)),this.kernel.getStore().getActions().addHistoryEntry({mode:`workflow`,prompt:r,result:e.finalOutput,resultType:`other`})}catch(e){a&&(a.innerHTML=`<div class="empty-glyph" style="color:var(--rust);">!</div><div class="empty-text">Error: ${n(e?.message??String(e))}</div>`)}}async renderWorkflowMath(e){if(!e.querySelector(`[data-latex]`))return;let{renderMathElements:t}=await r(async()=>{let{renderMathElements:e}=await import(`./MathRenderer-DtrgguwI.js`).then(e=>e.t);return{renderMathElements:e}},__vite__mapDeps([0,1,2,3]));await t(e)}wireWorkflowSaveButtons(e,t,n){let i=e.querySelector(`[data-wf-save="docx"]`),a=e.querySelector(`[data-wf-save="pdf"]`);i?.addEventListener(`click`,async()=>{if(i.disabled)return;i.disabled=!0;let e=i.textContent;i.textContent=`Word…`;try{let e=await this.buildWorkflowReportMarkdown(t,n),{exportTextToDocx:i}=await r(async()=>{let{exportTextToDocx:e}=await import(`./DocxExporter-5GD6o0Fs.js`).then(e=>e.t);return{exportTextToDocx:e}},__vite__mapDeps([4,1,5,2,3,6])),a=await i(`Workflow Result`,e);this.downloadBlob(a,`workflow-result-${Date.now()}.docx`)}catch(e){alert(`Couldn't create Word document: ${e?.message||e}`)}finally{i.disabled=!1,i.textContent=e}}),a?.addEventListener(`click`,async()=>{if(a.disabled)return;a.disabled=!0;let e=a.textContent;a.textContent=`PDF…`;try{let e=await this.buildWorkflowReportMarkdown(t,n),{exportTextToPdf:i}=await r(async()=>{let{exportTextToPdf:e}=await import(`./PdfExporter-CnfgfVYm.js`).then(e=>e.t);return{exportTextToPdf:e}},__vite__mapDeps([7,1,8,5,2,3,6,0])),a=await i(`Workflow Result`,e);this.downloadBlob(a,`workflow-result-${Date.now()}.pdf`)}catch(e){alert(`Couldn't create PDF: ${e?.message||e}`)}finally{a.disabled=!1,a.textContent=e}})}async buildWorkflowReportMarkdown(e,t){let n=`## Starting Input

${e}

`;for(let e=0;e<t.length;e++){let r=t[e],a=i.find(t=>t.type===this.steps[e]?.type),o=a?.label||r.nodeId;n+=`## Step ${e+1} — ${o}

`;let s=r.output;if(r.status===`failed`)n+=`**Failed:** ${r.error||`unknown error`}

`;else if(s===`__BROWSER_TTS_PENDING__`)n+=`_Spoken live via the browser's built-in voice — no downloadable audio file for this step._

`;else if(typeof s==`string`&&s.startsWith(`blob:`)){if(a?.type===`image`){let e=await this.blobUrlToDataUrl(s);n+=e?`![${o}](${e})

`:`_Image generated for this step — couldn't be embedded in the document._

`}else n+=`_Audio generated for this step — audio can't be embedded in a Word/PDF document; download it from the app._

`}else s&&typeof s==`object`&&s.url?n+=`_Video generated for this step — video can't be embedded in a Word/PDF document; download it from the app._

`:n+=`${String(s??``)}

`}return n}async blobUrlToDataUrl(e){try{let t=await(await fetch(e)).blob();return await new Promise((e,n)=>{let r=new FileReader;r.onload=()=>e(r.result),r.onerror=()=>n(r.error||Error(`Failed to read blob.`)),r.readAsDataURL(t)})}catch{return null}}downloadBlob(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),URL.revokeObjectURL(n)}};export{a as WorkflowModal};