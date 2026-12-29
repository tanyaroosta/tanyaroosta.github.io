/* Basic consent mode: Google is not contacted until a visitor opts in. */
(() => {
  'use strict';
  if (window.trAnalyticsPreferences) return;
  const ID = 'G-FMDFCCXPF8';
  const KEY = 'tr-analytics-consent-v1';
  const DURATION = 180 * 24 * 60 * 60 * 1000;
  const DENIED = {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'};
  let loaded = false;
  let current = read();
  let panel;
  function read() {
    try {
      const saved=JSON.parse(localStorage.getItem(KEY)||'null');
      return saved && ['allow','decline'].includes(saved.choice) && Number.isFinite(saved.when) &&
        Date.now()-saved.when<DURATION ? saved.choice : null;
    } catch (_) { return null; }
  }
  function store(choice) {
    current=choice;
    try { localStorage.setItem(KEY,JSON.stringify({choice,when:Date.now()})); } catch (_) {}
  }
  function safePage() {
    const link = new URL(location.origin+location.pathname);
    // Preserve only the exact, site-generated LinkedIn campaign labels.
    const query = new URLSearchParams(location.search);
    if (query.get('utm_source')==='linkedin' && query.get('utm_medium')==='social' &&
      query.get('utm_campaign')==='ai_systems') {
      link.searchParams.set('utm_source','linkedin');
      link.searchParams.set('utm_medium','social');
      link.searchParams.set('utm_campaign','ai_systems');
    }
    return link.href;
  }
  function safeReferrer() {
    try { const u = new URL(document.referrer); return ['https:','http:'].includes(u.protocol) ? u.origin+'/' : ''; }
    catch (_) { return ''; }
  }
  function enable() {
    if (loaded || current!=='allow') return;
    loaded=true;
    window['ga-disable-'+ID]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',DENIED);
    window.gtag('consent','update',{...DENIED,analytics_storage:'granted'});
    window.gtag('js',new Date());
    window.gtag('config',ID,{
      allow_google_signals:false,
      allow_ad_personalization_signals:false,
      cookie_expires:90*24*60*60,
      cookie_update:false,
      page_location:safePage(),
      page_referrer:safeReferrer(),
      page_title:document.title
    });
    const tag=document.createElement('script');
    tag.async=true;
    tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.append(tag);
  }
  function clearCookies() {
    // Remove only Analytics cookies belonging to this website.
    document.cookie.split(';').map(v=>v.trim().split('=')[0]).filter(n=>n==='_ga'||n==='_ga_'+ID.slice(2)).forEach(n=>{
      const base=n+'=; Max-Age=0; Path=/; SameSite=Lax; Secure';
      document.cookie=base;
      document.cookie=base+'; Domain='+location.hostname;
      document.cookie=base+'; Domain=.'+location.hostname;
    });
  }
  function decide(choice) {
    store(choice);
    if (choice==='allow') enable();
    else {
      window['ga-disable-'+ID]=true;
      clearCookies();
      // Reload without the Google script after withdrawing consent.
      if (loaded) {location.reload(); return;}
    }
    panel.hidden=true;
    updateStatus();
  }
  function updateStatus(){
    document.querySelectorAll('[data-tr-analytics-status]').forEach(x=>{
      x.textContent=current==='allow'?'Analytics allowed':current==='decline'?'Analytics declined':'Analytics not enabled';
    });
  }
  function open() {
    panel.hidden=false;
    panel.querySelector('button').focus();
  }
  function init(){
    const style=document.createElement('style');
    style.textContent=`
      #tr-consent{position:fixed;bottom:16px;right:16px;z-index:10000;width:min(420px,calc(100% - 32px));box-sizing:border-box;background:var(--surface,#fff);color:var(--text,#182735);border:1px solid var(--line,#dce4ea);border-radius:14px;padding:19px;box-shadow:0 10px 42px #102b3840;font:14px/1.5 system-ui,sans-serif}
      #tr-consent[hidden]{display:none!important}
      #tr-consent h2{margin:0 0 7px;font:700 18px/1.3 system-ui,sans-serif;color:inherit}
      #tr-consent p{margin:0 0 13px;color:inherit}
      #tr-consent a,.tr-privacy-links a{color:var(--accent,#176b72);text-decoration:underline}
      .tr-consent-actions{display:flex;gap:8px;flex-wrap:wrap}
      #tr-consent button{font:600 14px/1.3 system-ui,sans-serif;padding:10px 13px;border:1px solid var(--line,#dae3e8);border-radius:8px;cursor:pointer;background:var(--surface,#fff);color:var(--text,#182735);flex:1}
      #tr-consent button[data-choice=allow]{background:#176b72;border-color:#176b72;color:#fff}
      #tr-consent button:focus-visible,.tr-privacy-links button:focus-visible{outline:3px solid #2ca9b2;outline-offset:3px}
      .tr-privacy-links{display:flex;gap:13px;flex-wrap:wrap;align-items:center;font:13px/1.5 system-ui,sans-serif;color:inherit}
      .tr-privacy-links button{background:none;border:0;color:var(--accent,#176b72);text-decoration:underline;cursor:pointer;padding:0;font:inherit}
      .tr-privacy-links a{margin:0!important}
      .page__footer .tr-privacy-links{margin:10px 0}
    `;
    document.head.append(style);
    panel=document.createElement('section');
    panel.id='tr-consent';
    panel.hidden=true;
    panel.setAttribute('role','region');
    panel.setAttribute('aria-labelledby','tr-consent-title');
    panel.innerHTML='<h2 id="tr-consent-title">Optional website analytics</h2><p>Help me understand which AI articles and resources are useful. Google Analytics is off unless you allow it. <a href="/ai/privacy.html">Privacy information</a>.</p><div class="tr-consent-actions"><button data-choice="decline" type="button">Decline analytics</button><button data-choice="allow" type="button">Allow analytics</button></div>';
    panel.querySelectorAll('button[data-choice]').forEach(b=>b.addEventListener('click',()=>decide(b.dataset.choice)));
    panel.addEventListener('keydown',event=>{if(event.key==='Escape'){panel.hidden=true;}});
    document.body.append(panel);
    const links=document.createElement('div');
    links.className='tr-privacy-links';
    links.innerHTML='<a href="/ai/privacy.html">Privacy</a><button type="button">Analytics preferences</button><span data-tr-analytics-status aria-live="polite"></span>';
    links.querySelector('button').addEventListener('click',open);
    const footer=document.querySelector('.footer,.page__footer,footer');
    if(footer)footer.append(links);
    else{links.style.padding='16px';document.body.append(links);}
    document.querySelectorAll('[data-tr-show-preferences]').forEach(b=>b.addEventListener('click',open));
    window.trAnalyticsPreferences={open};
    updateStatus();
    if(current==='allow')enable();
    else{
      window['ga-disable-'+ID]=true;
      clearCookies();
      if(current===null)panel.hidden=false;
    }
    window.addEventListener('storage',event=>{
      if(event.key!==KEY)return;
      const newChoice=read();
      if(newChoice===current)return;
      current=newChoice;
      if(current==='allow'){panel.hidden=true;enable();}
      else if(loaded){window['ga-disable-'+ID]=true;clearCookies();location.reload();}
      else{panel.hidden=current!==null;updateStatus();}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
