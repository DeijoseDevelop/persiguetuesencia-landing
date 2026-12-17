import{t as e}from"./html-BQcSZQpm.js";import{a as t}from"../entry-client-CL_WLbOF.js";function n({links:n}){let r=t(!1);return e`
    <div class="movil-nav">
      <button
        class="nav-toggle"
        type="button"
        aria-label="Abrir menú"
        aria-expanded=${()=>String(r.value)}
        @click=${()=>r.value=!r.value}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      ${()=>r.value?e`
              <nav class="movil-panel" aria-label="Navegación móvil">
                ${n.map(t=>e`
                    <a href=${t.href} @click=${()=>r.value=!1}>
                      ${t.label}
                    </a>
                  `)}
              </nav>
            `:null}
    </div>
  `}export{n as default};