// script.part1.js — الجزء الأول من script.js (الصق هذا أولاً)
// يحتوي إعدادات، توليد صور افتراضية، إدارة الواجهة الأولية، تدرجات، خطوط، رفع خطوط وتخزين محلي

// ---- DOM ----
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const sidebar = document.getElementById('sidebar');

const openAdmin = document.getElementById('openAdmin');
const adminPanel = document.getElementById('adminPanel');
const closeAdmin = document.getElementById('closeAdmin');

const adminLoginModal = document.getElementById('adminLoginModal');
const adminPassInput = document.getElementById('adminPassInput');
const loginAdminBtn = document.getElementById('loginAdminBtn');
const cancelLoginBtn = document.getElementById('cancelLoginBtn');

const navButtons = document.querySelectorAll('.side-nav button[data-section]');
const sections = document.querySelectorAll('.section');

const gradientGallery = document.getElementById('gradientGallery');
const fontSelect = document.getElementById('fontSelect');
const globalFontSelect = document.getElementById('globalFontSelect');
const fancyFontSelect = document.getElementById('fancyFontSelect');

const searchM = document.getElementById('searchM');
const mkhatootList = document.getElementById('mkhatootList');
const makhtotGallery = document.getElementById('makhtotGallery');
const popularNamesSelect = document.getElementById('popularNamesSelect');

const tlebisUpload = document.getElementById('tlebisUpload');
const addTlebisBtn = document.getElementById('addTlebisBtn');
const tlebisList = document.getElementById('tlebisList');

const aslUpload = document.getElementById('aslUpload');
const addAslBtn = document.getElementById('addAslBtn');
const aslList = document.getElementById('aslList');

const mkhtUpload = document.getElementById('mkhtUpload');
const addMkhtBtn = document.getElementById('addMkhtBtn');
const mkhtList = document.getElementById('mkhtList');

const toggleFonts = document.getElementById('toggleFonts');
const fontsPanel = document.getElementById('fontsPanel');
const toggleTlebis = document.getElementById('toggleTlebis');
const tlebisPanel = document.getElementById('tlebisPanel');
const toggleASL = document.getElementById('toggleASL');
const aslPanel = document.getElementById('aslPanel');
const toggleMkht = document.getElementById('toggleMkht');
const mkhtPanel = document.getElementById('mkhtPanel');

const themeColor = document.getElementById('themeColor');
const themePreset = document.getElementById('themePreset');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const restoreDefaultsBtn = document.getElementById('restoreDefaultsBtn');
const exportConfigBtn = document.getElementById('exportConfigBtn');

const adminNewPass = document.getElementById('adminNewPass');
const changePassBtn = document.getElementById('changePassBtn');

const imagePicker = document.getElementById('imagePicker');
const imagePickerList = document.getElementById('imagePickerList');
const aslPicker = document.getElementById('aslPicker');
const aslPickerList = document.getElementById('aslPickerList');
const fontColorStyle = document.getElementById('fontColorStyle');
const textFontInput = document.getElementById('textFontInput');
const fontPreview = document.getElementById('fontPreview');
const previewFontBtn = document.getElementById('previewFontBtn');
const saveFontImageBtn = document.getElementById('saveFontImageBtn');

const decorStyleSelect = document.getElementById('decorStyleSelect');
const nameInput = document.getElementById('nameInput');
const generateDecorBtn = document.getElementById('generateDecorBtn');
const clearDecorBtn = document.getElementById('clearDecorBtn');
const decorResults = document.getElementById('decorResults');

const makhtotGalleryEl = document.getElementById('makhtotGallery');

// ---- state & defaults ----
let adminPassword = localStorage.getItem('adminPass') || '1234';
let selectedGradientIdx = parseInt(localStorage.getItem('selectedGradientIdx')||'0',10) || 0;
let savedTlebis = JSON.parse(localStorage.getItem('tlebis')||'[]');
let savedASL = JSON.parse(localStorage.getItem('asl')||'[]');
let savedMkht = JSON.parse(localStorage.getItem('mkht')||'[]');
let selectedTlebisIndex = 0;
let selectedASLIndex = 0;

// ---- safety small helper ----
function safeAdd(el, ev, fn){
  if(el) el.addEventListener(ev, fn);
}

