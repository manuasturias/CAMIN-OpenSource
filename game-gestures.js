// Suppress browser-owned long-press UI on every game surface, including
// dynamically remounted minigames. Never intercept pointer/touch movement,
// click, scrolling, keyboard events or save import/export.
(() => {
 const root = document.getElementById('app');
 if (!root) return;
 const suppressNativeGesture = event => {
  if (root.dataset.screen === 'saves') return;
  const target = event.target;
  const element = target?.nodeType === 1 ? target : target?.parentElement;
  if (element?.closest('input,textarea,select,[contenteditable="true"],[contenteditable="plaintext-only"]')) return;
  if (event.cancelable) event.preventDefault();
 };
 for (const type of ['contextmenu','selectstart','dragstart']) {
  root.addEventListener(type, suppressNativeGesture, {capture:true, passive:false});
 }
})();
