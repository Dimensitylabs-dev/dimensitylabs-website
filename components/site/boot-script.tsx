/* Runs before first paint: JS flag and first-visit loader flag (no loader on phones, for load speed). The theme is handled by next-themes. */
const BOOT = `(function(){var r=document.documentElement;r.classList.add('js');try{var m=window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 640px)').matches;if(!sessionStorage.getItem('dimensity-loaded')&&!m)r.classList.add('has-loader')}catch(e){}})();`

export function BootScript() {
  return <script dangerouslySetInnerHTML={{ __html: BOOT }} />
}