// ---- generate small default images for pickers if none ----
function createDefaultDataImages(){
  if(!Array.isArray(savedTlebis)) savedTlebis = [];
  if(!Array.isArray(savedASL)) savedASL = [];
  if(savedTlebis.length === 0){
    const combos = [['#d4af37','#7a3ff2'],['#e6e6e6','#c0c0c0'],['#7f00ff','#e100ff'],['#00c6ff','#0072ff']];
    for(let i=0;i<4;i++){
      const c = document.createElement('canvas'); c.width=800; c.height=400;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0,0,800,0);
      g.addColorStop(0, combos[i%combos.length][0]); g.addColorStop(1, combos[i%combos.length][1]);
      ctx.fillStyle = g; ctx.fillRect(0,0,800,400);
      ctx.fillStyle = 'rgba(255,255,255,0.06)'; for(let k=0;k<120;k++){ ctx.fillRect(Math.random()*800,Math.random()*400,2,2); }
      savedTlebis.push(c.toDataURL('image/png'));
    }
    localStorage.setItem('tlebis', JSON.stringify(savedTlebis));
  }
  if(savedASL.length === 0){
    const combos2 = [['#fff7d1','#f2e4ff'],['#fbd3e9','#bb377d'],['#4568dc','#b06ab3'],['#ff9966','#ff5e62']];
    for(let i=0;i<6;i++){
      const c = document.createElement('canvas'); c.width=400; c.height=200;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0,0,400,0);
      g.addColorStop(0, combos2[i%combos2.length][0]); g.addColorStop(1, combos2[i%combos2.length][1]);
      ctx.fillStyle = g; ctx.fillRect(0,0,400,200);
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.font='28px Reem Kufi'; ctx.fillText('ASL',140,110);
      savedASL.push(c.toDataURL('image/png'));
    }
    localStorage.setItem('asl', JSON.stringify(savedASL));
  }
}
createDefaultDataImages();

// ---- sidebar toggles ----
safeAdd(openMenu,'click',()=>{
  sidebar.classList.toggle('active');
  sidebar.setAttribute('aria-hidden', !sidebar.classList.contains('active'));
});
safeAdd(closeMenu,'click',()=>{
  sidebar.classList.remove('active');
  sidebar.setAttribute('aria-hidden', true);
});
navButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const id = btn.getAttribute('data-section');
    if(!id) return;
    sections.forEach(s=>s.classList.remove('active'));
    const el = document.getElementById(id);
    if(el) el.classList.add('active');
    sidebar.classList.remove('active');
    window.scrollTo({top:0,behavior:'smooth'});
  });
});

// ---- admin login / panel ----
safeAdd(openAdmin,'click', ()=>{
  adminLoginModal.style.display='flex';
  adminLoginModal.setAttribute('aria-hidden','false');
  adminPassInput.value='';
  adminPassInput.focus();
});
safeAdd(cancelLoginBtn,'click', ()=> {
  adminLoginModal.style.display='none';
  adminLoginModal.setAttribute('aria-hidden','true');
});
safeAdd(loginAdminBtn,'click', ()=>{
  const v = (adminPassInput.value||'').trim();
  if(!v) return alert('ادخل كلمة المرور');
  if(v === adminPassword){
    adminLoginModal.style.display='none';
    adminLoginModal.setAttribute('aria-hidden','true');
    adminPanel.classList.add('active');
    adminPanel.setAttribute('aria-hidden','false');
  } else alert('كلمة المرور غير صحيحة');
});
safeAdd(closeAdmin,'click', ()=> {
  adminPanel.classList.remove('active');
  adminPanel.setAttribute('aria-hidden','true');
});
safeAdd(changePassBtn,'click', ()=>{
  const v = (adminNewPass.value||'').trim();
  if(!v) return alert('ادخل كلمة مرور جديدة');
  adminPassword = v; localStorage.setItem('adminPass', adminPassword); adminNewPass.value=''; showToast('تم تحديث كلمة المرور');
});

// ---- accordion toggles in admin ----
safeAdd(toggleFonts,'click', ()=> fontsPanel.classList.toggle('panel-hidden'));
safeAdd(toggleTlebis,'click', ()=> tlebisPanel.classList.toggle('panel-hidden'));
safeAdd(toggleASL,'click', ()=> aslPanel.classList.toggle('panel-hidden'));
safeAdd(toggleMkht,'click', ()=> mkhtPanel.classList.toggle('panel-hidden'));

// ---- gradients palette ----
const gradients = [
  ['#d4af37','#7a3ff2'],['#ffb347','#ffcc33'],['#f7971e','#ffd200'],
  ['#8e2de2','#4a00e0'],['#fc5c7d','#6a82fb'],['#43cea2','#185a9d'],
  ['#f953c6','#b91d73'],['#00c6ff','#0072ff'],['#f12711','#f5af19'],
  ['#56ab2f','#a8e063'],['#614385','#516395'],['#eecda3','#ef629f'],
  ['#2193b0','#6dd5ed'],['#cc2b5e','#753a88'],['#42275a','#734b6d'],
  ['#141e30','#243b55'],['#ff512f','#dd2476'],['#00b09b','#96c93d'],
  ['#ff9966','#ff5e62'],['#20002c','#cbb4d4'],['#ffefba','#ffffff'],
  ['#2C3E50','#4CA1AF'],['#de6161','#2657eb'],['#FBD3E9','#BB377D'],
  ['#606c88','#3f4c6b'],['#e96443','#904e95'],['#C6FFDD','#FBD786'],
  ['#B24592','#F15F79'],['#4568DC','#B06AB3'],['#fffc00','#ffffff']
];

