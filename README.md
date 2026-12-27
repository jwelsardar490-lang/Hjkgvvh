# RA HACK — Static deployment

## Files
- `bot.js` — floating overlay widget injected into the current trading page.
- `assets/ra-hack-logo.jpg` — supplied RA HACK logo.
- `index.html` — static hosting landing page.

## Render setup
1. Upload this folder to a GitHub repository (keep the `assets` folder).
2. In Render choose **New → Static Site** and connect the repository.
3. Build command: leave blank. Publish directory: `.` (repository root).
4. Deploy. Your hosted files will be:
   - `https://YOUR-SITE.onrender.com/bot.js`
   - `https://YOUR-SITE.onrender.com/assets/ra-hack-logo.jpg`

## Bookmarklet
After deployment, replace `YOUR-SITE.onrender.com` with your actual Render hostname.
Create a Chrome bookmark and paste this entire line into its URL field:

javascript:(()=>{const b="https://YOUR-SITE.onrender.com";window.RA_HACK_BASE=b;fetch(b+"/bot.js?v="+Date.now()).then(r=>{if(!r.ok)throw Error("RA HACK load failed");return r.text()}).then(t=>(0,eval)(t)).catch(e=>alert(e.message))})();

Open the Quotex page first, then tap the bookmark. Tap it again to remove the widget.

## Important
This is a visual/demo widget only. The CALL/PUT result is randomly simulated after the animation; it does not read prices, analyze a market, or provide real trading signals. The selected timeframe is displayed in the simulation message only.
