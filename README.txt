ISAAC.PROD — v1.1.6 preview (usability and stability)
Isaac Sim | Programmer, Designer, Developer

This is a separate working copy based on the latest uploaded source. The ICA
release and GitHub Pages live site have not been changed.

LOCAL PREVIEW
1. Extract the complete ZIP. Keep assets next to index.html.
2. For a deployment-like test, open the folder in VS Code Live Server, or run
   python -m http.server 8000 and open http://localhost:8000.
3. Double-clicking index.html also works: embedded models.js is loaded only
   when Projects is in view. With no WebGL, image previews remain usable.
4. The browser must support WebGL 2 to rotate actual 3D models.

WHAT CHANGED
- STEN and OPFOR list thumbnails now start straight-on, matching the other tapes.
- Clean Japanese outlines retained on five homepage headings, with outlines reduced about 15%. Contact uses its original small inline Japanese label.
- Local transparent heading images avoid CSS mask failures on file:// previews.
- STEN uses a darker translucent shell and window in the interactive viewer.
- STEN and OPFOR use fresh GLB-based fallback renders and matching list thumbnails.
- Résumé moved under Skills, with Education and Experience links retained.
- Matching front/right/left stills rendered from the same interactive deck GLB.
- Live fallback readout aligned to each preview angle.
- Saved theme restored before the first paint on every page, including history navigation.
- Sound toggle next to the theme control, retaining the saved preference.
- Simplified project viewer with direct Open project link and reset view.
- Separate standalone sections in order: Skills, Education, Experience; course emphasised in About.
- Original translucent cassette materials restored; newly rendered white SHIFTER
  preview and theme-dependent glow for contrast.
- Live PLAY / TAPE project readout on the actual 3D deck plus Profile header link.
- Restored longer insertion: live 3D flight and physical mesh movement into the
  deck slot when both models are available; original 900 ms PowerPoint-style image animation otherwise.
  Reduced-motion skips animation.
- On hosted pages, lazy GLB loading instead of the 25 MB embedded models.js.
- Model failures clear the cache and retry once; explicit Retry 3D control.
- WebGL context loss restores image previews and attempts recovery on restore.
- Pointer handling prevents native image drags and supports limited 2D tilt.
- Page-history lifecycle resets temporary navigation state and releases
  renderers when the page is not retained in back/forward cache.
- Existing project pages, media, resume PDF, social links and brand preserved.

BEFORE PUBLISHING
Keep the current ICA version intact (tag/branch or backup). Test this candidate
locally on your machine. See V1.1_TEST_CHECKLIST.txt for browser checks.
The candidate has not been pushed. Do not copy the .git folder from any ZIP.
All original assets are retained; matching deck and cassette preview renders have been added.

Sound credits: assets/sfx/CREDITS.txt.
Font and Three.js licenses: assets/licenses/.
