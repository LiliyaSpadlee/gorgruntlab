'use strict';
(() => {
  const net = window.LAB;
  const $ = (s, el=document) => el.querySelector(s);
  const all = (s, el=document) => [...el.querySelectorAll(s)];
  const page = document.body.dataset.page;
  const host = location.hostname;
  const onDomain = host === net.domain || host.endsWith('.'+net.domain);
  const sub = onDomain && host !== net.domain ? host.split('.')[0] : '';
  const defaultTitle=document.title;
  const defaultDesc=$('meta[name=description]').content;
  const params = new URLSearchParams(location.search);
  const valid = k => Object.hasOwn(net.cities,k);
  let saved;
  try {saved = localStorage.getItem('labCity')} catch {}
  let key = onDomain ? sub : params.get('city') || saved;
  if (!valid(key)) key = '';
  const form = $('#leadform');
  const dialog = $('#cities');
  const closeMenu = () => {
    $('#nav').classList.remove('show');
    $('.burger').setAttribute('aria-expanded','false');
    all('.drop').forEach(el => el.setAttribute('aria-expanded','false'));
  };
  $('.burger').onclick = e => {
    const open = $('#nav').classList.toggle('show');
    e.currentTarget.setAttribute('aria-expanded',String(open));
  };
  all('.drop').forEach(btn => btn.onclick = () => {
    const before = btn.getAttribute('aria-expanded');
    all('.drop').forEach(el=>el.setAttribute('aria-expanded','false'));
    btn.setAttribute('aria-expanded',String(before !== 'true'));
  });
  document.addEventListener('click', e=>{
    if (!e.target.closest('header') || e.target.closest('a')) closeMenu();
    if (!e.target.closest('.model')) hideLayers();
  });
  const hideLayers = () => all('.hot').forEach(btn=>{
    btn.setAttribute('aria-expanded','false');
    btn.nextElementSibling.hidden = true;
  });
  all('.hot').forEach(btn=>btn.onclick = ()=>{
    const hidden=btn.nextElementSibling.hidden;
    hideLayers();
    if(hidden){
      btn.setAttribute('aria-expanded','true');
      btn.nextElementSibling.hidden=false;
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){hideLayers();closeMenu()}
  });
  all('[data-switch]').forEach(btn=>btn.onclick = ()=>{
    closeMenu();
    dialog.showModal();
  });
  $('[data-close]').onclick = ()=>dialog.close();
  dialog.onclick = e=>{if(e.target===dialog && (e.offsetX<0 || e.offsetY<0 || e.offsetX>dialog.clientWidth || e.offsetY>dialog.clientHeight))dialog.close()};
  for(const [code,c] of Object.entries(net.cities)){
    const btn=document.createElement('button');
    btn.type='button';
    btn.dataset.code=code;
    btn.textContent=c.name;
    btn.onclick=()=>changeCity(code);
    $('.citygrid').append(btn);
    if(form) form.elements.city.add(new Option(c.name,code));
  }
  $('[data-reset]').onclick=()=>changeCity('');
  function changeCity(code,fromForm=false){
    dialog.close();
    if(onDomain&&!fromForm){
      const u=new URL(location.href);
      u.hostname=(code?code+'.':'')+net.domain;
      u.searchParams.delete('city');
      if(u.hostname!==host){location.assign(u);return}
    }
    key=code;
    if(!onDomain){
      try {if(key)localStorage.setItem('labCity',key); else localStorage.removeItem('labCity')}catch{}
      try{
        const u=new URL(location.href);
        if(key)u.searchParams.set('city',key);else u.searchParams.delete('city');
        history.replaceState(null,'',u);
      }catch{}
    }
    renderCity();
  }
  function renderCity(){
    const code=key||'msk';
    const c=net.cities[code];
    const info={...c,full:c.name+', '+c.address};
    for(const node of all('[data-city],[data-net]')){
      const prop=node.dataset.city || node.dataset.net;
      const val=(node.dataset.city?info:net)[prop];
      node.textContent=val;
      if(!net.demo && ['federal','phone','email'].includes(prop)){
        const a=document.createElement('a');
        a.href=prop==='email'?'mailto:'+val:'tel:'+val.replace(/[^\d+]/g,'');
        a.textContent=val;node.replaceChildren(a);
      }
    }
    all('[data-count]').forEach(el=>el.textContent=Object.keys(net.cities).length);
    all('[data-code]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.code===key)));
    all('[data-map]').forEach(a=>{
      a.href=net.demo?'https://yandex.ru/maps/?text='+encodeURIComponent(c.name):
        'https://yandex.ru/maps/?rtext=~'+encodeURIComponent(c.coords||info.full)+'&rtt=auto';
      if(net.demo)a.title='Демо. Открыть карту города без фиктивной точки приёма';
    });
    if(!onDomain){
      for(const a of all('a[href]')){
        if(/^(https?:|#|mailto:|tel:)/.test(a.getAttribute('href')))continue;
        const u=new URL(a.href);
        if(key)u.searchParams.set('city',key);else u.searchParams.delete('city');
        a.setAttribute('href',a.getAttribute('href').split(/[?#]/)[0]+u.search+u.hash);
      }
    }
    if(form)form.elements.city.value=code;
    document.title=key?defaultTitle.replace(' | Городские лаборатории',' — '+c.name+' | Городские лаборатории'):defaultTitle;
    const desc=key?c.name+'. '+defaultDesc:defaultDesc;
    $('meta[name=description]').content=desc;
    $('meta[property="og:description"]').content=desc;
    $('meta[property="og:title"]').content=document.title.split(' | ')[0];
    if(page==='home')$('.hero .cap').textContent=(key?c.name+' · ':'')+'Для юридических лиц и ИП';
    if(onDomain && valid(sub)){
      for(const el of all('link[rel="canonical"],meta[property="og:url"]')){
        const u=new URL(el.href||el.content);
        u.hostname=host;
        if(el.href)el.href=u.href;else el.content=u.href;
      }
    }
    all('[data-depts]').forEach(div=>{
      div.replaceChildren();
      for(const [label,num] of (c.departments||net.departments)){
        const row=document.createElement('div');
        const b=document.createElement('b');
        b.textContent='доб. '+num;
        row.append(label,b);
        div.append(row);
      }
    });
    all('[data-message]').forEach(el=>{
      const messenger=c.telegram||net.telegram;
      if(!messenger || net.demo){el.textContent='Telegram (демо)';return}
      const a=document.createElement('a');
      a.href=messenger;a.textContent='Telegram';el.replaceChildren(a);
    });
  }
  all('a[href*="zayavka.html"]').forEach(a=>a.setAttribute('href',a.getAttribute('href')+'?from='+encodeURIComponent('/'+page)));
  renderCity();
  if(!net.demo)all('[data-demo]').forEach(el=>el.hidden=true);
  if(page==='thanks'&&!net.demo&&params.get('mode')==='sent') $('[data-confirm]').textContent='Заявка отправлена в лабораторию.';
  if(!form)return;
  const f=form.elements,send=$('button[type="submit"]',form),err=$('#formerror');
  const checkType=()=>{
    const ip=f.type.value==='ip',person=f.type.value==='person';
    $('#private').hidden=!person;
    send.disabled=person;
    f.inn.pattern=ip?'[0-9]{12}':'[0-9]{10}';
    f.inn.placeholder=ip?'12 цифр':'10 цифр';
    f.inn.title=ip?'ИНН ИП содержит 12 цифр':'ИНН организации содержит 10 цифр';
    validate();
  };
  function validate(){
    [f.organization,f.contact,f.task].forEach(field=>field.setCustomValidity(field.value && !field.value.trim()?'Заполните поле без пустых строк.':''));
    const phone=f.phone.value.trim();
    const digits=phone.replace(/[^\d]/g,'');
    f.phone.setCustomValidity(phone && (!/^\+?[\d ()-]+$/.test(phone)||!/^([78]\d{10}|\d{10})$/.test(digits)||/^(\d)\1{9}$/.test(digits.slice(-10)))?'Укажите 10 цифр номера с кодом города или оператора, можно с +7 или 8.':'');
    f.email.setCustomValidity(f.email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value)?'Проверьте адрес электронной почты.':'');
    const file=f.file.files[0];
    const problem=file?(file.size>10*1024*1024?'Размер файла превышает 10 МБ.':!/\.(pdf|docx?|xlsx?|jpe?g|png)$/i.test(file.name)?'Выберите PDF, DOC(X), XLS(X), JPG или PNG.':''):'';
    f.file.setCustomValidity(problem);
    $('#clearfile').hidden=!file;
    err.textContent=problem;
  }
  $('#clearfile').onclick=()=>{f.file.value='';validate()};
  all('[name=type]',form).forEach(el=>el.onchange=checkType);
  f.city.onchange=()=>{if(!onDomain)changeCity(f.city.value,true)};
  form.addEventListener('input',validate);
  form.addEventListener('change',validate);
  checkType();
  all('[data-service]').forEach(a=>a.onclick=()=>{
    f.service.value=a.dataset.service;
    f.service.classList.add('picked');
  });
  if(page==='order'&&params.get('from'))f.source.value=params.get('from').slice(0,160);
  // Здесь подключается HTTPS-обработчик multipart/form-data. Ключей CRM в браузере нет.
  async function submit(data){
    if(net.demo)return 'demo';
    if(!net.endpoint)throw Error('Нет адреса отправки');
    const response=await fetch(net.endpoint,{method:'POST',body:data});
    if(!response.ok)throw Error('Ошибка приёма');
    return 'sent';
  }
  form.onsubmit=async e=>{
    e.preventDefault();
    validate();
    if(f.type.value==='person'||!form.reportValidity()||!valid(f.city.value)||send.disabled)return;
    const data=new FormData(form);
    data.set('cityName',net.cities[f.city.value].name);
    send.disabled=true;
    try{
      const mode=await submit(data);
      const u=new URL(document.body.dataset.root+'spasibo.html',location.href);
      if(onDomain&&valid(f.city.value))u.hostname=f.city.value+'.'+net.domain;
      u.searchParams.set('city',f.city.value);
      u.searchParams.set('from',page);
      u.searchParams.set('mode',mode);
      location.assign(u);
    }catch{
      err.textContent='Заявка не отправлена. Повторите попытку или свяжитесь с отделом договоров.';
      send.disabled=false;
    }
  };
  window.addEventListener('pageshow',checkType);
})();
