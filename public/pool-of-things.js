// PLATZHALTER-Web-Komponente.
// Zeigt das Prinzip der Einbettung: Jede Website kann einbinden
//
//   <script type="module" src="https://<domain>/pool-of-things.js"></script>
//   <pool-of-things api="https://<domain>/api" tenant="freie-lastenradl"></pool-of-things>
//
// Wird durch die echte Komponente ersetzt, sobald der Frontend-Stack entschieden ist.

class PoolOfThings extends HTMLElement {
  connectedCallback() {
    const api = this.getAttribute("api") || new URL("/api", import.meta.url).href;
    const tenant = this.getAttribute("tenant") || "–";
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>
        :host { display: block; font-family: system-ui, sans-serif; }
        .card { border: 1px solid #ccc; border-radius: 12px; padding: 16px; max-width: 360px; }
        .ok { color: #1a7f37; } .err { color: #c62828; }
        code { font-size: 0.85em; }
      </style>
      <div class="card">
        <strong>Pool of Things</strong> · Tenant <code>${tenant}</code>
        <p id="status">Prüfe Backend …</p>
      </div>`;
    const status = root.getElementById("status");
    fetch(`${api}/health`)
      .then((r) => r.json())
      .then((d) => {
        status.className = d.db === "ok" ? "ok" : "err";
        status.textContent = `Backend: ${d.status}, Datenbank: ${d.db}, Version: ${d.version}`;
      })
      .catch((e) => {
        status.className = "err";
        status.textContent = `Backend nicht erreichbar (${e.message})`;
      });
  }
}

customElements.define("pool-of-things", PoolOfThings);
