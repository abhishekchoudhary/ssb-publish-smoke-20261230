import{i as e}from"./labels.C2750IwM.js";function t(t){let r=e(t.searchLabel||t.searchTitle||`Search`);return`<form role="search" hidden>
    <div class="search-controls">
      <span class="search-icon" aria-hidden="true">${n}</span>
      <input id="visitor-query" name="q" type="search" dir="auto" maxlength="200" autocomplete="off" aria-label="${r}" placeholder="${r}">
      <button aria-label="${e(t.searchButton||`Search`)}">${e(t.searchButton||`⌕`)}</button>
    </div>
    <div class="search-filters"></div>
  </form>
  <p class="search-status" role="status" aria-live="polite"></p>
  <button class="search-suggestion" type="button" hidden></button>
  <ol class="search-results"></ol>
  <button class="search-more" type="button" hidden aria-label="${e(t.searchMore||`Show more`)}">${e(t.searchMore||`+`)}</button>`}var n=`<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>`;export{n,t};