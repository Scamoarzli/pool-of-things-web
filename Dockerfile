# PLATZHALTER – statische Auslieferung der Web-Komponente.
# Später: Build-Stage (z. B. node) + Auslieferung des Bundles.
FROM caddy:2-alpine
ARG APP_VERSION=dev
COPY public/ /srv/
# version.txt erlaubt dem Deploy-Smoke-Test zu prüfen, dass die neue Version live ist.
RUN echo "$APP_VERSION" > /srv/version.txt
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://localhost:8080/version.txt >/dev/null || exit 1
CMD ["caddy", "file-server", "--root", "/srv", "--listen", ":8080"]
