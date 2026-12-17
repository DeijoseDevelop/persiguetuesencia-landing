import{t as e}from"./html-BQcSZQpm.js";import{a as t}from"../entry-client-CL_WLbOF.js";function n({items:n}){let r=t(-1);return e`
    <div class="faq-list">
      ${n.map((t,n)=>e`
          <div class="faq-item">
            <button
              class="faq-q"
              type="button"
              aria-expanded=${()=>String(r.value===n)}
              @click=${()=>r.value=r.value===n?-1:n}
            >
              <span>${t.q}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            ${()=>r.value===n?e`<div class="faq-a"><p>${t.a}</p></div>`:null}
          </div>
        `)}
    </div>
  `}export{n as default};