function renderGradientGallery(){
  if(!gradientGallery) return;
  gradientGallery.innerHTML = '';
  gradients.forEach((g, idx)=>{
    const el = document.createElement('div');
    el.className = 'gradient-swatch';
    el.style.background = `linear-gradient(90deg, ${g[0]}, ${g[1]})`;
    el.title = `خيار ${idx+1}`;
    el.addEventListener('click', ()=> {
      document.documentElement.style.setProperty('--gold', g[0]);
      document.documentElement.style.setProperty('--violet', g[1]);
      selectedGradientIdx = idx;
      localStorage.setItem('selectedGradientIdx', idx);
      showToast('تم تغيير التدرج');
      updateFontPreviewLive();
    });
    gradientGallery.appendChild(el);
  });
}
renderGradientGallery();
window._ZKH_GRADIENTS = gradients;

// ---- fonts list (default & rendering) ----
const fontsList = [
  {name:'Cairo', family:"'Cairo', sans-serif"},
  {name:'Reem Kufi', family:"'Reem Kufi', sans-serif"},
  {name:'Amiri', family:"'Amiri', serif"},
  {name:'Tajawal', family:"'Tajawal', sans-serif"},
  {name:'Lateef', family:"'Lateef', serif"}
];

function renderFontOptions(){
  if(!fontSelect || !globalFontSelect) return;
  fontSelect.innerHTML = '';
  globalFontSelect.innerHTML = '';
  fontsList.forEach(f=>{
    const o1 = document.createElement('option'); o1.value = f.family; o1.textContent = f.name; fontSelect.appendChild(o1);
    const o2 = document.createElement('option'); o2.value = f.family; o2.textContent = f.name; globalFontSelect.appendChild(o2);
  });
}
renderFontOptions();

safeAdd(globalFontSelect,'change', e => {
  document.body.style.fontFamily = e.target.value;
  showToast('تم تغيير الخط العام');
});

// ---- add custom font (inline @font-face) ----
const fontUploadInput = document.getElementById('fontUpload');
const addFontBtnEl = document.getElementById('addFontBtn');
if(addFontBtnEl) addFontBtnEl.addEventListener('click', ()=>{
  if(!fontUploadInput || !fontUploadInput.files[0]) return alert('اختر ملف خط');
  const f = fontUploadInput.files[0];
  const name = f.name.split('.')[0].replace(/\s+/g,'_');
  const reader = new FileReader();
  reader.onload = ()=> {
    const url = reader.result;
    const style = document.createElement('style');
    style.innerHTML = `@font-face{font-family:'${name}';src:url(${url});}`;
    document.head.appendChild(style);
    const opt = document.createElement('option'); opt.value = name; opt.textContent = name; fontSelect.appendChild(opt);
    const opt2 = document.createElement('option'); opt2.value = name; opt2.textContent = name; globalFontSelect.appendChild(opt2);
    showToast('تم إضافة الخط');
  };
  reader.readAsDataURL(f);
});

// ---- popular names ----
const popularNames = [
"محمد","أحمد","علي","حسن","حسين","يوسف","عبدالله","إبراهيم","خالد","سعود","سالم","ناصر","ماهر","رامي","عمر","زيد",
"فهد","سليمان","عبدالرحمن","عماد","مهند","عمرو","يزن","لؤي","رائد","سامي","طارق","مصطفى","زياد","باسل","طلال",
"وليد","سعيد","مروان","جهاد","رشيد","أنس","إيهاب","كريم","شريف","نواف","صالح","مأمون","جمال","هشام","مؤمن","وسام",
"رامز","ساهر","قيس","أنور","صابر","بشير","غسان","جابر","فارس","بدر","ريان","رياض","معتصم","بشار","خليل","عدنان","يحيى",
"ماجد","سلمان","سيف","نادر","عباس","توفيق","حسان","حازم","شاهر","مهدي","قاسم","نزار","حاتم","جلال","فادي","فؤاد","كمال",
"عدي","نايف","فراس","ولاء","هلال","أماني","هند","لانا","تالا","صبا","نوران","ليان","جواهر","رغد","غادة","رؤى","ميادة",
"ندى","رانيا","هناء","شيرين","إيمان","بلال","أكرم","مؤيد","مجد","حمزة","سعد","براء","وضاح","شادي","خيري","جواد","مؤنس",
"مهند","معز","أدهم","آدم","سليم","ليلى","نور","سارة","مريم","هدى","لمى","رنا","ريما","فاطمة","خديجة","آية","هبة","دانية",
"جنى","ميساء","شهد","جود","مي","جويل","ملك","صفاء","سمية","عائشة","رحمة","سلمى","نادية","منى","لبنى","ابتسام","عزة","عبير",
"ريان","رياض","نوافين","صهيب"
];

