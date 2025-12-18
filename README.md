# MedRec Training Portal (Gated Flow)

Pages:
- index.html   (home)
- pre.html     (Pre-Quiz embed)
- training.html (slide deck; gated by pre completion)
- post.html    (Post-Quiz embed; gated by training completion)
- styles.css
- app.js
- SETUP.html

Notes:
- Gating uses localStorage + an unlock link: training.html?pre=done
- After finishing training slides, post is unlocked in that browser.
