import{t as e}from"./Mode-Duvv7uFj.js";import{t}from"./VoiceInput-CvaLwtaL.js";import{d as n}from"./main-CyRtwnV3.js";import{i as r,r as i}from"./SymbiosisHandoff-BzNPpw9-.js";var a=class extends e{promptInput=null;activate(){this.renderControl(`
      <div class="field">
        <label class="field-label">Prompt <span style="text-transform:none;letter-spacing:0;">tap mic to speak it</span></label>
        <textarea id="promptInput" rows="6" placeholder="Write a short story..."></textarea>
        <div class="mic-row">
          <button class="mic-btn" id="micBtn" title="Speak your prompt">🎙</button>
          <span class="hint" id="micStatus">Voice input: tap to speak</span>
        </div>
      </div>
      <div class="field">
        <label class="field-label">Style / system tone <span style="text-transform:none; letter-spacing:0; color:var(--ink-faint);">optional</span></label>
        <input type="text" id="textStyle" placeholder="e.g. concise, technical, playful, formal" autocomplete="off">
      </div>
      <details class="adv">
        <summary>Advanced</summary>
        <div class="adv-body">
          <div class="field">
            <label class="field-label">Preferred model</label>
            <select id="textModel">
              <option value="openai">openai (general)</option>
              <option value="mistral">mistral</option>
              <option value="claude">claude</option>
              <option value="deepseek">deepseek</option>
              <option value="qwen-coder">qwen-coder</option>
            </select>
          </div>
          <div class="slider-row">
            <label class="field-label" style="min-width:90px;">Temperature</label>
            <input type="range" id="textTemp" min="0" max="2" step="0.1" value="0.8">
            <span class="slider-val" id="textTempVal">0.8</span>
          </div>
        </div>
      </details>
      ${this.renderPipelineHint(`text`)}
      <!-- MCP Tools sits at the very end of the control panel, immediately
           above Generate (same placement in the Coding tab). It was
           previously tucked into the mic row next to the prompt box, where
           it read as a voice-input control rather than the last optional
           step before running. Same id, same handler, same insert-into-
           prompt behavior — only its position moved. -->
      <button class="ghost-btn" id="mcpToolBtn" type="button" title="Run an MCP tool and insert its result into the prompt above as context" style="width:100%; margin-bottom:8px;">🔌 MCP Tools</button>
      <button class="run-btn" id="runBtn">▸ Generate</button>
    `),this.promptInput=document.getElementById(`promptInput`);let e=document.getElementById(`runBtn`);e&&e.addEventListener(`click`,()=>this.runGuarded(`runBtn`,()=>this.handleGenerate()));let n=document.getElementById(`textTemp`),r=document.getElementById(`textTempVal`);n&&r&&n.addEventListener(`input`,()=>{r.textContent=n.value}),document.getElementById(`mcpToolBtn`)?.addEventListener(`click`,async()=>{let e=await this.openMCPToolPicker();if(e){let t=this.promptInput||document.getElementById(`promptInput`);t&&(t.value=(t.value?t.value+`

`:``)+e)}});let i=document.getElementById(`micBtn`),a=document.getElementById(`micStatus`);i&&t(this.kernel,i,a,e=>{let t=this.promptInput||document.getElementById(`promptInput`);t&&(t.value=(t.value?t.value+` `:``)+e)})}deactivate(){typeof window<`u`&&window.speechSynthesis&&window.speechSynthesis.cancel()}getTitle(){return`Text / Voice Output`}async handleGenerate(){let e=this.promptInput?.value||``;if(!e)return;let t=this.kernel.getWorkflowEngine();this.kernel.getStore();let a=this.outputPanel.querySelector(`.stage`);a&&this.renderLoading(`Generating...`);try{let o={id:`temp-`+Date.now(),name:`Text Generation`,graph:{nodes:[{id:`text1`,type:`text`,label:`Text Generator`,config:{model:document.getElementById(`textModel`)?.value||`openai`,temperature:parseFloat(document.getElementById(`textTemp`)?.value||`0.8`)},inputs:{prompt:e},enabled:!0}],edges:[]},createdAt:Date.now(),updatedAt:Date.now()},s=(await t.execute(o,{prompt:e},(e,t)=>this.appendLog(e,t))).finalOutput||`No output`,c=`text-${Date.now()}`;a&&(a.innerHTML=`
          <div class="result-text">${this.renderMarkdown(s)}</div>
          ${this.renderReadAloudBlock(n(s))}
          ${this.renderSaveBar(c)}
          <div class="studio-quick-actions" style="margin-top:8px;">${i(`Send to Symbiosis`)}</div>`,this.wireReadAloudControls(),this.wireCodeCopyButtons(a),this.wireSaveBar(a,c,`text`,()=>e.slice(0,80),()=>s),r(this.kernel,a,()=>({sourceTab:`Text`,title:e.slice(0,80)||`Text result`,content:s}))),this.kernel.getStore().getActions().addHistoryEntry({mode:`text`,prompt:e,result:s,resultType:`text`})}catch(e){this.renderError(e)}}};export{a as TextMode};