function populatePopularNames(){
  if(!popularNamesSelect) return;
  popularNamesSelect.innerHTML = '<option value="">أسماء مشهورة — اختر لملئ الحقل</option>';
  popularNames.forEach(n=>{
    const o = document.createElement('option'); o.value = n; o.textContent = n; popularNamesSelect.appendChild(o);
  });
}
populatePopularNames();
safeAdd(popularNamesSelect,'change', e=> { if(e.target.value) searchM.value = e.target.value; });

// ---- mkhatoots generation placeholders ----
let mkhatoots = [];
function prepareMkhatoots(){
  if(mkhatoots.length) return;
  const pool = [];
  while(pool.length < 220) pool.push(...popularNames);
  pool.slice(0,220).forEach((n,i)=>{
    const c = generateMakhtotImage(n, 800, 400, { gradientIdx: selectedGradientIdx });
    mkhatoots.push({ title: n, src: c.toDataURL('image/png') });
  });
}
prepareMkhatoots();

function renderMkhatoots(list, container){
  if(!container) return;
  container.innerHTML = '';
  list.forEach(item=>{
    const d = document.createElement('div'); d.className='mkhatoot-item';
    const img = document.createElement('img'); img.src = item.src; img.alt = item.title;
    d.appendChild(img);
    d.addEventListener('click', ()=> openMkhatootPreview(item));
    container.appendChild(d);
  });
}
renderMkhatoots(mkhatoots, mkhatootList);
renderMkhatoots(mkhatoots, makhtotGalleryEl);

// search handler
safeAdd(searchM,'input', e=>{
  const q = (e.target.value||'').trim();
  if(!q) { renderMkhatoots(mkhatoots, mkhatootList); return; }
  const filtered = mkhatoots.filter(x=> (x.title||'').includes(q) );
  renderMkhatoots(filtered.length?filtered:mkhatoots, mkhatootList);
});

// ---- helper: file -> dataURL ----
function dataURLfromFile(file, cb){
  const r = new FileReader();
  r.onload = ()=> cb(r.result);
  r.readAsDataURL(file);
}

// ---- render lists in admin / pickers ----
function renderTlebis(){ if(!tlebisList) return; tlebisList.innerHTML=''; savedTlebis.forEach((d,i)=>{ const img=document.createElement('img'); img.src=d; img.className='tlebis-item'; img.addEventListener('click', ()=> { selectedTlebisIndex = i; savedTlebis.unshift(savedTlebis.splice(i,1)[0]); localStorage.setItem('tlebis', JSON.stringify(savedTlebis)); renderTlebis(); renderImagePicker(); showToast('تم اختيار التلبيس'); }); tlebisList.appendChild(img); }); }
function renderASL(){ if(!aslList) return; aslList.innerHTML=''; savedASL.forEach((d,i)=>{ const img=document.createElement('img'); img.src=d; img.className='asl-item'; img.addEventListener('click', ()=> { selectedASLIndex = i; savedASL.unshift(savedASL.splice(i,1)[0]); localStorage.setItem('asl', JSON.stringify(savedASL)); renderASL(); renderASLPicker(); showToast('تم اختيار ASL'); }); aslList.appendChild(img); }); }
function renderMkhtLibrary(){ if(!mkhtList) return; mkhtList.innerHTML=''; savedMkht.forEach((d,i)=>{ const img=document.createElement('img'); img.src=d; img.className='tlebis-item'; img.addEventListener('click', ()=> { if(confirm('حذف هذه المخطوطة من المكتبة؟')){ savedMkht.splice(i,1); localStorage.setItem('mkht', JSON.stringify(savedMkht)); renderMkhtLibrary(); } }); mkhtList.appendChild(img); }); }

safeAdd(addTlebisBtn,'click', ()=>{
  if(!tlebisUpload || !tlebisUpload.files[0]) return alert('اختر صورة للتلبيس');
  dataURLfromFile(tlebisUpload.files[0], d=>{ savedTlebis.unshift(d); if(savedTlebis.length>60) savedTlebis.pop(); localStorage.setItem('tlebis', JSON.stringify(savedTlebis)); renderTlebis(); renderImagePicker(); showToast('تمت إضافة التلبيس'); });
});

safeAdd(addAslBtn,'click', ()=>{
  if(!aslUpload || !aslUpload.files.length) return alert('اختر صور ASL');
  const files = Array.from(aslUpload.files); let c=0;
  files.forEach(f=> dataURLfromFile(f,d=>{ savedASL.unshift(d); c++; if(c===files.length){ if(savedASL.length>300) savedASL = savedASL.slice(0,300); localStorage.setItem('asl', JSON.stringify(savedASL)); renderASL(); renderASLPicker(); showToast('تمت إضافة ASL'); } }));
});

