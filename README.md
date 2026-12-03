# pool-of-things-web

Die einbettbare Web-Komponente von **Pool of Things**. Jede Website (z. B. eine WordPress-Seite
eines Vereins) kann die Verleih-Oberfläche einbinden:

```html
<script type="module" src="https://app.<domain>/pool-of-things.js"></script>
<pool-of-things tenant="freie-lastenradl"></pool-of-things>
```

Aktuell ein **Platzhalter**, der nur den Backend-Status anzeigt. Der Frontend-Stack wird in
`pool-of-things-spec` entschieden.

## Lokal starten

Zusammen mit Backend und DB (aus dem Backend-Repo):
```bash
cd ../pool-of-things-backend
docker compose -f deploy/compose.yml -f deploy/compose.local.yml --env-file deploy/local.env up --build
open http://localhost:8080
```

Nur die statischen Dateien: `docker build -t pot-web . && docker run -p 8081:8080 pot-web`

## CI/CD

| Ereignis | Workflow | Was passiert |
|---|---|---|
| Pull Request | `ci.yml` | Image bauen, Container starten, Auslieferung prüfen |
| Merge auf `main` | `deploy.yml` | Image `pot-web:<sha>` → GHCR, auf dem Server `deploy.sh web <sha>`, Smoke-Test über `/version.txt` |

Server-Plattform (Caddy, Compose, `deploy.sh`) und die Einrichtung (Secrets, Variablen) sind im
README von `pool-of-things-backend` beschrieben. Dieses Repo braucht dieselben Secrets
(`DEPLOY_HOST`, `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`) und die Variable `SITE_ADDRESS`.
