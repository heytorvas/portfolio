export const THEME_STORAGE_KEY = "hv-theme";

export const themeBootScript = `(function(){try{var dark=localStorage.getItem("${THEME_STORAGE_KEY}")==="dark";if(dark)document.documentElement.classList.add("dark");var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",dark?"#26272C":"#E8E6E1");}catch(e){}})();`;