safeAdd(addMkhtBtn,'click', ()=>{
  if(!mkhtUpload || !mkhtUpload.files.length) return alert('اختر ملفات مخطوطة');
  const files = Array.from(mkhtUpload.files); let count=0;
  files.forEach(f=> dataURLfromFile(f,d=>{ savedMkht.unshift(d); count++; if(count===files.length){ if(savedMkht.length>500) savedMkht = savedMkht.slice(0,500); localStorage.setItem('mkht', JSON.stringify(savedMkht)); renderMkhtLibrary(); showToast('تمت إضافة المخطوطات'); } }));
});

renderTlebis(); renderASL(); renderMkhtLibrary();

// ---- render pickers for fonts page ----
function renderImagePicker(){ if(!imagePickerList) return; imagePickerList.innerHTML=''; if(!savedTlebis.length) { if(imagePicker) imagePicker.style.display='none'; return; } if(imagePicker) imagePicker.style.display='block'; savedTlebis.forEach((d,i)=>{ const img=document.createElement('img'); img.src=d; img.className='tlebis-item'; img.style.cursor='pointer'; img.addEventListener('click', ()=>{ selectedTlebisIndex = i; showToast('اختير تلبيس للخط'); updateFontPreviewLive(); }); imagePickerList.appendChild(img); }); }
function renderASLPicker(){ if(!aslPickerList) return; aslPickerList.innerHTML=''; if(!savedASL.length){ if(aslPicker) aslPicker.style.display='none'; return; } if(aslPicker) aslPicker.style.display='block'; savedASL.forEach((d,i)=>{ const img=document.createElement('img'); img.src=d; img.className='asl-item'; img.style.cursor='pointer'; img.addEventListener('click', ()=>{ selectedASLIndex = i; showToast('اختير ASL للخط'); updateFontPreviewLive(); }); aslPickerList.appendChild(img); }); }
renderImagePicker(); renderASLPicker();

