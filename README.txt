ISAAC.PROD — PORTFOLIO
Isaac Sim | Programmer, Designer, Developer
Static website source and assets

TO VIEW LOCALLY
1. Extract the entire ZIP. Keep the assets folder in the same folder as index.html.
2. Double-click index.html to open it in Chrome or Edge. The 3D models are embedded
   in models.js, so no local HTTP server or internet access is needed.
3. Scroll to Projects and drag the cassette deck or selected tape to rotate it.
   If 3D is unavailable, enable graphics acceleration in browser settings and restart.
   The site shows image fallbacks if the browser does not support WebGL 2.
Optional: use VS Code Live Server, or run python -m http.server 8000 in this folder
and open http://localhost:8000 for a normal local development workflow.

FILES
index.html: Home, Projects, Skills & Experience, About preview, Contact
about.html: Personal About page
shifter.html, sten-logistics.html, neon-courier.html, opfor.html: Project pages
style.css, finish.css: Design and responsive layout
app.js: Bundled interactive 3D cassette player, tape controls, hero motion
models.js: Embedded GLB assets for direct offline viewing
theme.js: Theme and social controls
audio.js: Optional interface sound effects (off by default)
assets/: Images, videos, fonts, GLB models, sound effects, license information

The site is static; no database, API key, npm install or account is required to
run the supplied files.
The resume button is intentionally disabled until the final resume is supplied.
The hosted preview currently has restricted access. Confirm the assessor can
open the published portfolio URL before submission.

Sound source credits: assets/sfx/CREDITS.txt.
Font and Three.js licenses: assets/licenses/.
