* { margin: 0; padding: 0; box-sizing: border-box; }
body { display: flex; min-height: 100vh; background: #f8f9f4; color: #17300f; font-family: "Segoe UI", sans-serif; }
.sidebar { width: 220px; flex-shrink: 0; background: #e8f5d9; padding: 20px 12px; }
.sidebar p { font-size: 13px; margin-bottom: 20px; }
.sidebar button { display: block; width: 100%; text-align: left; background: none; color: #17300f; margin-bottom: 6px; }
.sidebar button.active, .sidebar button:hover { background: #1f6b12; color: white; }
button { border: none; border-radius: 10px; padding: 12px 16px; background: #1f6b12; color: white; font-weight: 600; cursor: pointer; transition: 0.3s; }
main { flex: 1; padding: 24px; min-width: 0; }
.page { display: none; }
.page.show { display: block; }
input, select { display: block; width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ccc; border-radius: 10px; }
form { max-width: 360px; }
.banner { background: linear-gradient(120deg, #dff2c2, #fff3d6); border-radius: 20px; padding: 40px; }
.banner h1 { font-size: 36px; color: #1f6b12; }
.banner p { margin: 10px 0 20px; }
.box, .day { background: white; padding: 16px; margin-top: 14px; border-radius: 14px; box-shadow: 0 4px 12px #0001; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-top: 20px; }
.card { background: white; padding: 18px; border-radius: 16px; text-align: center; box-shadow: 0 4px 12px #0001; transition: 0.3s; }
.card:hover { transform: translateY(-5px); }
.card span { font-size: 56px; }
.card p { margin: 8px 0; }
.card img { width: 100%; height: 130px; object-fit: cover; border-radius: 12px; }
.card details { text-align: left; margin-bottom: 12px; }
progress { width: 100%; height: 24px; margin: 16px 0; accent-color: #0a6cd6; }
@media (max-width: 700px) {
  body { flex-direction: column; }
  .sidebar { width: 100%; }
}

#auth { width: 100%; display: flex; align-items: center; justify-content: center; padding: 20px; background: #e8f5d9; }
#auth .box { width: 100%; max-width: 400px; padding: 30px; text-align: center; }
#auth p { margin-top: 10px; }
body:not(.logged-in) .sidebar, body:not(.logged-in) main, body.logged-in #auth { display: none; }

/* Upgraded theme */
:root { --forest: #1f4d36; --leaf: #3f7d54; --sage: #e3ecdd; --cream: #faf6ee; --clay: #d9774b; --ink: #23312a; }
body { background: var(--cream); color: var(--ink); }
h1, h2 { color: var(--forest); }
.sidebar { background: var(--forest); color: white; position: sticky; top: 0; height: 100vh; overflow-y: auto; }
.sidebar h2 { color: white; }
.sidebar button { color: #e3ecdd; }
.sidebar button.active, .sidebar button:hover { background: var(--clay); color: white; }
button { background: var(--leaf); }
button:hover { filter: brightness(1.1); transform: translateY(-2px); }
input:focus, select:focus, button:focus-visible { outline: 3px solid var(--clay); }
.page.show { animation: rise 0.4s ease; }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
.banner { background: linear-gradient(90deg, rgba(31,77,54,0.95), rgba(31,77,54,0.4)), url("images/salad.jpg") center/cover; color: white; padding: 56px 36px; }
.banner h1 { color: white; }
.banner button { background: var(--clay); }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; margin-top: 16px; }
.stats button { background: white; color: var(--ink); text-align: left; padding: 18px; border-top: 4px solid var(--clay); box-shadow: 0 6px 18px #0000000d; }
.stats b { display: block; margin-top: 8px; font-size: 20px; color: var(--forest); }
.card { border: 1px solid var(--sage); }
.card:hover { box-shadow: 0 12px 26px #1f4d3626; }
.card img { transition: 0.4s; }
.card:hover img { transform: scale(1.04); }
#auth { background: linear-gradient(135deg, var(--forest), var(--leaf)); }
#toast { position: fixed; bottom: 20px; right: 20px; background: var(--forest); color: white; padding: 12px 18px; border-radius: 10px; opacity: 0; pointer-events: none; transition: 0.3s; }
#toast.show { opacity: 1; }
@media (max-width: 700px) {
  .sidebar { position: static; height: auto; display: flex; overflow-x: auto; gap: 6px; }
  .sidebar h2, .sidebar p { display: none; }
  .sidebar button { width: auto; white-space: nowrap; }
}