const main=document.querySelector('main'),M='Martini Extra Dry',L='Лимонный сок',S='Сахарный сироп',W='Сильногазированная вода',T='Индийский тоник',G='Грейпфрутовый тоник',A='Имбирный эль'
const labels={[T]:'Abrau Durso Indian Tonic без сахара',[G]:'The Gardenist Grapefruit Tonic Water',[A]:'The Gardenist Ginger Ale',[L]:'Свежевыжатый',[S]:'Сахар и вода 1:1 по весу'}
const imgs={[M]:0,[G]:1,[A]:2}
const drinks=[
['Martini Collins','#ffedb9',[3,1,3],70,[[M,75],[L,10],[S,20],[W,60]],'Лимонная цедра и оливка','Лимон и пузырьки освежают, а сироп смягчает кислоту. Оливку с апельсином подай на шпажке.'],
['Strawberry Grapefruit Spritz','#ffdace',[3,3,4],45,[[M,60],['Грейпфрутовый сок',60],[S,5],[W,40]],'2 небольшие ягоды клубники','Кисло-сладкий грейпфрут с ягодным ароматом. Если сок уже сладкий, сироп можно пропустить.'],
['Martini Extra Dry & Tonic','#dfedce',[2,4,1],110,[[M,60],[T,60]],'Кружок лайма или лимона','Сухой вермут и тоник поровну. Хинная горчинка подчёркивает травяной вкус.'],
['Martini Grapefruit Tonic','#ffd4b7',[3,4,2],60,[[M,75],[G,100]],'Лимонная цедра','Тоник с экстрактом грейпфрута даёт и сладость, и горчинку. Сироп здесь не понадобится.'],
['Martini Ginger','#ffe2a6',[3,1,3],60,[[M,75],[L,10],[A,100]],'Тонкая долька лимона','Пряный имбирный эль с лёгкой остротой. Лимонный сок уравновешивает его сладость.'],
['Martini Apple Spritz','#e3edbb',[4,1,3],65,[[M,60],['Яблочный сок',60],[L,10],[W,40]],'Тонкий ломтик яблока','Мягкий яблочный вкус с лимонной кислинкой. Для пряной версии замени воду имбирным элем.'],
['Martini Cucumber Tonic','#cbead9',[1,3,2],60,[[M,60],[L,10],[T,100]],'3–4 тонкие ленты свежего огурца','Огуречные ленты придают тонику свежий аромат. Лимон добавляет кислинку, а в послевкусии остаётся лёгкая горчинка.']
].map(([name,tone,taste,ice,items,garnish,desc],id)=>({name,tone,taste,ice,items,garnish,desc,id}))
let prefs=JSON.parse(localStorage.extraDryBar||'{}'),filter=0,install
function save(k,v){prefs[k]=v;localStorage.extraDryBar=JSON.stringify(prefs);render()}
const pic=(i,p='d')=>'<img alt="" class="art" src="'+p+i+'.webp">'
const heart=i=>`<button aria-label="В избранное" aria-pressed="${!!prefs['f'+i]}" class="like ${prefs['f'+i]?'liked':''}" onclick="save('f${i}',!prefs.f${i})"><svg width="22" height="22" viewBox="0 0 24 24" fill="${prefs['f'+i]?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8"><path d="M12 21C9 18 2 14 2 8a5.5 5.5 0 0110-3 5.5 5.5 0 0110 3c0 6-7 10-10 13Z"/></svg></button>`
const stats=d=>'<div class="stats">'+d.taste.map((n,j)=>`<div class="stat">${['Сладость','Горечь','Кислотность'][j]}<div class="scale" aria-label="${n} из 5">${Array.from({length:5},(_,k)=>'<i class="'+(k<n?'on':'')+'"></i>').join('')}</div></div>`).join('')+'</div>'
function meta(d){let v=d.items.reduce((a,b)=>a+b[1],0);return `<div class="meta">${v} мл · ≈ ${(18*d.items[0][1]/v).toFixed(1).replace('.',',')}%${prefs['r'+d.id]?' · ★ '+prefs['r'+d.id]:''}</div>`}
function menu(){
let list=drinks.filter(d=>[true,prefs['f'+d.id],d.taste[1]>=3,d.taste[0]>=3][filter])
return `<header><div class="brand"><img src="192.png" alt=""><div>Extra Dry<small>Martini · Домашний бар</small></div></div><a class="pill" href="#tools">Мерки ↗</a></header>
<nav>${['Все '+drinks.length,'♥ Любимые','С горчинкой','Сладкие'].map((s,i)=>`<button class="${i===filter?'active':''}" onclick="filter=${i};render()">${s}</button>`).join('')}</nav>
<div class="grid">${list.map(d=>`<article class="card" style="--tone:${d.tone}">${heart(d.id)}<a href="#${d.id}"><span class="num">0${d.id+1}</span>${pic(d.id)}<h2>${d.name}</h2>${meta(d)}${stats(d)}</a></article>`).join('')}</div>
${list.length?'':'<p>Нажми сердечко на карточке, чтобы сохранить любимый коктейль.</p>'}
<footer><a href="#install">Установить на телефон</a><span id="status"></span></footer>`}
const back='<a class="back" href="#menu">← Меню</a>'
const measure={5:'Мерная чайная ложка',10:'Рюмка до низа синей ленты',20:'Рюмка до верха синей ленты',40:'Стакан до низа жёлтой ленты',50:'Полная рюмка до краёв',60:'Стакан до верха красной вставки',75:'Стакан до верха жёлтой ленты',100:'Две полные рюмки по 50 мл'}
function toolsPage(){return `<section>${back}<h3>Твои мерки</h3><div class="between">${pic(5,'b')}${pic(4,'b')}</div>${Object.keys(measure).map(n=>`<button style="width:100%;text-align:left" class="row" onclick="preview(${n})"><b>${n} мл</b><span>${measure[n]}</span>↗</button>`).join('')}<h3>Сахарный сироп</h3><p>Раствори 100 г сахара в 100 мл тёплой воды. Остуди. Получится около 160 мл сиропа.</p><dialog onclick="this.close()"></dialog></section>`}
function preview(n){let el=document.querySelector('dialog');el.innerHTML=(n===100?'2 × ':'')+diagram(n===100?50:n)+'<p>'+measure[n]+'</p><button class="pill">Закрыть</button>';el.showModal()}
function diagram(n){
if(n===5)return '<svg viewBox="0 0 220 230"><g transform="rotate(35 110 115)" stroke="#164638" stroke-width="3"><rect x="103" y="71" width="14" height="146" rx="7" fill="#fff"/><ellipse cx="110" cy="59" rx="36" ry="49" fill="#fff"/><ellipse cx="110" cy="59" rx="29" ry="42" fill="#ffce6b"/></g><text x="140" y="165" font-size="21">5 мл</text></svg>'
let shot=[10,20,50].includes(n),y={10:143,20:116,50:53,40:168,60:150,75:136}[n],top=shot?53:21
return `<svg viewBox="0 0 230 230"><defs><clipPath id="cup"><path d="M32 ${top}H158L139 177Q95 188 51 177Z"/></clipPath></defs>
<ellipse cx="95" cy="210" rx="69" ry="8" fill="#16352915"/>
<path d="M32 ${top}Q95 ${top-16} 158 ${top}L141 202Q95 218 49 202Z" fill="#fffc" stroke="#164638" stroke-width="3"/>
<g clip-path="url(#cup)"><rect x="28" y="${y}" width="130" height="180" fill="#ffca59"/><path d="M48 33L66 180" stroke="#fffc" stroke-width="6"/>
${shot?'<path fill="#1653cd" d="M57 116h75v27H57Z"/>':'<path fill="#ffdf00" d="M41 136h110v32H41Z"/><path fill="#d53013" d="M50 150h46v18H50Z"/>'}</g>
<path d="M32 ${top}q63 16 126 0M51 177q44 11 88 0M52 193q43 11 86 0" fill="none" stroke="#164638" stroke-width="2"/>
<path d="M15 ${y}H163" stroke="#102a23" stroke-width="2" stroke-dasharray="5 3"/><rect x="160" y="${y-15}" width="69" height="30" rx="15" fill="#103e34"/><text x="194" y="${y+5}" font-family="G" font-weight="bold" fill="white" text-anchor="middle">${n} мл</text></svg>`}
function recipe(d,step){
const {name,id:i,items,tone}=d, berry=i===1||!!prefs['berry'+i],ice=berry&&i!==1?d.ice-30:d.ice,garnish=berry&&i===0?'Лимонная цедра':i===1?'По желанию — долька грейпфрута':d.garnish
const rating=`<h3>Твоя оценка</h3><div class="stars">${[1,2,3,4,5].map(n=>`<button aria-label="${n} из 5" onclick="save('r${i}',prefs.r${i}===${n}?0:${n})" class="${prefs['r'+i]>=n?'lit':''}">★</button>`).join('')}</div>`
if(!step)return `<section style="--tone:${tone}"><div class="top">${back}${heart(i)}</div><div class="hero">${pic(i)}<h1>${name}</h1>${meta(d)}${stats(d)}</div><p>${d.desc}</p><em>Вкус по шкале от 1 до 5 ориентировочный. Объём и крепость указаны без льда.</em>
<h3>На стакан 260 мл</h3>
${items.map(([a,v])=>`<div class="row">${a in imgs?pic(imgs[a],'b'):''}<span>${a}<em>${labels[a]||''}</em></span><b>${v} мл</b></div>`).join('')}
<div class="row">Лёд<b>≈ ${ice} г</b></div>
${i===1?'<div class="row">Замороженная клубника<b>2 шт.</b></div>':''}
<p>${garnish}</p>
${[0,3].includes(i)?`<label class="choice"><input type="checkbox" onchange="save('berry${i}',this.checked)" ${berry?'checked':''}>Добавить 2 небольшие ягоды клубники${i===0?' вместо оливки':''}</label>`:''}
${i===0?`<div class="row">${pic(3,'b')}<span>Вариант с мандарином<em>Замени воду на 60 мл Limonati и начни без сиропа. В готовке показан базовый рецепт.</em></span></div>`:''}
${rating}<div class="dock"><a class="cta" href="#${i}/1">Готовить →</a></div></section>`
let steps=[['Лёд', '≈ '+ice+' г','Положи лёд в стакан для подачи объёмом 260 мл. Стакан с лентой оставь пустым для отмеривания.',pic(4,'b')]]
if(i===6)steps.unshift(['Свежий огурец','3–4 тонкие ленты','Вымой огурец. Нарежь его вдоль овощечисткой и уложи ленты по стенкам пустого стакана на 260 мл.',pic(i)])
if(berry)steps.push(['Клубника','2 небольшие ягоды','Положи замороженные ягоды в стакан со льдом. Если ягоды крупные, хватит одной.',pic(1)])
for(let [a,v] of items){
for(let j=1;j<=(v===100?2:1);j++){
let n=v===100?50:v
steps.push([a,n+' мл'+(v===100?' · '+j+' из 2':''),measure[n]+'. '+(n===5?'Добавь в стакан. Если сок сладкий, можно пропустить.':'Перелей в стакан для подачи.'),(a in imgs?pic(imgs[a],'b'):'')+diagram(n),labels[a]])}}
steps.push(['Последний штрих','Подача',i===6?'Аккуратно перемешай ложкой, оставляя ленты огурца у стенок стакана.':'Аккуратно перемешай ложкой. '+garnish+'.',pic(i)])
let s=steps[step-1],done=!s
return `<section class="cook" style="--tone:${tone}"><div class="top"><a class="back" href="#${i}">× Рецепт</a><b>${done?'Готово!':'Шаг '+step+' из '+steps.length}</b></div><div class="progress">${steps.map((_,j)=>'<div class="'+(j<step?'done':'')+'"></div>').join('')}</div>
<div class="stage">${done?pic(i):s[3]}</div>
${done?'<h1>'+name+'</h1>'+rating:`<div class="over">${s[1]}</div><h1>${s[0]}</h1><em>${s[4]||''}</em><p>${s[2]}</p><small>${name}</small>`}
<div class="dock">${done?'<a class="cta" href="#menu">В меню</a>':`<button class="back" onclick="go('${i}${step===1?'':'/'+(step-1)}')">← Назад</button><button class="cta" onclick="go('${i}/${step+1}')">${step===steps.length?'Готово ✓':'Дальше →'}</button>`}</div></section>`
}
function go(hash){location.replace('#'+hash)}
function info(){return `<section>${back}<h3>Extra Dry на телефоне</h3><p id="status"></p>${install?'<button class="pill" onclick="install.prompt()">Установить</button>':''}<p><b>Android</b> · В меню Chrome выбери «Добавить на главный экран», затем «Установить».</p><p><b>iPhone</b> · В Safari нажми «Поделиться» → «На экран Домой».</p><p>После установки открой приложение с иконки при подключении к сети и дождись отметки «Доступно офлайн». Оценки и избранное остаются на этом устройстве.</p></section>`}
let statusText='Подготовка офлайн…'
function statusUpdate(t){statusText=t;let el=document.querySelector('#status');if(el)el.textContent=t}
function render(){
let [id,step]=location.hash.slice(1).split('/')
main.innerHTML=id==='tools'?toolsPage():id==='install'?info():/^\d$/.test(id)&&drinks[id]?recipe(drinks[id],+step):menu()
statusUpdate(statusText)
}
onhashchange=()=>{render();scrollTo(0,0)}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e;if(location.hash==='#install')render()})
addEventListener('appinstalled',()=>{install=null;render()})
render()
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>statusUpdate('✓ Доступно офлайн')).catch(()=>statusUpdate('Офлайн недоступен'))
else statusUpdate('Офлайн недоступен')
