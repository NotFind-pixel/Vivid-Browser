(() => {
  const $ = id => document.getElementById(id);
  const STORE = {bookmarks:'vivid_bookmarks_v1',history:'vivid_history_v1'};
  let tabs = [{url:'',title:'New tab',history:[],index:-1}], active=0, privateMode=false;
  const read = key => {try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}};
  const save = (key,val) => {if(!privateMode)localStorage.setItem(key,JSON.stringify(val))};
  const current = () => tabs[active];
  const cleanUrl = raw => {
    let q=raw.trim(); if(!q)return '';
    if(/\s/.test(q)||(!q.includes('.')&&!q.startsWith('http')))return 'https://duckduckgo.com/?q='+encodeURIComponent(q);
    if(!/^https?:\/\//i.test(q))q='https://'+q;
    try{const u=new URL(q);return u.href}catch{return 'https://duckduckgo.com/?q='+encodeURIComponent(raw)}
  };
  const host = url => {try{return new URL(url).hostname.replace(/^www\./,'')}catch{return url}};
  function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2200)}
  function setStatus(s){$('statusText').textContent=s}
  function showHome(){ $('homeScreen').hidden=false;$('webView').hidden=true;$('addressInput').value='';current().url='';current().title='New tab';setStatus('READY');$('progressBar').style.width='0'; }
  function navigate(raw,record=true){
    const url=cleanUrl(raw);if(!url)return;
    const t=current();t.url=url;t.title=host(url);
    if(record){t.history=t.history.slice(0,t.index+1);t.history.push(url);t.index=t.history.length-1}
    $('addressInput').value=url;$('homeScreen').hidden=true;$('webView').hidden=false;$('webPlaceholder').hidden=false;$('siteFrame').hidden=true;
    $('destinationTitle').textContent=host(url);$('destinationText').textContent='Эта веб-версия не является самостоятельным браузерным движком. Некоторые сайты запрещают встраивание — откройте их отдельно.';
    $('progressBar').style.width='25%';setStatus('LOADING');
    $('siteFrame').src=url;
    $('siteFrame').onload=()=>{$('progressBar').style.width='100%';setTimeout(()=>$('progressBar').style.width='0',700);setStatus('CONNECTED');$('webPlaceholder').hidden=true;$('siteFrame').hidden=false};
    $('siteFrame').onerror=()=>{setStatus('EXTERNAL SITE');$('webPlaceholder').hidden=false;$('siteFrame').hidden=true};
    $('tabCount').textContent=tabs.length;
    if(record&&!privateMode){const h=read(STORE.history);h.unshift({url,title:host(url),date:Date.now()});save(STORE.history,h.slice(0,100))}
  }
  function back(){const t=current();if(t.index>0){t.index--;navigate(t.history[t.index],false)}else toast('Нет предыдущей страницы')}
  function forward(){const t=current();if(t.index<t.history.length-1){t.index++;navigate(t.history[t.index],false)}else toast('Нет следующей страницы')}
  function reload(){if(current().url)navigate(current().url,false);else showHome()}
  function openSheet(title,kicker,html){$('sheetTitle').textContent=title;$('sheetKicker').textContent=kicker;$('sheetContent').innerHTML=html;$('overlay').hidden=false}
  function closeSheet(){$('overlay').hidden=true}
  function listSheet(kind){
    const data=read(kind==='bookmarks'?STORE.bookmarks:STORE.history);
    const html=data.length?data.map((x,i)=>`<div class="item-row"><div class="item-main"><strong>${escapeHtml(x.title||host(x.url))}</strong><small>${escapeHtml(x.url)}</small></div><button class="item-action" data-open="${i}" data-kind="${kind}">OPEN</button>${kind==='bookmarks'?`<button class="item-action" data-delete="${i}">×</button>`:''}</div>`).join(''):'<div class="empty-state">Здесь пока пусто</div>';
    openSheet(kind==='bookmarks'?'Bookmarks':'History','YOUR LIBRARY',html);
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function tabsSheet(){
    const html=tabs.map((t,i)=>`<div class="item-row"><div class="item-main"><strong>${escapeHtml(t.title)}</strong><small>${escapeHtml(t.url||'New tab')}</small></div><button class="item-action" data-tab="${i}">SWITCH</button><button class="item-action" data-close-tab="${i}">×</button></div>`).join('');
    openSheet('Tabs','WORKSPACE',html+`<button class="primary-button" id="newTabFromSheet" style="margin-top:18px">＋ New tab</button>`);
  }
  function privacySheet(){
    openSheet('Privacy centre','TRANSPARENCY & CONTROL',`<div class="privacy-card"><span class="privacy-state">● LOCAL-FIRST</span><h3>What VIVID stores</h3><p>Bookmarks and browsing history are stored in this browser on this device. VIVID does not create an account, send analytics, or operate a browsing-history server.</p></div><div class="privacy-card"><h3>What private mode does</h3><p>New visits are not added to VIVID history and temporary tabs disappear when this page is closed. This PWA cannot guarantee deletion of website cookies, cache, downloads, or data stored by websites.</p></div><div class="privacy-card"><h3>What websites can still see</h3><p>Websites you open can receive your IP address and any information you submit. Search queries are sent directly to DuckDuckGo. VIVID does not proxy or anonymize network traffic.</p></div><div class="privacy-card"><h3>Current protection</h3><p>VIVID sends no referrer header when opening embedded pages and loads no third-party analytics or remote fonts. This is not a substitute for a hardened native browser engine.</p></div><button class="primary-button" id="privacyClear">Clear VIVID local data</button>`);
  }
  function menuSheet(){
    openSheet('Control centre','VIVID SETTINGS',`<div class="menu-grid">
      <button class="menu-action" id="togglePrivate">Private mode<small>${privateMode?'Turn off':'Turn on'} private browsing</small></button>
      <button class="menu-action" id="addBookmark">Add bookmark<small>Save current page</small></button>
      <button class="menu-action" id="newTab">New tab<small>Open a fresh workspace</small></button>
      <button class="menu-action" id="clearHistory">Clear history<small>Remove local browsing history</small></button>
      <button class="menu-action" id="installApp">Install VIVID<small>Add to home screen / desktop</small></button>
      <button class="menu-action" id="aboutApp">About VIVID<small>Browser experience 0.1</small></button>
    </div>`);
  }
  function addBookmark(){const t=current();if(!t.url){toast('Сначала откройте сайт');return}const b=read(STORE.bookmarks);if(!b.some(x=>x.url===t.url)){b.unshift({url:t.url,title:t.title});save(STORE.bookmarks,b);toast('Добавлено в закладки')}else toast('Уже в закладках')}
  function newTab(){tabs.push({url:'',title:'New tab',history:[],index:-1});active=tabs.length-1;$('tabCount').textContent=tabs.length;closeSheet();showHome();toast('Новая вкладка')}
  function switchTab(i){active=i;closeSheet();$('tabCount').textContent=tabs.length;if(current().url)navigate(current().url,false);else showHome()}
  function bindSubmit(form,input){$(form).addEventListener('submit',e=>{e.preventDefault();navigate($(input).value);$(input).blur()})}
  bindSubmit('addressForm','addressInput');bindSubmit('heroForm','heroInput');
  $('goButton').onclick=()=>$('addressForm').requestSubmit();
  $('clearAddress').onclick=()=>{$('addressInput').value='';$('addressInput').focus()};
  $('backButton').onclick=back;$('forwardButton').onclick=forward;$('reloadButton').onclick=reload;
  $('homeButton').onclick=showHome;$('backHome').onclick=showHome;
  $('openExternal').onclick=()=>{if(current().url)window.open(current().url,'_blank','noopener,noreferrer')};
  $('bookmarksButton').onclick=()=>listSheet('bookmarks');$('historyButton').onclick=()=>listSheet('history');$('tabsButton').onclick=tabsSheet;$('menuButton').onclick=menuSheet;
  $('closeSheet').onclick=closeSheet;$('overlay').addEventListener('click',e=>{if(e.target===$('overlay'))closeSheet()});
  $('shortcuts').addEventListener('click',e=>{const b=e.target.closest('[data-url]');if(b)navigate(b.dataset.url)});
  $('editShortcuts').onclick=()=>toast('Быстрый доступ: стандартные ссылки можно изменить в app.js');
  $('sheetContent').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.open!==undefined){const kind=b.dataset.kind;const d=read(kind==='bookmarks'?STORE.bookmarks:STORE.history);navigate(d[+b.dataset.open].url);closeSheet()}
    if(b.dataset.delete!==undefined){const d=read(STORE.bookmarks);d.splice(+b.dataset.delete,1);save(STORE.bookmarks,d);listSheet('bookmarks')}
    if(b.dataset.tab!==undefined)switchTab(+b.dataset.tab);
    if(b.dataset.closeTab!==undefined){const i=+b.dataset.closeTab;if(tabs.length===1){tabs[0]={url:'',title:'New tab',history:[],index:-1};switchTab(0)}else{tabs.splice(i,1);if(active>=tabs.length)active=tabs.length-1;switchTab(active)}}
    if(b.id==='newTabFromSheet')newTab();
    if(b.id==='privacyClear'){localStorage.removeItem(STORE.history);localStorage.removeItem(STORE.bookmarks);closeSheet();toast('Локальные данные VIVID удалены')}
    if(b.id==='togglePrivate'){privateMode=!privateMode;$('privateIndicator').hidden=!privateMode;closeSheet();toast(privateMode?'Private mode enabled':'Private mode disabled')}
    if(b.id==='addBookmark'){addBookmark();closeSheet()}
    if(b.id==='newTab')newTab();
    if(b.id==='clearHistory'){localStorage.removeItem(STORE.history);closeSheet();toast('История очищена')}
    if(b.id==='privacyCentre'){privacySheet()}
    if(b.id==='clearAllData'){localStorage.removeItem(STORE.history);localStorage.removeItem(STORE.bookmarks);closeSheet();toast('Локальные данные VIVID удалены')}
    if(b.id==='installApp'){closeSheet();if(deferredPrompt){deferredPrompt.prompt();deferredPrompt=null}else toast('В Safari: Поделиться → На экран «Домой»')}
    if(b.id==='aboutApp'){closeSheet();toast('VIVID Browser 0.1 · VIVID Technologies')}
  });
  let deferredPrompt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e});
  if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='l'){e.preventDefault();$('addressInput').focus();$('addressInput').select()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='t'){e.preventDefault();newTab()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='w'){e.preventDefault();if(tabs.length>1){tabs.splice(active,1);active=Math.max(0,active-1);switchTab(active)}}if(e.key==='Escape')closeSheet()});
  $('tabCount').textContent='1';
})();