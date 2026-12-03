# pool-of-things-web – Hinweise für Claude

- Spezifikation: `../pool-of-things-spec` (Quelle der Wahrheit). Features mit `/pot:implement <feature>` umsetzen.
- Die Web-Komponente spricht ausschließlich über die API des Backends (`../pool-of-things-backend`).
  Den API-Vertrag aus `contracts/` des jeweiligen Features verwenden, nicht aus dem Backend-Code ableiten.
- Sie wird in fremde Websites eingebettet: Shadow DOM, keine globalen Styles/Variablen, kleines Bundle,
  `tenant`-Attribut steuert die Organisation, API-URL per Attribut überschreibbar.
- `public/` + `Dockerfile` sind ein **Platzhalter**, bis der Frontend-Stack entschieden ist.
  Das Image muss weiterhin auf Port 8080 ausliefern und `/version.txt` (= `APP_VERSION`) enthalten.
- Lokal mit Backend starten: siehe README (Compose aus `../pool-of-things-backend`).
- Merge auf `main` deployt automatisch auf Produktion.