// ---- settings save/load ----
safeAdd(saveSettingsBtn,'click', ()=>{
  const cfg = {
    themeColor: themeColor ? themeColor.value : '',
    themePreset: themePreset ? themePreset.value : '',
    globalFont: globalFontSelect ? globalFontSelect.value : fontsList[0].family,
    selectedGradientIdx
  };
  localStorage.setItem('zkh_config', JSON.stringify(cfg));
  showToast('تم حفظ الإعدادات محلياً');
});
safeAdd(restoreDefaultsBtn,'click', ()=>{
  if(!confirm('استعادة الافتراضي؟')) return;
  localStorage.removeItem('zkh_config');
  localStorage.removeItem('tlebis');
  localStorage.removeItem('asl');
  localStorage.removeItem('mkht');
  location.reload();
});
safeAdd(exportConfigBtn,'click', ()=>{
  const data = {
    cfg: JSON.parse(localStorage.getItem('zkh_config')||'{}'),
    asl: savedASL.slice(0,200),
    tlebis: savedTlebis.slice(0,60),
    mkht: savedMkht.slice(0,300)
  };
  const blob = new Blob([JSON.stringify(data,null,2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'zkh_export.json'; a.click(); URL.revokeObjectURL(url);
});

// load config on start
window.addEventListener('load', ()=>{
  const cfg = JSON.parse(localStorage.getItem('zkh_config')||'{}');
  if(cfg.themeColor) document.body.style.background = cfg.themeColor;
  if(cfg.globalFont) document.body.style.fontFamily = cfg.globalFont;
  if(typeof cfg.selectedGradientIdx !== 'undefined') selectedGradientIdx = cfg.selectedGradientIdx;
  renderGradientGallery();
});

// ---- small toast ----
function showToast(msg){
  const t = document.createElement('div'); t.textContent = msg;
  t.style.position='fixed'; t.style.bottom='80px'; t.style.left='50%'; t.style.transform='translateX(-50%)';
  t.style.background='rgba(0,0,0,0.8)'; t.style.color='#fff'; t.style.padding='10px 14px'; t.style.borderRadius='10px'; t.style.zIndex=9999;
  document.body.appendChild(t);
  setTimeout(()=> t.remove(),1400);
}

// ---- expose simple debug ----
window.ZKH = {state: ()=>({ savedTlebis, savedASL, savedMkht, selectedGradientIdx })};

// ---- end of part 1 (اطلب الجزء 2) ----
// script.part2.js — الجزء الثاني من script.js (الصق هذا بعد الجزء الأول)
// يحتوي: زخرفة الأسماء، معاينة الخط، تصدير، توليد المخطوطات، وظائف مساعدة ونهائية

// ---- DECORATION (each-letter connected & styles) ----
const ornamentSets = [
  ['\u0651','\u0652','\u0650','\u0653'],
  ['ـ','•','•','•'],
  ['\u2022','\u2731','\u2726','\u2727'],
  ['\u2043','\u2219','\u25E6','\u25CF']
];
// populate styles select (30)
if(decorStyleSelect){
  for(let i=0;i<30;i++){
    const o = document.createElement('option'); o.value = i; o.textContent = `ستايل ${i+1}`; decorStyleSelect.appendChild(o);
  }
}

function decoratePreserveJoin(name, styleIdx){
  const ornaments = ornamentSets[styleIdx % ornamentSets.length];
  const chars = Array.from(name);
  const results = [];
  for(let v=0; v<30; v++){
    let out = '';
    for(let i=0;i<chars.length;i++){
      const L = chars[i];
      if(L === ' ') { out += L; continue; }
      const ornament = (i+v) % 4 === 0 ? ornaments[(i+v)%ornaments.length] : '';
      out += L + ornament;
    }
    results.push(out);
  }
  return results;
}

if(generateDecorBtn) generateDecorBtn.addEventListener('click', ()=>{
  const name = (nameInput.value||'').trim();
  if(!name) return alert('أدخل الاسم أولاً');
  decorResults.innerHTML = '';
  const idx = parseInt(decorStyleSelect.value || 0,10);
  const arr = decoratePreserveJoin(name, idx);
  arr.forEach(item=>{
    const div = document.createElement('div'); div.className='item';
    const inner = document.createElement('div');
    inner.style.fontSize='22px'; inner.style.direction='rtl'; inner.style.fontFamily = (fontSelect.value||"'Cairo', sans-serif");
    inner.textContent = item;
    div.appendChild(inner);
    div.addEventListener('click', ()=> exportDecorAsPNG(item, name, idx));
    decorResults.appendChild(div);
  });
});
if(clearDecorBtn) clearDecorBtn.addEventListener('click', ()=> decorResults.innerHTML='');

function exportDecorAsPNG(decorText, baseName, idx){
  const w = 1600, h = 600;
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0,0,w,h);
  const gg = gradients[selectedGradientIdx] || gradients[0];
  const grad = ctx.createLinearGradient(0,0,w,0); grad.addColorStop(0, gg[0]); grad.addColorStop(1, gg[1]);
  ctx.fillStyle = grad; ctx.globalAlpha = 0.08; ctx.fillRect(40,40,w-80,h-80); ctx.globalAlpha = 1;
  const fontFamily = (fontSelect.value||"'Reem Kufi', Cairo, serif").replace(/'/g,"");
  const fontSize = Math.min(220, Math.floor(w / Math.max(6, decorText.length)));
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.font = `bold ${fontSize}px ${fontFamily}`;
  ctx.lineWidth = Math.max(4, Math.floor(fontSize/18));
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.strokeText(decorText, w/2, h/2);
  const lg = ctx.createLinearGradient(w*0.2, h/2, w*0.8, h/2);
  lg.addColorStop(0, gg[0]); lg.addColorStop(1, gg[1]);
  ctx.fillStyle = lg;
  ctx.fillText(decorText, w/2, h/2);
  const link = document.createElement('a'); link.href = canvas.toDataURL('image/png'); link.download = `${baseName}_decor.png`; link.click();
}

// ---- FONT PREVIEW & EXPORT ----
function updateFontPreviewLive(){
  if(!fontPreview) return;
  const txt = (textFontInput.value||'المعاينة').trim();
  fontPreview.style.fontFamily = fontSelect.value || "'Cairo', sans-serif";
  fontPreview.textContent = txt;
  const style = fontColorStyle ? fontColorStyle.value : 'normal';
  fontPreview.style.background = 'none';
  fontPreview.style.webkitBackgroundClip = 'unset';
  fontPreview.style.webkitTextFillColor = 'unset';
  fontPreview.style.color = '#111';
  if(style === 'gradient'){
    const g = gradients[selectedGradientIdx] || gradients[0];
    fontPreview.style.background = `linear-gradient(90deg, ${g[0]}, ${g[1]})`;
    fontPreview.style.webkitBackgroundClip = 'text';
    fontPreview.style.webkitTextFillColor = 'transparent';
  } else if(style === 'image'){
    if(savedTlebis.length){
      fontPreview.style.background = `url(${savedTlebis[selectedTlebisIndex||0]}) center/cover`;
      fontPreview.style.webkitBackgroundClip = 'text';
      fontPreview.style.webkitTextFillColor = 'transparent';
    }
    renderImagePicker();
  } else if(style === 'asl'){
    if(savedASL.length){
      fontPreview.style.background = `url(${savedASL[selectedASLIndex||0]}) center/cover`;
      fontPreview.style.webkitBackgroundClip = 'text';
      fontPreview.style.webkitTextFillColor = 'transparent';
    }
    renderASLPicker();
  } else {
    if(imagePicker) imagePicker.style.display='none'; if(aslPicker) aslPicker.style.display='none';
  }
}
if(textFontInput) textFontInput.addEventListener('input', updateFontPreviewLive);
if(fontColorStyle) fontColorStyle.addEventListener('change', e=>{
  updateFontPreviewLive();
  const v = e.target.value;
  if(v==='image') { renderImagePicker(); renderASLPicker(); if(imagePicker) imagePicker.style.display='block'; if(aslPicker) aslPicker.style.display='none'; }
  else if(v==='asl'){ renderImagePicker(); renderASLPicker(); if(aslPicker) aslPicker.style.display='block'; if(imagePicker) imagePicker.style.display='none'; }
  else { if(imagePicker) imagePicker.style.display='none'; if(aslPicker) aslPicker.style.display='none'; }
});
if(previewFontBtn) previewFontBtn.addEventListener('click', updateFontPreviewLive);

if(saveFontImageBtn) saveFontImageBtn.addEventListener('click', ()=>{
  const txt = (textFontInput.value||'المعاينة').trim();
  exportTextAsImage(txt, fontSelect.value || "'Cairo', sans-serif", fontColorStyle.value || 'normal');
});

function exportTextAsImage(text, fontFamily, styleType){
  const w = 1400, h = 500;
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS,'svg'); svg.setAttribute('xmlns',svgNS); svg.setAttribute('width',w); svg.setAttribute('height',h); svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const rect = document.createElementNS(svgNS,'rect'); rect.setAttribute('width','100%'); rect.setAttribute('height','100%'); rect.setAttribute('fill','#fff'); svg.appendChild(rect);
  const defs = document.createElementNS(svgNS,'defs');
  if(styleType === 'gradient'){
    const g = gradients[selectedGradientIdx] || gradients[0];
    const lg = document.createElementNS(svgNS,'linearGradient'); lg.setAttribute('id','g1'); lg.setAttribute('x1','0%'); lg.setAttribute('y1','0%'); lg.setAttribute('x2','100%'); lg.setAttribute('y2','0%');
    const stop1 = document.createElementNS(svgNS,'stop'); stop1.setAttribute('offset','0%'); stop1.setAttribute('stop-color',g[0]); lg.appendChild(stop1);
    const stop2 = document.createElementNS(svgNS,'stop'); stop2.setAttribute('offset','100%'); stop2.setAttribute('stop-color',g[1]); lg.appendChild(stop2);
    defs.appendChild(lg);
  } else if(styleType === 'image'){
    if(savedTlebis.length){
      const pat = document.createElementNS(svgNS,'pattern'); pat.setAttribute('id','p1'); pat.setAttribute('patternUnits','userSpaceOnUse'); pat.setAttribute('width',w); pat.setAttribute('height',h);
      const img = document.createElementNS(svgNS,'image'); img.setAttribute('href', savedTlebis[selectedTlebisIndex||0]); img.setAttribute('width',w); img.setAttribute('height',h); pat.appendChild(img); defs.appendChild(pat);
    }
  } else if(styleType === 'asl'){
    if(savedASL.length){
      const pat2 = document.createElementNS(svgNS,'pattern'); pat2.setAttribute('id','p2'); pat2.setAttribute('patternUnits','userSpaceOnUse'); pat2.setAttribute('width',w); pat2.setAttribute('height',h);
      const img2 = document.createElementNS(svgNS,'image'); img2.setAttribute('href', savedASL[selectedASLIndex||0]); img2.setAttribute('width',w); img2.setAttribute('height',h); pat2.appendChild(img2); defs.appendChild(pat2);
    }
  }
  svg.appendChild(defs);
  const txtEl = document.createElementNS(svgNS,'text'); txtEl.setAttribute('x','50%'); txtEl.setAttribute('y','50%'); txtEl.setAttribute('dominant-baseline','middle'); txtEl.setAttribute('text-anchor','middle');
  txtEl.setAttribute('font-family', (fontFamily||"'Cairo', sans-serif").replace(/'/g,"")); txtEl.setAttribute('font-size', '72'); txtEl.setAttribute('font-weight','700');
  if(styleType==='gradient') txtEl.setAttribute('fill','url(#g1)'); else if(styleType==='image') txtEl.setAttribute('fill','url(#p1)'); else if(styleType==='asl') txtEl.setAttribute('fill','url(#p2)'); else txtEl.setAttribute('fill','#111');
  txtEl.textContent = text;
  svg.appendChild(txtEl);
  const svgData = new XMLSerializer().serializeToString(svg);
  const blob = new Blob([svgData], {type:'image/svg+xml;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'zkhrafa.svg'; a.click(); URL.revokeObjectURL(url);
}

// ---- export mkhatoot (open prompt -> generate canvas) ----
function openMkhatootPreview(item){
  const name = prompt('اكتب الاسم الذي تريد حفظه داخل المخطوطة:', item.title || '');
  if(name === null) return;
  const txt = (name.trim() || item.title || 'الاسم');
  const c = generateMakhtotImage(txt, 1600, 800, { gradientIdx: selectedGradientIdx, tlebisSrc: savedTlebis[selectedTlebisIndex] || null });
  const link = document.createElement('a');
  link.href = c.toDataURL('image/png');
  link.download = `${txt}_mkht.png`;
  link.click();
}

// ---- generator (canvas) ----
function generateMakhtotImage(name, width = 1200, height = 600, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,width,height);

  const g = gradients[opts.gradientIdx || selectedGradientIdx] || gradients[0];
  const bgGrad = ctx.createLinearGradient(0,0,width,0);
  bgGrad.addColorStop(0, g[0]);
  bgGrad.addColorStop(1, g[1]);
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = bgGrad;
  ctx.fillRect(30,30,width-60,height-60);
  ctx.globalAlpha = 1;

  if(opts.tlebisSrc){
    const img = new Image();
    img.crossOrigin='anonymous';
    img.src = opts.tlebisSrc;
    img.onload = ()=>{
      ctx.globalAlpha = 0.18;
      ctx.drawImage(img, 0, 0, width, height);
      ctx.globalAlpha = 1;
      drawName();
    };
    img.onerror = ()=> drawName();
    return canvas;
  }

  function drawName(){
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(0, height - 140, width, 160);
    ctx.restore();

    const fancy = fancyFontSelect ? fancyFontSelect.value : 'kufi';
    const fontFamily = (fancy === 'diwani' ? "'Reem Kufi', Cairo, serif" : "'Reem Kufi', Cairo, serif");

    let fontSize = Math.floor(width / Math.max(6, name.length));
    fontSize = Math.min(fontSize, 220);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const x = width/2;
    const y = height/2 - 20;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 28;
    ctx.font = `bold ${fontSize}px ${fontFamily}`;
    ctx.fillStyle = '#111';
    ctx.fillText(name, x+2, y+6);
    ctx.restore();

    ctx.lineWidth = Math.max(6, Math.floor(fontSize / 14));
    ctx.strokeStyle = 'rgba(20,20,20,0.45)';
    ctx.strokeText(name, x, y);

    const lg = ctx.createLinearGradient(x - width*0.3, y, x + width*0.3, y);
    lg.addColorStop(0, g[0]);
    lg.addColorStop(1, g[1]);
    ctx.fillStyle = lg;
    ctx.fillText(name, x, y);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillText(name, x, y - Math.max(4, fontSize/18));
    ctx.restore();
  }

  drawName();
  return canvas;
}

// ---- render helpers for pickers (reusable) ----
function renderImagePicker(){ if(!imagePickerList) return; imagePickerList.innerHTML=''; if(!savedTlebis.length) { if(imagePicker) imagePicker.style.display='none'; return; } if(imagePicker) imagePicker.style.display='block'; savedTlebis.forEach((d,i)=>{ const img=document.createElement('img'); img.src=d; img.className='tlebis-item'; img.style.cursor='pointer'; img.addEventListener('click', ()=>{ selectedTlebisIndex = i; showToast('اختير تلبيس للخط'); updateFontPreviewLive(); }); imagePickerList.appendChild(img); }); }
function renderASLPicker(){ if(!aslPickerList) return; aslPickerList.innerHTML=''; if(!savedASL.length){ if(aslPicker) aslPicker.style.display='none'; return; } if(aslPicker) aslPicker.style.display='block'; savedASL.forEach((d,i)=>{ const img=document.createElement('img'); img.src=d; img.className='asl-item'; img.style.cursor='pointer'; img.addEventListener('click', ()=>{ selectedASLIndex = i; showToast('اختير ASL للخط'); updateFontPreviewLive(); }); aslPickerList.appendChild(img); }); }
renderImagePicker(); renderASLPicker();

// ---- Decor results click behaviour: long press export as PNG (mobile friendly) ----
(function attachDecorLongPress(){
  let timer;
  decorResults.addEventListener('pointerdown', e=>{
    const card = e.target.closest('.item') || e.target.closest('.decor-card');
    if(!card) return;
    timer = setTimeout(()=> {
      // long press: export card text if present
      const txt = card.textContent.trim();
      if(txt) exportDecorAsPNG(txt, 'name_decor', 0);
    }, 700);
  });
  decorResults.addEventListener('pointerup', ()=> clearTimeout(timer));
  decorResults.addEventListener('pointerleave', ()=> clearTimeout(timer));
})();

// ---- final init ----
updateFontPreviewLive();
renderTlebootsIfNeeded();

// ensure render functions
function renderTlebootsIfNeeded(){ renderTlebis(); renderASL(); renderMkhtLibrary(); renderImagePicker(); renderASLPicker(); }

// ---- safety error capture ----
window.addEventListener('error', (e)=> {
  console.error('Captured JS error:', e.message, e.filename, e.lineno);
});

// ---- end of script.part2.js ----