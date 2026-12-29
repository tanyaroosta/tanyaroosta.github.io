(() => {
  const root = document.documentElement;
  try { root.dataset.theme = localStorage.getItem("ai-theme") || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"); } catch (_) {}
  document.querySelector("#theme")?.addEventListener("click", () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("ai-theme",root.dataset.theme) } catch (_) {} });
  const menu=document.querySelector("#nav-toggle"),nav=document.querySelector("#nav");
  menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
  document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href); b.textContent="Copied";setTimeout(()=>b.textContent="Copy link",1800)}catch(_){b.textContent="Copy the URL from your address bar"}}));
  const toc=document.querySelector("#toc");if(toc){const hs=[...document.querySelectorAll(".prose h2")];hs.forEach((h,i)=>{h.id=h.id||h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"-"+(i+1);const a=document.createElement("a");a.href="#"+h.id;a.textContent=h.textContent;toc.append(a)})}
  const filterButtons=document.querySelectorAll("[data-topic-filter]");filterButtons.forEach(b=>b.addEventListener("click",()=>{filterButtons.forEach(c=>c.setAttribute("aria-pressed",String(b===c)));document.querySelectorAll("[data-topic]").forEach(c=>c.hidden=b.dataset.topicFilter!=="all"&&c.dataset.topic!==b.dataset.topicFilter)}));
  const input=document.querySelector("#site-search"), results=document.querySelector("#search-results");
  if(input&&results){fetch("/ai/search-index.json").then(r=>{if(!r.ok)throw Error();return r.json()}).then(items=>{const render=()=>{const words=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);results.replaceChildren();const matches=items.filter(i=>words.every(w=>(i.title+" "+i.description+" "+i.topic).toLowerCase().includes(w)));const status=document.querySelector("#search-status");status.textContent=matches.length+" result"+(matches.length===1?"":"s");for(const i of matches){const a=document.createElement("a");a.className="list-item";a.href=i.url;const h=document.createElement("h3");h.textContent=i.title;const p=document.createElement("p");p.textContent=i.description;a.append(h,p);results.append(a)}};input.addEventListener("input",render);const q=new URLSearchParams(location.search).get("q");if(q)input.value=q;render()}).catch(()=>{document.querySelector("#search-status").textContent="Search is temporarily unavailable. Browse Articles or the Field Guide."})}
})();
document.querySelectorAll("[data-linkedin-copy]").forEach(b=>b.addEventListener("click",async()=>{
  const target=new URL(document.querySelector('link[rel=canonical]').href);
  target.searchParams.set("utm_source","linkedin");
  target.searchParams.set("utm_medium","social");
  target.searchParams.set("utm_campaign","ai_systems");
  try {await navigator.clipboard.writeText(target.href);b.textContent="LinkedIn link copied";setTimeout(()=>b.textContent="Copy LinkedIn link",1800)}catch(_){b.textContent=target.href}
}));
