(()=>{
"use strict";
const icon = (() => {
const drawings = {
logo: '<path fill="currentColor" stroke="none" d="M22.1 1.8c1 1 .2 3.2-1.6 5l-3.1 3.1 2.2 9a1.4 1.4 0 0 1-.4 1.3l-1 1a.65.65 0 0 1-1-.14l-4.1-7-4.35 3.74.07 2.68a.9.9 0 0 1-.29.72l-.74.75a.68.68 0 0 1-1.1-.19l-1.59-3-3-1.59a.68.68 0 0 1-.19-1.1l.75-.74a.9.9 0 0 1 .72-.29l2.68.07 3.74-4.35-7-4.1a.65.65 0 0 1-.14-1l1-1a1.4 1.4 0 0 1 1.3-.4l9 2.2 3.1-3.1c1.8-1.8 4-2.6 5-1.56Z"/><path d="m3.7 18.9-2.4 2.4m4.2-.5-2 2" stroke-width="1.45"/>',
keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="3"/><path d="M5.2 9h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1M5.2 12.2h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1M8.2 15.5h7.6"/>',
book:'<path d="M12 6C9 4.1 5.3 3.5 2 4.7v14c3.4-1.2 7.1-.6 10 1.2 3-1.8 6.7-2.4 10-1.2v-14C18.6 3.5 15 4.1 12 6Zm0 0v13.8"/>',
chart:'<path d="M4.6 19V11M12 19V4m7.4 15V8" stroke-width="3.3"/>',
sound:'<path d="M11 4 5.8 8H2.5v8h3.3l5.2 4V4Zm4 5a4 4 0 0 1 0 6m3.4-9.2a8.6 8.6 0 0 1 0 12.4"/>',
muted:'<path d="M11 4 5.8 8H2.5v8h3.3l5.2 4V4Zm5.3 5.4 5.2 5.2m0-5.2-5.2 5.2"/>',
moon:'<path d="M20.7 14.6A9.3 9.3 0 0 1 9.4 3.3a9.1 9.1 0 1 0 11.3 11.3Z"/>',
sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.6v2M12 20.4v2M1.6 12h2m16.8 0h2M4.5 4.5 6 6m12 12 1.5 1.5M4.5 19.5 6 18M18 6l1.5-1.5"/>',
gear:'<path d="M10 2h4l.7 2.7 1.7.9 2.7-.7 2 3.4-2 2V13.6l2 2-2 3.5-2.7-.7-1.7.9L14 22h-4l-.7-2.7-1.7-.9-2.7.7-2-3.5 2-2V10.3l-2-2 2-3.4 2.7.7 1.7-.9L10 2Z"/><circle cx="12" cy="12" r="3.35"/>',
down:'<path d="m6 9 6 6 6-6"/>',
right:'<path d="m9 6 6 6-6 6"/>',
arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
speed:'<path d="M3.3 18a10 10 0 1 1 17.4 0H3.3Z"/><path d="m12 14 4.8-5.5M5 11.2l1.4.4m5.4-6v1.6"/><circle cx="12" cy="14" r="1"/>',
target:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>',
time:'<circle cx="12" cy="12" r="9.4"/><path d="M12 6.6v5.6l3.7 2.4"/>',
timer:'<path d="M9 2h6m-3 0v3m5.7 2.7 2.1-2.1M12 13.5l3-3.7"/><circle cx="12" cy="13.5" r="8.2"/>',
reset:'<path d="M3.6 10A8.5 8.5 0 1 1 5.5 18M3.4 4v6h6"/>',
pause:'<rect x="5.5" y="4" width="4.3" height="16" stroke="none" fill="currentColor" rx="1.5"/><rect x="14.2" y="4" width="4.3" height="16" stroke="none" fill="currentColor" rx="1.5"/>',
play:'<path d="M5.5 4.5a1 1 0 0 1 1.5-.9l13 7.5a1 1 0 0 1 0 1.8L7 20.4a1 1 0 0 1-1.5-.9Z" fill="currentColor" stroke="none"/>',
help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.6 2.5c-1 .65-1.6 1-1.6 2.2m0 3h.01"/>',
eye:'<path d="M2 12s3.7-7 10-7 10 7 10 7-3.7 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.2"/>',
hidden:'<path d="M3 3l18 18M9 5.6A10.4 10.4 0 0 1 12 5c6.3 0 10 7 10 7a29 29 0 0 1-3.1 4.1M6.1 7.2A20.2 20.2 0 0 0 2 12s3.7 7 10 7c1.8 0 3.4-.6 4.8-1.4M9 10a3.4 3.4 0 0 0 5 5"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',
check:'<path d="m4.5 12 5.2 5.2L20 6.9" stroke-width="2.4"/>',
layers:'<path d="m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
lines:'<path d="M4 5h16M4 10h13M4 15h16M4 20h8"/>',
words:'<path d="m3 18 5-13h1l5 13m-9-5h7m9-1q0-3-3-3t-3 1m6 2v6m0-5h-3a2.5 2.5 0 0 0 0 5q2 0 3-2"/>',
pencil:'<path d="m4.4 15.5 12.1-12a2.5 2.5 0 0 1 3.5 0l.5.5a2.5 2.5 0 0 1 0 3.5L8.4 19.6 3 21l1.4-5.5ZM14 6l4 4"/>',
folder:'<path d="M2 18V6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20"/>',
trophy:'<path d="M7 3h10v7a5 5 0 0 1-10 0V3Zm0 2H3c0 4 1 6 4 6m10-6h4c0 4-1 6-4 6m-5 4v5m-4 1h8"/>',
globe:'<circle cx="12" cy="12" r="9.5"/><path d="M3 12h18M12 2.5c-6 6-6 13 0 19 6-6 6-13 0-19Z"/>',
hand:'<path d="M7.5 12V5a1.5 1.5 0 0 1 3 0v6-7.5a1.5 1.5 0 0 1 3 0V11 5a1.5 1.5 0 0 1 3 0v7-4.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-13.2 3l-3-5c-1.1-2.1 1.2-3.2 2.6-1.7l1.6 2Z"/>',
return:'<path d="M21 5v8H4m5 5-5-5 5-5"/>',
back:'<path d="M9 5h12v14H9l-7-7 7-7Zm3 4 6 6m0-6-6 6"/>',
shift:'<path d="M8 20h8v-8h5l-9-9-9 9h5Z"/>',
caps:'<path d="M8 15h8v-4h5l-9-9-9 9h5ZM8 19h8"/>',
tab:'<path d="M3 12h14M11 6l6 6-6 6m10-13v14"/>',
warning:'<path d="m12 3 10 17H2L12 3Zm0 6v5m0 3h.01"/>'
};
return (name, size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${drawings[name] || ''}</svg>`;
})();

/* The tutor uses physical positions, independent of the system input source. */
"use strict";
const Engine = (() => {
const codes = [
"Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal",
"KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash",
"KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote",
"KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash",
].map(row => row.split(' '));
const fingers = [
[0,0,1,2,3,3,6,6,7,8,9,9,9],
[0,1,2,3,3,6,6,7,8,9,9,9,9],
[0,1,2,3,3,6,6,7,8,9,9],
[0,1,2,3,3,6,6,7,8,9],
];
const fingerNames = ['Левый мизинец','Левый безымянный','Левый средний','Левый указательный',
'Левый большой','Правый большой','Правый указательный','Правый средний',
'Правый безымянный','Правый мизинец'];
const layouts = {
mac: [
[']1234567890-=', '[!"№%:,.;()_+'],
['йцукенгшщзхъё','ЙЦУКЕНГШЩЗХЪЁ'],
['фывапролджэ','ФЫВАПРОЛДЖЭ'],
['ячсмитьбю/','ЯЧСМИТЬБЮ?'],
],
pc: [
['ё1234567890-=', 'Ё!"№;%:?*()_+'],
['йцукенгшщзхъ\\','ЙЦУКЕНГШЩЗХЪ/'],
['фывапролджэ','ФЫВАПРОЛДЖЭ'],
['ячсмитьбю.','ЯЧСМИТЬБЮ,'],
],
en: [
['\x601234567890-=', '~!@#$%^&*()_+'],
['qwertyuiop[]\\','QWERTYUIOP{}|'],
["asdfghjkl;'",'ASDFGHJKL:"'],
['zxcvbnm,./','ZXCVBNM<>?'],
],
};
function makeLayout(name) {
const byCode = Object.create(null);
const byChar = Object.create(null);
const add = (code, regular, shifted, finger) => {
byCode[code] = {code, regular, shifted, finger};
byChar[regular] = {code, finger, shift:false};
if (regular !== shifted) byChar[shifted] = {code, finger, shift:true};
};
codes.forEach((row, i) => row.forEach((code, j) => {
add(code, layouts[name][i][0][j], layouts[name][i][1][j], fingers[i][j]);
}));
add('Space', ' ', ' ', 5);
return { byCode, byChar };
}
const maps = Object.fromEntries(Object.keys(layouts).map(n => [n, makeLayout(n)]));
const map = (lang, variant = 'mac') => maps[lang === 'en' ? 'en' : variant === 'pc' ? 'pc' : 'mac'];
const isLetter = c => typeof c === 'string' && c.toLowerCase() !== c.toUpperCase();
function stroke(event, lang, variant) {
const keyboard = map(lang, variant);
let code = event.code;
if (code === 'IntlBackslash' && lang === 'ru' && variant === 'pc') code = 'Backquote';
const key = keyboard.byCode[code];
if (!key) {
if (/^Numpad/.test(code) && keyboard.byChar[event.key]) return event.key;
if ((!code || code === 'Unidentified') && keyboard.byChar[event.key]) return event.key;
return null;
}
const caps = event.getModifierState?.('CapsLock') && isLetter(key.regular);
return (!!event.shiftKey !== !!caps) ? key.shifted : key.regular;
}
function cleanText(source, lang, variant) {
const allowed = map(lang, variant).byChar;
const simplified = source.normalize('NFC')
.replace(/[\u200B-\u200D\uFEFF\u00AD]/g, '')
.replace(/[–—−‑‐]/g,'-').replace(/…/g,'...').replace(/[«»„“”]/g,'"')
.replace(/[‘’]/g, lang === 'en' ? "'" : '"').replace(/\s+/gu,' ').trim();
const skipped = new Set();
let value = '';
for (const c of simplified) {
if (allowed[c]) value += c;
else { skipped.add(c); value += ' '; }
}
value = value.replace(/ +/g,' ').trim();
return {value, skipped:[...skipped]};
}
const choice = (items, rand = Math.random) => items[Math.floor(rand() * items.length)];
function shuffle(items, rand = Math.random) {
const result = items.slice();
for (let i=result.length-1;i>0;i--) {
const j = Math.floor(rand() * (i+1));
[result[i], result[j]] = [result[j], result[i]];
}
return result;
}
function words(list, count, rand = Math.random) {
let output = [];
while (output.length < count && list.length) {
const batch = shuffle(list, rand);
if (output.length && output.at(-1) === batch[0]) batch.reverse();
output = output.concat(batch);
}
return output.slice(0,count).join(' ');
}
function lines(text, capacity) {
const rows = [];
let start = 0;
capacity = Math.max(2, Math.floor(capacity));
while (start < text.length) {
let end = Math.min(start + capacity, text.length);
if (end < text.length) {
const lastSpace = text.lastIndexOf(' ', end - 1);
if (lastSpace > start) end = lastSpace+1;
}
rows.push({start, end});
start = end;
}
return rows;
}
const percent = (right,total) => total ? Math.round(right/total*1000)/10 : 100;
const speed = (count,ms) => Math.round(count*60000 / Math.max(1000,ms));
const formatTime = ms => {
const seconds = Math.max(0, Math.floor(ms/1000));
return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
};
const dayKey = (date = new Date()) => [date.getFullYear(),date.getMonth()+1,date.getDate()].join('-');
function exercise({id, type, title, caption, text, limit = 0, amount = 0}) {
return {id, type, title, caption, text, limit, amount, pos:0, elapsed:0, attempts:0, errors:0,
misses:{}, hits:{}, firstMiss:{}};
}
function enter(session,char) {
if (!session || session.pos >= session.text.length || !char) return null;
const key = session.text[session.pos];
const hit = key === char;
session.attempts++;
if (hit) {
session.hits[key] = (session.hits[key] || 0)+1;
session.pos++;
} else {
session.errors++;
if (session.type==='lesson' || session.type==='review') {
session.firstMiss[key] ??= session.pos;
}
session.misses[key] = (session.misses[key] || 0)+1;
}
return {hit, finished:!session.limit && session.pos === session.text.length};
}
function backspace(session) {
if (session.pos <= 0) return false;
session.pos--;
return true;
}
function result(session, now = Date.now()) {
return {
id:session.id, type:session.type, title:session.title,
when:now, date:dayKey(new Date(now)), count:session.pos,
ms:Math.round(session.elapsed), attempts:session.attempts, errors:session.errors,
accuracy:percent(session.attempts-session.errors,session.attempts),
speed:speed(session.pos,session.elapsed), misses:session.misses, hits:session.hits,
};
}
function difficult(history, lang, variant) {
const stats = new Map(), chars = map(lang,variant).byChar;
for (const run of history.slice(0,20)) {
for (const field of ['hits','misses']) {
for (const [k,v] of Object.entries(run[field] || {})) {
if (!chars[k]) continue;
const base = k.toLowerCase();
if (!stats.has(base)) stats.set(base,{key:base,hits:0,misses:0,capitals:0});
stats.get(base)[field] += v;
if (field==='misses' && base!==k) stats.get(base).capitals+=v;
}
}
}
return [...stats.values()].filter(r=>r.misses>0)
.sort((a,b)=>(b.misses/(b.hits+6))-(a.misses/(a.hits+6)) || b.misses-a.misses);
}
function weakDrill(items,pool,rand = Math.random) {
const mix = [];
if (!items.length) return '';
const keys = items.slice(0,5).map(x=>x.key);
const selected = new Set();
for (const c of keys) {
const candidates = shuffle(pool.filter(w=>w.includes(c)),rand);
for (const w of candidates.slice(0,12)) selected.add(w);
}
const candidates = selected.size ? [...selected] : pool;
for (let i=0;i<24;i++) {
const idx = i%keys.length;
const c = keys[idx];
const upper = items[idx].capitals && (items[idx].capitals === items[idx].misses ||
Math.floor(i/keys.length)%2===0);
const related = candidates.filter(w=>w.includes(c) && w!==mix.at(-1));
const word = choice(related.length ? related : candidates,rand);
if (c === ' ' || word.includes(c)) mix.push(upper?word.replace(c,c.toUpperCase()):word);
else if (isLetter(c)) mix.push((upper?c.toUpperCase():c)+word[0]+c);
else mix.push(word+c);
}
return mix.join(' ');
}
return { codes, map, isLetter, fingerNames, stroke, cleanText, shuffle, words, lines,
percent, speed, formatTime, dayKey, exercise, enter, backspace, result, difficult, weakDrill };
})();

"use strict";
const Course = (() => {
const ru = [
['Основной ряд', 'ФЫВА ОЛДЖ', 'Найдите выступы на А и О указательными пальцами.',
"фыва олдж фыва олдж фыва олдж ао вл ыд фж ао вл ыд фж фыва олдж ава оло ывы длд фа ож фыва олдж"],
['Точки опоры', 'А О В Л', 'Найдите выступы на А и О указательными пальцами.',
"ао оа ао оа ава оло вл лв ва ло ов ла ал во вал вол овал вала лава лов вола волов вала вол лава овал"],
['Края ряда', 'Ф Ы Д Ж', 'Подключите безымянные пальцы и мизинцы.',
"фы дж фы дж фа ож ыв лд ыа од жо аф да ад вы лы дал два вода жало ложа лыжа воды ждал дало овод вдова"],
['В центре', 'П Р', 'Тянитесь к П и Р указательными и возвращайтесь на А и О.',
"ап ор ап ор па ро ра по пар пора пара дар двор дрова право повар провод вода пропала фара плов правда лавра довод опора рад парад"],
['Правый мизинец', 'Э', 'Нажимайте Э мизинцем и возвращайтесь на Ж.',
"жэ жэ эж эж эо оэ эр ра па рэ да эра эфа эра рада эра пара двор опора дрова фара провод вода жало правда"],
['Первые слова', 'ФЫВАП РОЛДЖЭ', 'Держите кисти свободно. Пробел нажимайте большим пальцем.',
"папа дал дрова вода попала во двор повар подал плов два овала пара фар папа продал дрова"],
['Ряд выше', 'К Е Н Г', 'Перемещайте вверх только указательные пальцы.',
"ак ае он ог ка еа но го кран река гора нора парк дорога канал гонка глава доклад полка океан волна право вода"],
['Средние пальцы', 'У Ш', 'К У тянется левый средний палец, к Ш — правый.',
"ву лш ув шл ша уш ура шаг круг шар шапка рука ушко школа груша дорог урок шар упал на луг у окна лежала груша"],
['Безымянные пальцы', 'Ц Щ', 'После Ц и Щ возвращайте пальцы на Ы и Д.',
"ыц дщ цы щд ща ещ ца цу цена царевна плащ щука щедро дворец палец конец щека роща щегол плащ упал на пол у окна"],
['Верхние углы', 'Й З', 'Нажимайте Й и З мизинцами. Не поворачивайте кисти.',
"фй жз йф зж ой ай за зо знай край зал зерно звон поезд герой озеро зона на озере звонко запел щегол за рекой зеленел парк"],
['Редкие буквы', 'Х Ъ Ё', 'К Х и Ъ тянется правый мизинец. Найдите Ё на схеме.',
"жх жъ жа хо хе эх хохолок хор холод воздух ход лёд ёж ёлка клён орёл подъезд разъезд подъехал поезд ёж нашёл орех под ёлкой"],
['Два ряда', 'ЙЦУКЕН ГШЩЗХЪЁ', 'Пробуйте читать на слово вперёд.',
"за дорогой зеленел клён под горой река делала круг над рощей два орла вдалеке горел огонёк"],
['Нижний ряд', 'М И Т Ь', 'Перенесите указательные пальцы вниз и верните на выступы.',
"ам аи от оь ма им то ть мир порт лить мать лето полёт лететь миг метка утро тень тепло пилот мотор мимо идти по тропе к тихой гавани"],
['Шаг вниз', 'С Б', 'Соедините В с С и Л с Б движением средних пальцев.',
"вс лб св бл са бо собака свет берег облако самолёт скорость салон небо близко белый снег с высоты видно всё побережье"],
['Ещё две буквы', 'Ч Ю', 'Левый безымянный нажимает Ч, правый — Ю.',
"ыч дю чы юд ча чу чаю луч ключ часы чуть юг чудо ночью лечу через тучи включаю свет и читаю книгу хочу увидеть синюю реку"],
['Алфавит целиком', 'Я', 'К Я тянется левый мизинец. Теперь вам доступны все буквы.',
"фя яф яма якорь семья маяк ясное утро яхта яркая заря съешь ещё этих мягких французских булок да выпей чаю я люблю путешествия"],
['Ровный темп', 'А — Я', 'Смотрите на текст и держите удобный темп.',
"первый луч солнца коснулся крыла машины на дороге стали похожи на точки а между облаками показалось озеро от его края до самых гор тянулась узкая лента реки"],
['Заглавные буквы', '⇧ А — Я', 'Зажимайте Shift мизинцем другой руки.',
"Анна Олег Лев Нина Илья Софья Яна Кира Фёдор Москва Омск Тула Сочи Казань Уфа Пермь Волга Алтай Ладога Байкал Южный Урал"],
['Точка и запятая', '. ,', 'Следите за подсветкой Shift и нужной клавиши.',
"Небо прояснилось, и мы увидели берег. Самолёт лёг на курс. Под крылом мелькнули лес, река и узкая тропа. Вот и знакомая бухта. Дома нас уже ждут."],
['Знаки препинания', '! ? : - ;', 'Сохраняйте ритм перед короткими паузами в тексте.',
"Куда летим? На север! В рюкзаке всё на месте: карта, книга и термос. Путь неблизкий, зато какой вид! Где-то внизу синеет озеро; за ним виднеется лес."],
['Цифры', '1 2 3 4 5 6 7 8 9 0', 'Тянитесь к верхнему ряду, затем возвращайтесь на основной.',
"ф1 ы2 в3 а4 а5 о6 о7 л8 д9 ж0 12 34 56 78 90 10 20 30 40 50 60 70 80 90 100 2026 1975 314 287 925 648 1024 4096"],
['Контрольный полёт', 'Аа 09 . , ! ?', 'Соберите всё вместе. Точность важнее скорости.',
"Вылет в 7:45. До острова 820 километров, всего 1 час и 20 минут в пути. Я сижу у окна в 12 ряду. Видишь, как солнце отражается в море? Как же красиво! Ещё один вираж, и мы на месте."],
];
const en = [
['Основной ряд', 'ASDF JKL;', 'Найдите выступы на F и J указательными пальцами.',
"asdf jkl; asdf jkl; asdf jkl; fj dk sl a; fj dk sl a; asdf jkl; a sad lad dad adds a flask asdf jkl;"],
['Точки опоры', 'F J D K', 'Найдите выступы на F и J указательными пальцами.',
"fj jf fj jf dk kd dk kd fd jk df kj ff jj dd kk fdf jkj dfd kjk fad dad add ask fall lass flask"],
['Края ряда', 'A S L ;', 'Подключите безымянные пальцы и мизинцы.',
"as l; sa ;l al la sl ls a; ;a sad lad ask salad all fall lad dad adds dad asks a lad; a sad fall"],
['В центре', 'G H', 'К G и H тянитесь указательными пальцами.',
"fg jh gf hj gh hg had has gas glass hall ash half flag glad dash flash a glass hall a glad dad has a flag"],
['Правый мизинец', "'", 'Верните мизинец на точку с запятой после апострофа.',
"l; ;' '; l; dad's dad's flask dad's flag a lad's salad a lass has a glass a flag falls ash has a flash"],
['Первые слова', 'ASDFG HJKL;', 'Пробел нажимайте большим пальцем.',
"dad adds a salad a lad has a flask a flag falls half a glass a dash a flash a glass hall"],
['Ряд выше', 'R T Y U', 'Перемещайте вверх только указательные пальцы.',
"fr ft jy ju rf tf yj uj try fly sky art dry day grass star yard dust flat last fast study stay trust a dark sky"],
['Средние пальцы', 'E I', 'Поднимайте левый средний палец к E, правый к I.',
"de ki ed ik red tire field free flight air kite light side fresh light a little kite flies high"],
['Безымянные пальцы', 'W O', 'После W и O возвращайте пальцы на S и L.',
"sw lo ws ol wow glow slow wood flow west world soft road follow a yellow star to the white shore"],
['Верхние углы', 'Q P', 'Нажимайте Q и P мизинцами. Не поворачивайте кисти.',
"aq ;p qa p; quiet quite quill quest part paper play pure pilot pretty people a quiet pilot reads a paper"],
['Рядом с центром', 'V B N M', 'Указательные пальцы опускаются к V, B, N и M.',
"fv fb jn jm vf bf nj mj view bird move time home name moon above waves plane begin into the morning sun"],
['Слова в пути', 'QWERTY', 'Пробуйте читать на слово вперёд.',
"the first rays of warm light fill the room we make our way to the gate and wait for the plane to land"],
['Нижний ряд', 'C ,', 'Соедините D с C и K с запятой движением средних пальцев.',
"dc k, cd ,k calm clear cool city ice coast cabin cloud a clear blue sky, a calm ocean, a cool wind"],
['Шаг вниз', 'X .', 'Левый безымянный нажимает X, правый — точку.',
"sx l. xs .l wax box six mix next exit fox extra exact explore. take the next exit. a fox is on the path."],
['Ещё две клавиши', 'Z /', 'Тянитесь к Z и косой черте мизинцами.',
"az ;/ za /; zoom zone size zero breeze lazy puzzle jazz zebra zigzag west/east north/south left/right"],
['Алфавит целиком', 'A — Z', 'Сочетайте движения всех пальцев.',
"the quick brown fox jumps over the lazy dog. pack my box with five dozen liquor jugs. a wizard flies above a quiet city."],
['Ровный темп', 'A — Z', 'Смотрите на текст и держите удобный темп.',
"the lights of the city are far behind us. through a gap in the clouds i see a golden field and a river that winds its way to the sea."],
['Заглавные буквы', '⇧ A — Z', 'Зажимайте Shift мизинцем другой руки.',
"Anna Sam Lucy John Julia Victor Daniel Emma Tom Lily London Dublin Rome Berlin Boston Tokyo York Sydney Kenya Norway Peru Spain Iceland"],
['Точка и запятая', '. ,', 'Не пропускайте пробелы между предложениями.',
"It is quiet in the cabin. I see a lake, a river and the outline of a small island. In a few minutes, we will fly over the ocean."],
['Знаки препинания', '! ? : - ;', 'Сохраняйте ритм перед короткими паузами в тексте.',
"Ready to go? Yes! Here is my list: a map, a pen and a camera. The route is long; the views are worth it. What a day!"],
['Цифры', '1 2 3 4 5 6 7 8 9 0', 'Тянитесь к верхнему ряду, затем возвращайтесь на основной.',
"a1 s2 d3 f4 f5 j6 j7 k8 l9 ;0 12 34 56 78 90 10 20 30 40 50 60 70 80 90 100 2026 1975 314 287 925 648 1024 4096"],
['Контрольный полёт', 'Aa 09 . , ! ?', 'Соберите всё вместе. Точность важнее скорости.',
"Flight 218 leaves at 7:45. My seat is 12A. We have 820 miles to go and a tailwind to help us along. Can you see the sun on the water? What a view! In two hours we will be home."],
];
const lessons = Object.fromEntries(Object.entries({ru,en}).map(([lang, entries]) => [lang,entries.map(
([title,keys,caption,text],i) => ({id:'lesson-'+(i+1),type:'lesson',title,keys,caption,text})
)]));
return {lessons};
})();

"use strict";
const Stages = {
ru: [
['ао оа ао оа аа оо ао оа', 'ав ва ол ло ыв ва лд дл фы вы дж жд фыва олдж', 'ао вл ыд фж фа ож фыва олдж вол два лава жало вода овал фыва олдж'],
['аа оо ао оа ав ол ва ло ава оло', 'ав ло ва ол ов ла во ал вл лв вал вол овал лава', 'ов во ав ва ол ло ал ла лава овал вал вол вала олово вола лава овал'],
['ыд ды фж жф фы дж фы дж аф ож', 'фы ыф ыв вы жд дж лд дл фа жо фал ждал два лыжа', 'ждал два жало фал воды вдова дала дало ложа фалда жало лыжа фыва олдж'],
['апа оро апа оро па ар ро оп', 'па по пра про пар пол род ров пр пл вд дв др двор', 'папа прав повар подал плов пара дров пропала во двор попала вода'],
['жэ эж жэж оэ эо дэ эд лэ эл', 'эф фа эра рэ эр да эва рад эда ар эд эфа эра', 'эра эфа эра вода пара фара повар продал плов овал эра дрова парад'],
['вал вол два воды ждал фара повар', 'дал дрова дал плов подал плов продал два овала', 'повар ждал папа дал дрова повар подал плов вода попала во двор'],
['ака аеа оно ого ак ае он ог', 'кр ра ан кран ре ка река го ра гора но ра нора', 'в парке река гора дорога канал город далеко на горе ограда река'],
['вув лшл ву лш ув шл уша ша шу', 'ур ру уш шу ку рук круг гру ша груша шап ка школа', 'у окна груша у парка школа шаг в гору шапка упала на пол'],
['ыцы дщд ыц дщ цы щд ца ща ще', 'це на цена ца цу ща ще ка щека ро ща роща плащ', 'щука цена плащ царевна во дворце палец щека у дворца роща'],
['фйф жзж фй жз йф зж ой ай за зо', 'край герой родной знай за л зал зво н звон озеро', 'за горой река родной край у вокзала поезд звонко запел щегол'],
['жхж жъж эх ох хе ха подъ ёж лёд', 'ехал въехал подъезд орёл клён ёлка орех хор холод', 'подъехал поезд у подъезда ёж нашёл орех над рекой орёл под горой лёд'],
['река роща город поезд орёл щука', 'край озера дорога в город у подъезда клён в роще ёж', 'за рекой гора дорога за горой у вокзала поезд над рекой орёл'],
['ама аиа ото оьо ам аи от оь им ть', 'ми иг миг ли ит ть лить ле то лето по лёт полёт', 'утром пилот открыл карту далеко на горизонте видна гавань над горой туман'],
['всв лбл вс лб св бл са бо се бе', 'со ва сова бе рег берег об ла ко облако ско рость', 'самолёт летит близко к берегу сквозь облака видно посёлок и белый след лодки'],
['ычы дюд ыч дю чы юд ча чу лю юг', 'ча сы часы ту чи тучи клю ч ключ лу ч луч лечу', 'ночью лечу через тучи включаю свет и читаю книгу о путешествии на юг'],
['фяф яф фя ая ям яр яс яй як яч', 'якорь маяк моя семья яхта яркая заря земля друзья', 'я вижу маяк и яркие огни на берегу моя семья ждёт меня у старого причала'],
['ветер крыло небо поле море река', 'над водой за рекой под крылом на краю поля у окна', 'мы летим над лесом под нами ручей рисует петли на песке за поворотом тихо блестит река'],
['Аа Оо Вв Лл Мм Тт Кк Гг Яя Бб', 'Анна Ольга Москва Волга Байкал Алтай Казань Тула', 'Лена и Игорь едут из Омска в Пермь Надя и Глеб летят из Москвы на Алтай'],
['да, нет. лес, дом. раз, два.', 'Утро. Солнце, облака, горы. Внизу озеро и лес.', 'Мы взлетели, и город исчез в тумане. Слева река, а справа лес. У окна сидит Оля.'],
['Да! Где? Вес: два. кто-то раз; два', 'Где мы? Вот карта! На ней два пути: лес и берег. Юго-запад.', 'Кто-то крикнул: пора! Ты готов? Скоро взлёт. Небо ясное; вдали видны горы.'],
['ф1 ы2 в3 а4 а5 о6 о7 л8 д9 ж0', '10 29 38 47 56 65 74 83 92 01 2026 718 460 935', 'Рейс 407. Выход 16. Вылет в 08:35. Место 2 у окна. До посадки 19 минут.'],
['Аа Бб Вв Гг Яя 10 24 58 73 96', 'Рейс 52. Время: 17:40. Летим на юг? Да! Путь займёт 3 часа.', 'В 6:25 мы вылетели из Казани. На борту 48 человек. Где-то внизу река, мост и поля. Ещё 7 минут, и мы в Сочи!']
],
en: [
['fj jf fj jf ff jj fj jf', 'fd df jk kj sd ds kl lk as sa l; ;l asdf jkl;', 'fj dk sl a; af j; asdf jkl; lad sad ask add dad fall flask asdf jkl;'],
['ff jj fj jf fd jk df kj fdf jkj', 'fj dk jf kd fd jk df kj dj kf fad dad add ask', 'fd jk jf dk fj kd fdf jkj dad adds a flask a sad lad falls'],
['sl ls a; ;a as l; sa ;l af j;', 'as sa sl la ll ad da fa fl sal sad lad lass salad', 'a lad asks dad a sad dad adds a salad a flask falls; all fall'],
['fgf jhj fg jh gf hj gh hg ha ga', 'ha has had gl glass fl flag sh ash half dash flash', 'a glad lad has a glass flask a flag falls dad adds half a glass'],
[";' '; ;'; l' 'l a' 's d' 's", "dad dad's lad lad's glass dad's glass a lad's flag", "dad's salad a lad's flask a lass has dad's glass a lad's flag falls"],
['ask dad flask flag salad glad glass', 'has a flask has a flag half a glass a glad lad', "a lad has dad's flask a lass has a flag dad adds a dash a glass falls"],
['frf ftf jyj juj fr ft jy ju rf tf', 'ar art dr dry fl fly tr try sky star day grass yard', 'a dark sky a star at dusk a dry yard a fast start fly far'],
['ded kik de ki ed ik ei ie di ke', 're red fi fire li light ti tie ri ride ki kite', 'the sky is red a little kite flies high a girl sees the first light'],
['sws lol sw lo ws ol we ow wo so', 'ow low glow slow flow wi with wide white yellow', 'we follow the white road to the west the lights glow at the shore'],
['aqa ;p; aq ;p qa p; qu up pp op', 'qu quiet quite quest pa paper pl play pi pilot', 'a quiet pilot sits at the gate a yellow kite flies past the tower'],
['fvf fbf jnj jmj fv fb jn jm vb nm', 'vi view bi bird mo moon na name wa wave pl plane', 'a bird moves over the bay a plane flies above the waves in the morning'],
['morning night window light plane wing', 'on the way home over the hills in the morning sky', 'we wait for the plane in the warm light of morning a bird flies past the window'],
['dcd k,k dc k, cd ,k ca co ci ce', 'ca cabin cl cloud city clear cool coast air, sea', 'a blue sky, a calm sea, a clear view of the coast, a cool wind in the cabin'],
['sxs l.l sx l. xs .l ex ax ox ix', 'ox box fox six. exit next. mix wax. exact extra.', 'a fox runs past the cabin. we take the next exit. six boxes wait by the gate.'],
['aza ;/; az ;/ za /; zo zi ze zz', 'zone zoom zero lazy jazz east/west day/night yes/no', 'north/south. a zebra zigzags past the zoo. a lazy dog naps in a warm breeze.'],
['quick brown fox jumps lazy dog', 'vivid views quiet jazz bright sky frozen lake', 'a quick fox jumps over six boxes. a jazz band plays by the river. the sky is clear.'],
['wing sky cloud river fields horizon', 'over the water under the wing beside the river', 'the river turns slowly below us. the sun paints the hills gold and lights up a narrow road to the sea.'],
['Aa Ss Dd Ff Jj Kk Ll Qq Ww Ee Rr', 'Anna Sam Tim Jane Rome London New York Berlin', 'Emma and James fly from Paris to London Lucy and Will take a train to York'],
['Yes, no. Sea, air. One, two.', 'We see clouds, fields and trees. The air is warm.', 'Below us, a river curves through the valley. I see a bridge, a car and a small white house.'],
['Yes! Who? Time: ten. in-flight go; stop', 'What a view! Ready? Bring three things: a map, a hat and a coat.', 'Where is my bag? Here it is! My list: a pen, a map and a book. We check in; the flight is on time.'],
['a1 s2 d3 f4 f5 j6 j7 k8 l9 ;0', '10 29 38 47 56 65 74 83 92 01 2026 718 460 935', 'Flight 407. Gate 16. We leave at 08:35. My seat is 2A. We land in 19 minutes.'],
['Aa Bb Cc Qq Yy 10 24 58 73 96', 'Gate 32. Time: 18:40. Are we ready? Yes! Our flight takes 2 hours.', 'At 6:25 we leave London on flight 48. The sky is clear, and I see a river far below. Can you see the coast? Only 7 minutes to go!']
]
};

"use strict";
const Coach = (() => {
const names=['Разминка','Связки','Практика','Проверка'];
const intervals=[1,3,7];
const goal=95;
const day=(date=new Date())=>Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;
const label=n=>new Date(n*86400000).toLocaleDateString('ru-RU',{day:'numeric',month:'long',timeZone:'UTC'});
function indexOf(id) {
const i=Number(/^(?:lesson|review)-([1-9]\d?)$/.exec(id)?.[1])-1;
return i>=0 && i<Course.lessons.ru.length ? i : -1;
}
const lessonId=id=>'lesson-'+(indexOf(id)+1);
const isReview=id=>id.startsWith('review-');
function due(p,today=day()) {
return Object.keys(p.finished).filter(id=>id.startsWith('lesson-') && indexOf(id)>=0 &&
Number.isInteger(p.path[id]?.due) && p.path[id].due<=today)
.sort((a,b)=>p.path[a].due-p.path[b].due || indexOf(a)-indexOf(b));
}
function next(p,lang,after=-1) {
const list=Course.lessons[lang];
return [...list.slice(after+1),...list.slice(0,after+1)].find(l=>!p.finished[l.id])?.id || '';
}
function texts(lang,i) {
const [intro,links,test]=Stages[lang][i];
return [intro,links,Course.lessons[lang][i].text,test];
}
function caption(lang,i,n) {
const lesson=Course.lessons[lang][i];
if(n===0) return lesson.caption;
if(n===1) {
if(!i) return lang==='ru'?'Расставьте пальцы по ряду ФЫВА и ОЛДЖ.':'Держите левую руку на ASDF, правую на JKL;';
return [
'Соединяйте пары плавно, возвращая пальцы на место.',
'Соединяйте буквы в слова. Пробел нажимайте большим пальцем.',
'Смотрите на следующую пару, пока печатаете текущую.',
'Ведите взгляд на слово вперёд. Пробел тоже часть ритма.'
][i<5?0:i<11?1:i<16?2:3];
}
if(n===2) return i<3?'Чередуйте руки. После каждого слова давайте кистям отдохнуть.':
i===17?'Для заглавной буквы зажмите Shift противоположной рукой.':
i===20?'Нащупайте цифры, затем верните пальцы на основной ряд.':
i>17?'Сохраняйте ритм на пробелах и знаках препинания.':
'Читайте слово целиком. Если ошиблись, нажмите нужную клавишу.';
return 'Цель — точность от 95%. Старайтесь смотреть только на текст.';
}
function trouble(s) {
return Object.entries(s.misses).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([key])=>{
const at=s.firstMiss?.[key]??s.text.indexOf(key);
const left=s.text.slice(0,at).split(' ').at(-1);
const right=s.text.slice(at+1).split(' ')[0];
const pair=key===' '?left.slice(-1)+' '+right[0]:left?left.at(-1)+key:key+right.slice(0,1);
return {key,pair,word:left+key+right};
});
}
function drill(faults) {
const bundles=faults.map(({key,pair,word})=>[key===' '?pair:key+key,pair,pair,word]);
return [...bundles.flat(),...faults.map(f=>f.pair),...faults.map(f=>f.word)].join(' ');
}
function recall(text,turn) {
const [intro,links,practice,test]=text;
return [links+' '+test, intro+' '+practice, test+' '+links][Math.min(turn,2)];
}
function make(p,lang,id) {
const i=indexOf(id), l=Course.lessons[lang][i];
const state=p.path[id]||{}, course=p.path[l.id]||{};
const review=isReview(id), step=state.step||0;
const turn=course.turn||0;
const list=texts(lang,i);
const active=state.repair?.length>0;
const focus=active?state.repair:(state.focus||course.focus||[]);
const lead=focus.map(f=>f.pair+' '+f.word).join(' ');
const basic=review?recall(list,turn):list[step];
const text=active?drill(focus):lead?lead+' '+basic:basic;
const name=active?'Работа над ошибками':review?'Повторение '+Math.min(3,turn+1)+' из 3':names[step];
const tip=active?'Сначала трудная связка, затем слово. Дальше вернёмся к заданию.':
review?'Вспомните движения без спешки. Цель — 95% точности.':caption(lang,i,step);
return {id,type:review?'review':'lesson',title:l.title,caption:tip,text,name,step,active};
}
function advance(p,lang,s,run,today=day()) {
const id=s.id, i=indexOf(id), review=isReview(id);
const skill=lessonId(id);
const plan=p.path[id]??={step:0};
const record=p.path[skill];
const previous=plan.step||0;
const faults=trouble(s);
const repeated=Object.values(s.misses).some(v=>v>1);
const passed=(run.attempts-run.errors)*100>=goal*run.attempts && !repeated;
const status={previous,faults,repeated,review};
p.active=id;
if(plan.repair?.length) {
delete plan.repair;
return {...status,kind:'retry'};
}
if(!passed) {
plan.repair=faults;
return {...status,kind:'repair'};
}
if(review) {
record.turn=Math.min(intervals.length,(record.turn||0)+1);
record.focus=faults;
if(record.turn<intervals.length) record.due=today+intervals[record.turn];
else delete record.due;
delete p.path[id];
p.active=plan.returnTo||next(p,lang)||skill;
return {...status,kind:'reviewed',due:record.due};
}
plan.focus=faults;
if(previous<names.length-1) {
plan.step=previous+1;
return {...status,kind:'step'};
}
plan.step=0;
if(!p.finished[id]) {
plan.turn=0;
plan.due=today+intervals[0];
}
const best=p.finished[id];
p.finished[id]={accuracy:Math.max(best?.accuracy||0,run.accuracy),speed:Math.max(best?.speed||0,run.speed)};
const following=next(p,lang,i);
p.active=following||id;
return {...status,kind:'mastered',due:plan.due,done:!following};
}
function startReview(p,id,today=day()) {
if(!due(p,today).includes(id)) return '';
const review='review-'+(indexOf(id)+1);
const plan=p.path[review]??={step:0};
if(p.active!==review) plan.returnTo=isReview(p.active)?p.path[p.active]?.returnTo||id:p.active;
return review;
}
return {names,intervals,goal,day,label,indexOf,lessonId,isReview,due,next,texts,trouble,make,advance,startReview};
})();

"use strict";
const Journal=(()=>{
const storageName='avrovdenis.polet.v2';
const format='polet-course-v2';
const empty=()=>({active:'lesson-1',slots:{},history:[],finished:{},path:{},totals:{count:0,ms:0,runs:0,best:0}});
const check=ok=>{if(!ok) throw Error('Неверный формат прогресса Полёта')};
const object=v=>v && typeof v==='object' && !Array.isArray(v) &&
(Object.getPrototypeOf(v)===Object.prototype||Object.getPrototypeOf(v)===null) &&
!Object.hasOwn(v,'__proto__') && !Object.hasOwn(v,'constructor') && !Object.hasOwn(v,'prototype') &&
Object.keys(v).length<=160;
const label=(s,len)=>typeof s==='string' && s.length<=len;
function num(n,max=Number.MAX_SAFE_INTEGER) {
check(Number.isFinite(n) && n>=0 && n<=max);
return n;
}
const count=(n,max)=>{check(Number.isInteger(n));return num(n,max)};
function prefs(o={}) {
const options={variant:['pc','mac'],theme:['night','day'],size:[.86,1,1.16],
sound:[true,false],colors:[true,false],showBoard:[true,false],guide:[true,false],autoPause:[true,false]};
return Object.fromEntries(Object.entries(options).filter(([k,values])=>values.includes(o?.[k])).map(([k])=>[k,o[k]]));
}
function restore(data,portable=true) {
check(object(data) && (data.settings==null||object(data.settings)));
const old=data?.version===1;
check((old || data?.format===format && data.version===2) && ['ru','en'].includes(data.lang));
const settings=prefs(data.settings);
function read(lang) {
const src=data[lang], p=empty();
check(object(src)&&object(src.finished)&&object(src.totals)&&Array.isArray(src.history)&&
(src.slots==null||object(src.slots))&&(old||src.history.length<=500));
const allowed=Engine.map(lang,settings.variant).byChar;
const archived={...Engine.map(lang,'pc').byChar,...Engine.map(lang,'mac').byChar};
const valid=(s,n=160)=>label(s,n) && s.length>0 && [...s].every(c=>Object.hasOwn(allowed,c));
function map(o,limit=10000000,alphabet=allowed) {
check(object(o));
return Object.fromEntries(Object.entries(o).map(([k,v])=>{check(k.length===1&&Object.hasOwn(alphabet,k));return [k,count(v,limit)]}));
}
function faults(list) {
check(Array.isArray(list) && list.length<=3);
return list.map(entry=>{
check(object(entry));
const {key,pair,word}=entry;
check(valid(key,1)&&valid(pair,3)&&valid(word,64)&&word.includes(key)&&pair.includes(key));
return {key,pair,word};
});
}
const isLesson=id=>typeof id==='string'&&Coach.indexOf(id)!==-1;
const extra=/^(?:text-(?:[1-9]|1[0-4])|custom|timed|words|weak)$/;
const kind=id=>isLesson(id)?(Coach.isReview(id)?'review':'lesson'):id.startsWith('text-')?'text':id;
const permitted=id=>isLesson(id)||(!portable&&typeof id==='string'&&extra.test(id));
for(const k of Object.keys(p.totals)) p.totals[k]=count(src.totals[k]);
for(const [id,score] of Object.entries(src.finished)) {
if(!isLesson(id)&&!extra.test(id))continue;
check(object(score));
const accuracy=num(score.accuracy,100), speed=count(score.speed);
if(old && isLesson(id)) {
if(accuracy>=Coach.goal) p.path[id]={step:3};
} else p.finished[id]={accuracy,speed};
}
p.history=src.history.slice(0,500).map(r=>{
check(object(r)&&label(r.title,180)&&label(r.id,16)&&(isLesson(r.id)||extra.test(r.id)));
const type=kind(r.id);
check(old||r.type===type);
const when=count(r.when,8e15);
return {id:r.id,type,title:r.title,when,date:Engine.dayKey(new Date(when)),
count:count(r.count),ms:count(r.ms),attempts:count(r.attempts),errors:count(r.errors),
accuracy:num(r.accuracy,100),speed:count(r.speed),misses:map(r.misses,1e7,archived),hits:map(r.hits,1e7,archived)};
});
if(!old) {
check(object(src.path));
for(const [id,r] of Object.entries(src.path)) {
check(isLesson(id)&&object(r));
const plan={step:count(r.step,3)};
if(r.focus) plan.focus=faults(r.focus);
if(r.repair) plan.repair=faults(r.repair);
if(r.turn!=null)plan.turn=count(r.turn,3);
if(r.due!=null)plan.due=count(r.due,100000);
if(permitted(r.returnTo)&&!Coach.isReview(r.returnTo))plan.returnTo=r.returnTo;
if(Coach.isReview(id))check(p.finished[Coach.lessonId(id)]&&src.path[Coach.lessonId(id)]?.due!=null);
p.path[id]=plan;
}
}
for(const [id,s] of Object.entries(src.slots||{})) {
if(!permitted(id)||old)continue;
check(object(s));
if(!s.attempts)continue;
let item;
if(isLesson(id)) {
if(Coach.isReview(id))check(p.finished[Coach.lessonId(id)]&&p.path[id]);
item=Coach.make(p,lang,id);
if(s.text!==undefined && item.text!==s.text)continue;
} else {
check(s.id===id&&label(s.title,180)&&label(s.caption,512)&&valid(s.text,100000));
item={id,type:kind(id),title:s.title,caption:s.caption,text:s.text,
amount:num(s.amount,600),limit:num(s.limit,600000)};
}
if(count(s.pos)>=item.text.length)continue;
const slot=Engine.exercise(item);
slot.pos=count(s.pos);slot.elapsed=num(s.elapsed);slot.attempts=count(s.attempts);
slot.errors=count(s.errors,slot.attempts);
slot.hits=map(s.hits);slot.misses=map(s.misses);slot.firstMiss=map(s.firstMiss||{},slot.text.length-1);
const sum=m=>Object.values(m).reduce((n,v)=>n+v,0);
check(sum(slot.misses)===slot.errors&&sum(slot.hits)+slot.errors===slot.attempts);
if(isLesson(id))for(const k of Object.keys(slot.misses))check(item.text[slot.firstMiss[k]]===k);
p.slots[id]=slot;
}
if(permitted(src.active)&&(!Coach.isReview(src.active)||p.path[src.active])) p.active=src.active;
else p.active=Coach.next(p,lang)||'lesson-1';
return p;
}
return {format,version:2,settings,lang:data.lang,ru:read('ru'),en:read('en')};
}
function exportData(state) {
const portable=restore(state,true);
for(const lang of ['ru','en']) {
for(const slot of Object.values(portable[lang].slots))delete slot.text;
}
return JSON.stringify(portable);
}
return {format,key:storageName,empty,restore,exportData};
})();

"use strict";
const Practice = (() => {
const cleanPool = str=>[...new Set(str.trim().split(/\s+/))];
const pool = {
ru:cleanPool(`
мы ты они вы я он она день вечер ночь утро мир всё путь дом свет город лес домик кот кошка собака дверь
друг книга вода кофе чай сахар хлеб сыр соль ложка рыба обед окно воздух небо море лето дождь снег
солнце лучи ветер облако городок станция двор дорога поле тропа ручей парк лист земля река горы вершина
стена слово язык дело время имя письмо вопрос ответ сила линия рука песня люди год век звук ключ игра
раз два три десять минут час месяц апрель июнь август суббота пятница зима весна осень вчера сегодня завтра
глаз лицо тепло свежесть запах нежность радость взгляд улыбка мечта чудо огонь зонт вода вечер тишина
бумага ручка стол лампа кресло тетрадь открытка телефон экран звонок память мысль свет идея ритм голос
облака поезд карта билет время самолёт крылья высота полёт посадка пилот стюард флаг страна север восток
юг запад остров точка берег озеро океан дно песок лодка волна порт рейс хвост мотор багаж маяк мост
пассажир окно место выход вход ряд поворот полоса скорость маршрут компас путь сторона попутчик путешествие
апрель июль мороз иней шум сосна клён ёлка дерево крыша трава яблоко мёд лесник ёж заяц лиса волк белка
воробей птица орёл ветерок ручей вода зверь облако дождик холм двор парк небо улица площадь центр дом
этаж крыша кухня утро молоко завтрак булочка блин ягода чайник синий красный зелёный белый мягкий новый
важный добрый тёплый простой большой малый маленький быстрый тихий хороший ясный старый длинный дальний
главный первый второй последний ранний лёгкий близкий круглый высокий сильный ровный светлый трудный знакомый
беречь знать помнить учить печатать играть писать читать думать жить стать видеть верить лететь ехать плыть
слушать говорить считать уметь смеяться ждать бежать сидеть идти дышать мечтать выбирать нести найти открыть
взять сделать налить кормить поднять успеть любит сияет идёт летит видит спит стоит едет можно нужно приятно
легко точно только снова прямо рядом быстро тихо вдруг вместе немного далеко совсем близко рано уже пока сейчас
потом иногда везде давно вверх вниз всегда вперёд часто опять после очень чаще особенно сразу иногда каждый
этот тот мой твой ваш свой наш ещё чем весь другой между когда перед если без для про под от до там где
сюда как около тоже тогда лишь или но чтобы кто что почему это уже даже через вот над при никогда всегда
поездка спорт бег финиш старт круг подъём съёмка объём объект подъезд съезд объявление разъезд ёжик расчёт
мяч чаша чайка юла юность уют юбка школа ищу вещь площадь овощи щётка щенок счастье щука цирк цена цепь цель
форма фотография алфавит фокус фонарь фраза фонтан шар окно чашка журнал жёлтый шум жизнь этаж экран эффект
экскурсия этап этот эхо этаж эскиз этаж чайник большой письмо семья ручка точность успех совет отдых музыка
берёза путешественник чувство внимание история островок решение заметка клавиша ладонь пальцы упражнение
`),
en:cleanPool(`
we you they she he the it them his her their my then these those here there under in on and but from to about
one two three four five six seven eight nine ten zero day night morning moon sun light sky air cloud wind
afternoon evening dawn hill land earth star storm ice snow rain rainbow park tree leaf forest flower spring
green yellow blue red white pink black pretty bright summer winter autumn weather season year hour minute
second week month story page cover pen paper map world letter word question answer memory idea thought
music rhythm phone chair screen desk space place key hand finger arm eye mind brain sport game life heart smile
train station wave beach river mountain water sea hill valley town city street road lake garden tree path
small large high low slow quick fast easy better kind gentle strong young big lucky safe free hot warm cold
quiet soft good clean open close right left home door window chair table light floor room house point view
never only always often after today tomorrow before yesterday already more even very almost over later soon
past first next other little around between through along until near around away early just again with once
have find make will think know learn begin read move change right look feel tell work play run smile fly walk
climb dance hear touch laugh remember arrive travel draw build hold grow call like add listen see believe open
can ask take wait meet go stop start sit try discover live raise write send give say share keep put show help
bird dog cat fox mouse horse sheep fish animal bear rabbit zebra lion jump dog quiet step warm star square
friend family mother father brother sister child life love voice joy laugh bright salt breakfast bread
coffee milk tea cake orange juice dinner lunch food cheese toast apple fish potato fruit spoon bowl cup glass
bus car boat plane wing pilot tail ticket trip vacation weekend flight airport trip sky route train gate bag
road bridge turn track view camera picture path island seat cabin landing engine route north east south west
speed line journey coast country city building tower passenger suitcase village station hotel key quiet time
group person number order part head person time feel step set piece note name example chance hard sound song
story rhythm effort lesson practice pencil book phrase letter typing focus test next speed result learn change
short calm good result improve progress goal quick jump lazy extra easy expect quite example question puzzle
visit amazing travel wait reason wonderful exact letter winter fun joy youth music memory empty joy simple
often sometimes minutes dream wild edge shore ocean hour sight nature world feeling freedom sun evening
mountain light ready beautiful clear imagine horizon gold yellow gentle route wind last after best place quiet
`)
};
const collections = {
ru:[
['У иллюминатора', 'Я выбрал место у окна. На взлёте казалось, что река стоит на месте, а город медленно поворачивается вокруг неё. Вдруг пропали дома и мосты. Несколько секунд за стеклом была только белая мгла. Потом мы вынырнули на солнце, и на самом краю облака я увидел круглую тень нашего самолёта.'],
['Утренний хлеб', 'По субботам сосед открывал пекарню на час раньше. Я узнавал об этом по запаху корицы, который поднимался во двор вместе с утренним туманом. К восьми у дверей уже стояла очередь. Впереди всех неизменно сидел рыжий пёс. Для него в первой партии всегда находилась маленькая булочка.'],
['Тихая бухта', 'К вечеру стих ветер. Мы сложили вёсла на скамейке и дали лодке самой выбрать дорогу. Вода у дальнего берега была почти чёрной. Но стоило опустить ладонь за борт, как с пальцев срывались целые россыпи голубых искр. Мы долго сидели молча и рисовали на воде круги.'],
['Фотография', 'На старом снимке виден вокзал. Справа в кадр въезжает велосипед, а слева женщина в светлом пальто держит над головой букет. Почему так высоко? Я перевернул карточку. Знакомым почерком на обороте было написано, что именно по жёлтым цветам дед и узнал бабушку в толпе.'],
['До рассвета', 'Будильник прозвенел в 4:30. К пяти мы уже вышли на тропу. Луч фонаря выхватывал то камень, то мокрую от росы траву. Когда впереди показался перевал, фонарь больше не понадобился. Первая полоска света легла на склон, и по другую сторону хребта открылась целая страна озёр.'],
['Урок музыки', 'Я никак не мог сыграть последние четыре такта. Пальцы спешили, цеплялись друг за друга, и мелодия каждый раз сбивалась в одном месте. Тогда учитель закрыл крышку рояля и предложил простучать ритм. Мы начали очень медленно. Через пять минут я снова сел за инструмент и доиграл пьесу без остановки.'],
['Чужой город', 'В первый день мы решили обойтись без карты. На каждом перекрёстке выбирали улицу с самым красивым названием. Так переулок Синих крыш вывел нас к реке, а Рыбная площадь привела на книжный рынок. Домой мы вернулись с тремя книгами и точным планом, куда отправимся завтра.'],
['Ночная смена', 'В 23:15 на столе зазвонил телефон. Дежурный сообщил, что на востоке наконец прояснилось. Мы поднялись по узкой лестнице, открыли купол и по очереди приложились к окуляру. В чёрном поле медленно плыл Сатурн. Я и не думал, что между кольцами можно разглядеть тёмную щель!'],
['Забытый блокнот', 'В кармане зимней куртки я нашёл блокнот. На первой странице был список покупок, на второй набросок чайника, а на третьей всего одно слово: вернуться. Куда? Ответ нашёлся в самом конце. К обложке прилип билет на паром и крохотный лепесток горной лаванды.'],
['Мастерская', 'На стене у мастера висело ровно 37 часов. Одни спешили, другие отставали, а маленькая кукушка в углу и вовсе появлялась по собственному расписанию. Я спросил, как он узнаёт точное время. Мастер засмеялся и показал мне узкую полоску солнца на полу. Пора обедать!'],
['Письмо из лета', 'Привет, Маша! Пишу тебе с веранды. Только что прошла гроза, и теперь с крыши падают тяжёлые капли. Под окном спорят два воробья. Вчера мы прошли вдоль берега до самого маяка и нашли там чудесное место для палатки. Приезжай в пятницу, я встречу тебя у станции.'],
['Последний вагон', 'В конце поезда было большое окно. Я стоял у него и смотрел, как две блестящие линии рельсов сходятся за поворотом. Мы проехали тоннель, мост и станцию с коротким названием. Потом на соседней колее появился встречный поезд. Кто-то успел помахать мне рукой. Я тоже помахал, хотя за стеклом уже мелькал лес.'],
['Сад на крыше', 'Однажды на крыше нашего дома появился деревянный ящик с мятой. Через неделю рядом стояли ещё два. К июлю на крыше цвели бархатцы, краснели помидоры и гудели шмели. Вечером жильцы собирались поливать грядки. За двадцать лет в этом доме я впервые узнал, как зовут соседей с пятого этажа.'],
['Полярная почта', 'В ящике у входа лежали открытки и круглый штемпель с рисунком медведя. До ближайшего почтового отделения было 240 километров. Кто же забирает письма? Оказалось, раз в месяц сюда прилетает небольшой самолёт. Он привозит свежие овощи, книги и детали для лодочного мотора, а обратно везёт целый мешок летних приветов.'],
],
en:[
['Между облаками', 'I chose a seat by the window. As the plane climbed, the river seemed to stand still while the city turned slowly around it. Then the bridges and the rooftops were gone. For a moment everything was white. When we came out into the sun, I saw our small shadow racing over the clouds.'],
['Субботнее утро', 'On Saturdays the baker opened his shop an hour early. I could tell by the smell of cinnamon drifting across the yard. By eight a line had formed outside the door. A small brown dog was always first. The baker kept a little roll for him on the corner of the counter.'],
['У берега', 'The wind died down just before sunset. We laid the oars across the seat and let the boat find its own way home. The water looked dark until I dipped my hand over the side. Tiny blue sparks ran off the tips of my fingers. We sat in silence and drew circles in the sea.'],
['Открытка', 'The photo shows a busy station on a bright morning. A man on a bicycle is just entering the frame. On the left a woman holds a bunch of flowers high above her head. I turned the card over. A note on the back explained that my grandfather knew her by the yellow flowers.'],
['На перевале', 'The alarm went off at 4:30. By five we were on the trail. My light moved across wet grass and smooth stones. When we reached the pass, I put it away. The sun was just touching the highest peak, and beyond it we could see dozens of little lakes.'],
['Трудный такт', 'I kept making the same mistake near the end of the song. My fingers were always trying to get ahead of the music. My teacher closed the piano and asked me to tap out the rhythm on the table. We began very slowly. Five minutes later I played the whole song without a pause.'],
['Без карты', 'We left the map in our room. At every corner we picked the street with the most interesting name. Blue Roof Lane took us to the river. Fish Market Square turned out to be full of secondhand books. We came home with three of them and a plan for the next day.'],
['Ночное небо', 'At 11:15 the phone rang. The sky was finally clear to the east. We climbed a narrow flight of stairs and opened the dome. One by one we looked through the telescope. Saturn floated in a field of black. I could even see a dark gap between the rings!'],
['Старая записка', 'There was a notebook in the pocket of my winter coat. The first page held a list of things to buy. The second showed a sketch of a kettle. On the third I had written just two words: go back. But where? Inside the back cover I found a ferry ticket and a small flower.'],
['Часы', 'There were 37 clocks on the wall of the shop. Some ran fast and some ran slow. The wooden bird in the corner seemed to follow a schedule of its own. I asked the owner how he knew the time. He pointed to a thin stripe of sunlight on the floor. Time for lunch!'],
['Письмо другу', 'Dear Sam, the rain has stopped. Two sparrows are arguing on the fence and heavy drops of water are falling from the roof. Yesterday we walked all the way to the lighthouse and found the perfect place for a tent. Come on Friday! I will meet you at the station.'],
['Последний вагон', 'At the very back of the train there was a wide window. I watched two silver rails meet in the distance. We passed a bridge and a station with a short name. A train came the other way and someone waved. I waved back, but by then all I could see was a blur of green.'],
['Крыша дома', 'One day a box of mint appeared on the roof of our building. A week later there were two more. By July we had flowers, bees and bright red tomatoes. Every evening someone went upstairs to water the plants. For the first time in twenty years I knew the names of all my neighbors.'],
['Авиапочта', 'There were postcards in a box by the door. The nearest post office was 150 miles away. Who collected the mail? Once a month a small plane landed on a strip of grass by the lake. It brought books, fresh vegetables and spare parts. On the way back it carried a bag of letters.'],
],
};
const texts = lang=>collections[lang].map(([title,text],i)=>({
id:'text-'+(i+1), type:'text', title, caption:'Читайте на слово вперёд. Сохраняйте удобный ритм.', text
}));
function reviewPool(lang,lessons) {
if (!lessons.length || lessons.length>=16) return pool[lang];
const groups = lessons.flatMap(l=>l.text.toLowerCase().split(' '));
const seen = new Set(groups.join(''));
const vocabulary = pool[lang].filter(word=>[...word].every(c=>seen.has(c)));
return [...new Set([...vocabulary,...groups])];
}
function generate(lang, type, amount, faults=[], lessons=[]) {
const timed=type==='timed', weak=type==='weak';
const title=timed?'На время':weak?'Сложные клавиши':'Случайные слова';
const caption=timed?'Отсчёт начнётся с первого нажатия.':weak?'Повторяем буквы, в которых были ошибки.':'Сосредоточьтесь на точности и ровном темпе.';
return {id:type,type,title,caption,amount,limit:timed?amount*1000:0,
text:weak?Engine.weakDrill(faults,reviewPool(lang,lessons)):Engine.words(pool[lang],timed?150:amount)};
}
return {pool,texts,generate,reviewPool};
})();

"use strict";
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct = n => String(n).replace('.',',')+'%';
let touchShift=false;
const pad = n => String(n).padStart(2,'0');
const buttonIcon = (el,name,title,size=20) => {
el.title=title; el.setAttribute('aria-label',title); el.innerHTML=icon(name,size);
};
let storageLost=false, saveTimer;
function getSaved() {
try {
const raw=localStorage.getItem(Journal.key);
return raw?Journal.restore(JSON.parse(raw),false):null;
} catch {storageLost=true;return null}
}
const saved=getSaved();
const state={
format:Journal.format,version:2,lang:saved?.lang||'ru',
settings:{sound:false,variant:/Mac|iPhone|iPad/.test(navigator.platform)?'mac':'pc',showBoard:true,
colors:true,guide:true,size:1,autoPause:true,...saved?.settings,
theme:document.documentElement.dataset.theme==='dark'?'night':'day'},
ru:saved?.ru||Journal.empty(), en:saved?.en||Journal.empty(),
};
const settings = state.settings;
const book = () => state[state.lang];
const lessons = () => Course.lessons[state.lang];
const keyboard = () => Engine.map(state.lang,settings.variant);
const problems = () => Engine.difficult(book().history,state.lang,settings.variant);
let page='training', tab='course', session, phase='ready', overlay='', runningSince=0, activityAt=0;
let wrong=false, caps=false, pressed=new Map();
let wordCount=25, duration=60, draft='', toastTimeout, clockInterval, lastToast='';
let displayRows=[], rowCursor=-1, liveRows=2, displayedChars=[], lineCapacity=0;
const modal = $('#modal');
const storageMessage='Автосохранение недоступно. Скачайте прогресс в настройках.';
function persist(immediate=false) {
clearTimeout(saveTimer);
const save=()=>{
try {
localStorage.setItem(Journal.key,JSON.stringify(state));
storageLost=false;
} catch {
if(!storageLost) toast(storageMessage,7000);
storageLost=true;
}
};
if(immediate) save();
else saveTimer=setTimeout(save,250);
}
function toast(text,ms=2600) {
const el=$('#toast');
clearTimeout(toastTimeout);
el.textContent=text; el.hidden=false;
lastToast=text;
toastTimeout=setTimeout(()=>{el.hidden=true;lastToast=''},ms);
}
function recolor() {
const dark=settings.theme==='night';
document.documentElement.dataset.theme=dark?'dark':'light';
$('meta[name="theme-color"]').content=dark?'#0d192c':'#a5d9ff';
document.documentElement.style.setProperty('--font-scale',settings.size);
$('#training').classList.toggle('large-type',settings.size>1);
buttonIcon($('#theme'),dark?'sun':'moon',dark?'Светлая тема':'Тёмная тема');
buttonIcon($('#sound'),settings.sound?'sound':'muted',settings.sound?'Выключить звук':'Включить звук');
}
function header() {
for (const button of $$('nav button,.languages button')) {
const active=button.dataset.action===page || button.dataset.value===state.lang;
button.classList.toggle('active',active);
button.setAttribute('aria-pressed',String(active));
}
$('#training').hidden = page!=='training';
$('#other').hidden = page==='training';
$('#mode').hidden = page!=='training';
const pending=Coach.due(book());
$('#due').hidden=!pending.length || page!=='training' || session.type==='review';
$('#due').textContent='Повторить · '+pending.length;
$('#due').dataset.value=pending[0]||'';
const index=Coach.indexOf(session.id);
$('#stage').hidden=page!=='training'||index<0;
if(page==='training') {
if(index>=0) {
const info=Coach.make(book(),state.lang,session.id);
const grouped=session.type==='lesson'&&!info.active;
$('#stage').textContent=grouped?(info.step+1)+'/4 · '+info.name:info.name;
$('#stage').title='Как устроен урок';
$('#stage').dataset.state=info.active?'repair':session.type;
}
const label=index>=0 ? 'Урок '+(index+1)+' из '+lessons().length : ({
timed:'На время', words:'Слова', text:'Тексты', custom:'Свой текст', weak:'Сложные клавиши'
})[session.type] || 'Практика';
$('#mode').innerHTML=esc(label)+icon('down',15);
$('#title').textContent=session.title;
$('#caption').innerHTML=esc(session.caption).replace(/(ФЫВА|ОЛДЖ|ASDF|JKL;)/g,'<strong>$1</strong>');
} else {
$('#title').textContent=page==='library'?'Уроки и практика':'Мой прогресс';
const count=lessons().filter(l=>book().finished[l.id]).length;
const label=state.lang==='ru'?'Русская раскладка':'Английская раскладка';
$('#caption').textContent=label+' · Пройдено '+count+' из '+lessons().length;
}
}
function keyHTML(code, n=1, caption=null, extra='') {
const data = keyboard().byCode[code];
const anchor = (code==='KeyF' || code==='KeyJ') ? ' anchor' : '';
const isLiteral = data && code!=='Space';
const face = isLiteral ? esc(data.regular.toUpperCase()) : caption;
const interactive=data || code==='Backspace' || code.startsWith('Shift') || code==='CapsLock';
const tag=interactive?'button':'div';
const label=data?(code==='Space'?'Пробел':data.regular):code;
const attributes=interactive?'data-action="tap" tabindex="-1" aria-label="'+esc(label)+'" data-value="'+code+'"':'';
return `<${tag} class="key ${isLiteral?'f'+data.finger:'mod'} ${extra}${anchor}" ${attributes} data-code="${code}" data-units="${n}"><span>${face}</span></${tag}>`;
}
function buildBoard() {
const key=keyHTML;
const row=idx=>Engine.codes[idx].map(code=>key(code,code==='Backslash'?1.5:1)).join('');
const special=(id,n,name,right=false)=>key(id,n,icon(name,18),'wide'+(right?' right':''));
const space=state.lang==='ru'?'Пробел':'Space';
const rows=[
row(0)+special('Backspace',2,'back',true),
special('Tab',1.5,'tab')+row(1),
special('CapsLock',1.75,'caps')+row(2)+special('Enter',2.25,'return',true),
special('ShiftLeft',2.25,'shift')+row(3)+special('ShiftRight',2.75,'shift',true),
key('Fn',1,icon('globe',16))+key('ControlLeft',1,'⌃')+key('AltLeft',1,'⌥')+key('MetaLeft',1.25,'⌘')+
key('Space',5.5,space)+key('MetaRight',1.25,'⌘')+key('AltRight',1,'⌥')+key('ArrowLeft',1,'◀','arrow')+
'<div class="arrow-keys">'+key('ArrowUp',1,'▲')+key('ArrowDown',1,'▼')+'</div>'+key('ArrowRight',1,'▶','arrow')
];
touchShift=false;
const el=$('#keyboard');
el.innerHTML=rows.map(html=>'<div class="keyrow">'+html+'</div>').join('');
el.classList.toggle('colors',settings.colors);
$('#training').classList.toggle('no-board',!settings.showBoard);
$('#toggle-keys').innerHTML=icon(settings.showBoard?'hidden':'eye',17)+(settings.showBoard?'Скрыть клавиатуру':'Показать клавиатуру');
$('#toggle-keys').title='Показать или скрыть клавиатуру';
}
function reflectShift() {
for(const key of $$('.key[data-code^="Shift"]'))key.setAttribute('aria-pressed',String(touchShift));
for(const [code,data] of Object.entries(keyboard().byCode)) {
if(code==='Space')continue;
const label=touchShift?data.shifted:data.regular.toUpperCase();
const el=keyEl(code);
el.querySelector('span').textContent=label;
el.setAttribute('aria-label',label);
}
}
function hand(active, right=false) {
const index = right ? 9-active : active;
const fill = i=>index===i?'which':'';
return `<svg width="31" height="32" viewBox="0 0 34 36" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<g transform="${right?'translate(34 0) scale(-1 1)':''}">
<path d="M3 19v-7a2.45 2.45 0 0 1 4.9 0v5-10.4a2.5 2.5 0 0 1 5 0V16 4.3a2.5 2.5 0 0 1 5 0V16 6.8a2.5 2.5 0 0 1 5 0v13l4-4.1c2.35-2.7 5.85.2 4.15 3L24.7 29q-3 5.1-9.9 5.1C7.2 34.1 3 28.7 3 22Z"/>
${[12,6.6,4.3,6.8].map((y,i)=>index===i?`<rect class="${fill(i)}" x="${3+i*5}" y="${y-2.5}" width="5" height="${21-y}" rx="2.45"/>`:'').join('')}
${index===4?'<path class="which" d="m22 21 5-5.3c2.35-2.7 5.85.2 4.15 3l-5 8Z"/>':''}
</g></svg>`;
}
const keyEl = code => $('.key[data-code="'+code+'"]');
function hint() {
for (const key of $$('.key.next,.key.next-shift')) {
key.classList.remove('next','next-shift');
key.querySelector('small')?.remove();
}
const guide=$('#guide');
guide.innerHTML='';
if (!settings.showBoard || phase==='paused' || phase==='done') return;
const ch=session.text[session.pos];
const k=keyboard().byChar[ch];
if (!k) return;
const key=keyEl(k.code);
key?.classList.add('next');
const shift = (caps && Engine.isLetter(ch)) ? !k.shift : k.shift;
if (key && !touchShift && k.shift && !Engine.isLetter(ch)) {
const symbol=document.createElement('small'); symbol.textContent=ch; key.append(symbol);
}
if(shift) keyEl(k.finger<5?'ShiftRight':'ShiftLeft')?.classList.add('next-shift');
if(settings.guide) {
const finger=ch===' '?'Большой палец':Engine.fingerNames[k.finger];
guide.innerHTML=`<span class="hands">${hand(k.finger)}${hand(k.finger,true)}</span> <span>${shift?'<strong>Shift</strong> + ':''}${finger}</span>`;
}
}
function flashKey(code,miss=false) {
const el=keyEl(code);
if (!el || !settings.showBoard) return;
if (pressed.has(code)) clearTimeout(pressed.get(code));
el.classList.add('pressed'); el.classList.toggle('missed',miss);
pressed.set(code,setTimeout(()=>{ el.classList.remove('pressed','missed'); pressed.delete(code) },miss?260:100));
}
function layoutLines() {
if (page!=='training') return;
const field=$('#lines');
const size=parseFloat(getComputedStyle(field).fontSize);
const max=Math.max(12,Math.floor((field.clientWidth-16)/(size*.72)));
lineCapacity = Math.max(12,Math.min(max,Math.floor(.929*field.clientWidth/(size*.704))));
displayRows=Engine.lines(session.text,lineCapacity);
const gap = parseFloat(getComputedStyle(field).rowGap);
liveRows=settings.showBoard?2:Math.max(1,Math.min(10,Math.floor((field.clientHeight+gap-6)/(size*1.4+gap))));
rowCursor=-1;
updateLines();
}
function updateLines() {
let index = displayRows.findIndex(r=>r.end>session.pos);
if(index<0) index=displayRows.length-1;
const first = Math.max(0,Math.min(index,displayRows.length-liveRows));
if(first!==rowCursor) {
rowCursor=first;
const field=$('#lines');
const frag=document.createDocumentFragment();
displayedChars=[];
const visible=displayRows.slice(first,first+liveRows);
const width=Math.max(...visible.map(r=>Array.from(session.text.slice(r.start,r.end))
.reduce((a,c)=>a+(c===' '?.85:.671),0)));
for(const bounds of visible) {
const row=document.createElement('div');
row.className='line'; row.style.width=width+'em';
for(let i=bounds.start; i<bounds.end; i++) {
const node=document.createElement('span');
node.textContent=session.text[i];
node.className='char'+(session.text[i]===' '?' space':'');
row.append(node);
displayedChars.push([node,i]);
}
frag.append(row);
}
field.replaceChildren(frag);
}
for(const [node,i] of displayedChars) {
node.classList.toggle('done',i<session.pos);
node.classList.toggle('current',i===session.pos);
node.classList.toggle('wrong',wrong && i===session.pos);
}
}
function measures() {
const {pos,elapsed,limit,attempts,errors,text}=session;
$('#speed').textContent=pos && elapsed>=900 ? Engine.speed(pos,elapsed):0;
$('#accuracy').textContent=pct(Engine.percent(attempts-errors,attempts));
$('#elapsed').textContent=Engine.formatTime(limit?Math.max(0,Math.ceil((limit-elapsed)/1000)*1000):elapsed);
$('#clock').classList.toggle('limit',!!limit);
$('#clock').title=limit?'Осталось времени':'Время тренировки';
$('#counter').textContent=limit?pos+' зн.':pos+' / '+text.length;
$('#fill').style.width=Math.min(100,(limit?elapsed/limit:pos/text.length)*100)+'%';
}
function updateNotice() {
let message='';
if (phase!=='paused' && phase!=='done') {
const ch=session.text[session.pos];
if(caps && Engine.isLetter(ch)) message='Включён Caps Lock';
else if(wrong) message=ch===' '?'Нажмите пробел':(keyboard().byChar[ch]?.shift?'Зажмите Shift и нажмите ':'Нажмите ')+ '«'+ch+'»';
}
const idle=!message && phase==='ready';
$('#notice').classList.toggle('ready',idle);
$('#notice').textContent=idle?(session.attempts?'Продолжайте печатать':session.type==='lesson'?'Начните печатать · цель 95%':'Начните печатать'):message;
}
function updatePause() {
const paused=phase==='paused';
$('#paused').hidden=!paused;
$('#lines').hidden=paused;
buttonIcon($('#pause'),paused?'play':'pause',paused?'Продолжить (↵)':'Пауза (Esc)');
if (!paused) layoutLines();
updateNotice();
hint();
}
function clearError() {
wrong=false;
updateNotice();
}
function startRunning() {
if (phase==='running') return;
phase='running';
runningSince=activityAt=performance.now();
clearInterval(clockInterval); clockInterval=setInterval(tick,200);
}
function tick() {
if (phase!=='running') return;
const now=performance.now();
const idle=settings.autoPause && now-activityAt>=30000;
const until=idle?activityAt+30000:now;
session.elapsed+=Math.max(0,until-runningSince);
runningSince=now;
if(session.limit && session.elapsed>=session.limit) {
session.elapsed=session.limit;
finish();
return;
}
if(idle) {
stopRunning(true);
return;
}
measures();
}
function stopRunning(explicit=false) {
if(page!=='training' || phase==='done') return;
clearInterval(clockInterval); clearError();
phase=explicit?'paused':'ready';
updatePause();
measures(); persist(true);
}
function pause(force=false) {
if(page!=='training'||phase==='done'||overlay) return;
if (phase==='paused') {
if(!force) { phase='ready'; updatePause() }
} else if(phase==='running'||!force) {
if(phase==='running') tick();
if(phase!=='done') stopRunning(true);
}
}
function getSession() {
const profile=book();
const existing=profile.slots[profile.active];
if(existing?.text && existing.pos>=0 && existing.pos<existing.text.length) return existing;
const id=Coach.indexOf(profile.active)>=0?profile.active:Coach.next(profile,state.lang)||'lesson-1';
const item=Coach.make(profile,state.lang,id);
profile.active=item.id;
return profile.slots[item.id]=Engine.exercise(item);
}
function restartSession(exercise, resume=false) {
clearInterval(clockInterval);
wrong=false;
touchShift=false;
const profile=book();
profile.active=exercise.id;
session=(resume && profile.slots[exercise.id]) || Engine.exercise(exercise);
profile.slots[exercise.id]=session;
phase='ready';
if(modal.open) closePanel();
page='training';
window.scrollTo(0,0);
refresh(); persist(true);
}
function refresh() {
header(); recolor();
if(page==='training') {
$('#other').replaceChildren();
buildBoard(); updatePause(); measures();
} else if(page==='library') library();
else stats();
}
function navigate(destination) {
if (overlay==='result') { closePanel(); session=getSession(); phase='ready' }
if(overlay) return;
if(page==='training' && destination!=='training') pause(true);
if(overlay) return;
if(page!==destination || destination==='training') {
window.scrollTo(0,0);
page=destination;
refresh();
}
}
function switchLanguage(lang) {
if(lang===state.lang || overlay) return;
pause(true);
if(overlay) return;
touchShift=false;
state.lang=lang;
session=getSession(); phase='ready'; caps=false; draft=''; wrong=false;
refresh(); persist(true);
}
function fillTimedText() {
if(session.limit && session.pos+240>session.text.length) {
session.text+=' '+Engine.words(Practice.pool[state.lang],140);
layoutLines();
}
}
function typeCharacter(event,char) {
if(phase==='done'||phase==='paused') return;
if(phase==='running') tick();
if(phase==='done'||phase==='paused') return;
if(phase!=='running') startRunning();
activityAt=performance.now();
const outcome=Engine.enter(session,char);
if(!outcome) return;
wrong=!outcome.hit;
flashKey(event.code,wrong);
audio(wrong?'error':'tap');
if (outcome.finished) { finish(); return }
fillTimedText(); updateNotice(); updateLines(); hint(); measures();
persist();
}
function finish() {
if(phase==='done') return;
clearInterval(clockInterval); clearError();
phase='done';
session.elapsed=Math.max(1,session.elapsed);
const run=Engine.result(session);
const p=book(), t=p.totals;
const index=Coach.indexOf(session.id);
if(index>=0) run.title+=' · '+Coach.make(p,state.lang,session.id).name;
t.count+=run.count; t.ms+=run.ms; t.runs++; t.best=Math.max(t.best,run.speed);
p.history.unshift(run);
p.history.length=Math.min(500,p.history.length);
let status;
delete p.slots[session.id];
if(index>=0) status=Coach.advance(p,state.lang,session,run);
else {
if(!session.limit || session.pos>0) {
const prev=p.finished[session.id];
p.finished[session.id]={accuracy:Math.max(prev?.accuracy || 0,run.accuracy),speed:Math.max(prev?.speed || 0,run.speed)};
}
p.active=Coach.next(p,state.lang)||'lesson-1';
}
measures(); updateLines(); hint(); persist(true); audio('finish');
if(status) coachedResult(run,index,status);
else resultPanel(run,index);
}
let context,silenceTimer;
function silence() {
clearTimeout(silenceTimer);
if(context && context.state==='running') context.suspend().catch(()=>{});
}
function audio(sound) {
if(!settings.sound || !window.AudioContext) return;
try {
context ??= new AudioContext();
if(context.state==='suspended') context.resume().catch(()=>{});
clearTimeout(silenceTimer);
silenceTimer=setTimeout(silence,1500);
function note(pitch,volume,span,offset=0) {
const start=context.currentTime+offset;
const osc=context.createOscillator(), gain=context.createGain();
osc.type='sine'; osc.frequency.value=pitch;
gain.gain.setValueAtTime(.0001,start);
gain.gain.exponentialRampToValueAtTime(volume,start+.004);
gain.gain.exponentialRampToValueAtTime(.0001,start+span);
osc.connect(gain); gain.connect(context.destination);
osc.start(start); osc.stop(start+span);
osc.onended=()=>{osc.disconnect();gain.disconnect()};
}
if(sound==='tap') { note(480,.045,.045); note(260,.025,.06) }
if(sound==='error') note(160,.07,.155);
if(sound==='finish') [392,494,587].forEach((n,i)=>note(n,.055,.32,.11*i));
} catch { /* The visual trainer is usable even with no sound output. */ }
}

"use strict";
const tabs = [
['course','layers','Базовый курс'],['texts','book','Тексты'],['words','words','Слова'],
['timed','timer','На время'],['weak','target','Сложные клавиши'],['custom','pencil','Свой текст']
];
const lessonsByGroup = [ [0,'Знакомство с основным рядом'],[6,'Верхний ряд'],[12,'Нижний ряд'],[16,'Свободная печать'] ];
const plural=(n,singular,few,many)=>n%10===1 && n%100!==11 ? singular :
n%10>=2 && n%10<=4 && (n%100<12 || n%100>14) ? few : many;
const wordLabel=n=>n+' '+plural(n,'слово','слова','слов');
const charLabel=n=>n+' '+plural(n,'знак','знака','знаков');
const speedLabel=n=>n+' <small>зн/мин</small>';
const readableKey=c=>c===' '?'Пробел':c.toUpperCase();
const actionButton=(action,title,ico='arrow',value='',cls='primary')=>
`<button class="${cls}" data-action="${action}" data-value="${esc(value)}">${esc(title)}${ico?icon(ico,17):''}</button>`;
function switcher(action,options,match,label) {
return `<div class="switcher" role="group" aria-label="${esc(label)}">${options.map(([value,title])=>
`<button data-action="${action}" data-value="${value}" aria-pressed="${match===value}">${esc(title)}</button>`).join('')}</div>`;
}
function toggle(prop,label) {
return `<button class="toggle" role="switch" aria-label="${label}" aria-checked="${settings[prop]}" data-action="setting" data-value="${prop}"><span></span></button>`;
}
function row(item,index) {
const slot=book().slots[item.id];
const pos=slot?.pos;
const percent=pos?Math.floor(pos/slot.text.length*100):0;
const result=book().finished[item.id];
const current=book().active===item.id;
const secondary=item.keys || charLabel(item.text.length);
const mark=result?icon('check',16):pad(index+1);
const step=book().path[item.id]?.step||0;
const showStep=item.type==='lesson'&&(current||step||slot?.attempts||book().path[item.id]?.repair);
const tag=showStep&&book().path[item.id]?.repair?'<span class="step-mark">Повтор</span>':showStep?`<span class="step-mark" aria-label="Шаг ${step+1} из 4">${step+1}/4</span>`:pos?`<span class="saved">${percent}%</span>`:
result?`<span class="result-score" title="Лучшая точность">${pct(result.accuracy)}</span>`:'';
return `<button class="lesson-row ${current?'selected':''} ${result?'complete':''}" data-action="lesson" data-value="${item.id}">
<span class="number">${mark}</span><span class="lesson-name">${esc(item.title)}</span>
<span class="keys">${esc(secondary)}</span>
<span class="badge-slot">${tag}</span><span class="go">${icon(current?'play':'right',17)}</span>
</button>`;
}
function library() {
const sidebar=tabs.map(([id,ico,title],i)=>
(i===2?'<div class="divider"></div>':'')+`<button data-action="tab" data-value="${id}" aria-pressed="${tab===id}">${icon(ico,19)}${title}</button>`).join('');
$('#other').innerHTML=`<div class="library panel">
<aside>${sidebar}</aside><div id="library-body"></div></div>`;
libraryBody();
}
function libraryKeys(event) {
const arrows=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
if(arrows.includes(event.key)) event.preventDefault();
if(event.key==='ArrowRight' || event.key==='ArrowLeft') {
const position=tabs.findIndex(([id])=>id===tab);
const step=event.key==='ArrowRight'?1:-1;
pageAction('tab',tabs[(position+step+tabs.length)%tabs.length][0]);
return;
}
const rows=$$('.lesson-row');
const current=$('.lesson-row.selected') || rows[0];
if(event.key==='ArrowDown' || event.key==='ArrowUp') {
if(!rows.length) return;
const i=rows.indexOf(document.activeElement);
const step=event.key==='ArrowDown'?1:-1;
const row=i<0 ? current : rows[Math.min(rows.length-1,Math.max(0,i+step))];
row.focus({preventScroll:true});
row.scrollIntoView({block:'nearest'});
} else if(event.key==='Enter' && !event.repeat && !event.target.closest('button')) {
event.preventDefault();
(current || $('#library-body .primary'))?.click();
}
}
function libraryBody() {
const target=$('#library-body');
for(const button of $$('aside button')) button.setAttribute('aria-pressed',String(tab===button.dataset.value));
if(tab==='course' || tab==='texts') {
const source=tab==='course'?lessons():Practice.texts(state.lang);
const groups=tab==='course'?lessonsByGroup:[[0,'Короткие рассказы']];
let html=tab==='course'?recallNotice():'';
source.forEach((item,index)=>{
const section=groups.find(g=>g[0]===index);
if(section) html+=`<h3 class="group-title">${section[1]}</h3>`;
html+=row(item,index);
});
target.innerHTML=`<div class="scroll rows">${html}</div>`;
const current=$('.lesson-row.selected');
if(current&&!Coach.due(book()).length) {
const area=target.firstElementChild;
if(current.getBoundingClientRect().bottom>area.getBoundingClientRect().bottom)
area.scrollTop=current.getBoundingClientRect().top-area.getBoundingClientRect().top-area.clientHeight*.35;
}
} else if(tab==='custom') {
const unfinished=book().slots.custom;
if(!draft && unfinished) draft=unfinished.text;
target.innerHTML=`<div class="custom">
<div class="custom-label"><h2>Свой текст</h2><button class="link" data-action="openText">${icon('folder',18)}Открыть .txt</button></div>
<textarea id="draft" spellcheck="false" autocorrect="off" autocomplete="off" autocapitalize="off"
placeholder="Вставьте сюда текст на ${state.lang==='ru'?'русском':'английском'} языке. Он останется в этом браузере." aria-label="Текст упражнения"></textarea>
<div class="custom-meta"><span id="validation"></span><span id="length"></span></div>
<div class="bottom-actions">${unfinished?actionButton('resume','Продолжить','play','custom','secondary'):''}
${actionButton('newCustom','Начать')}</div>
</div>`;
const box=$('#draft');
box.value=draft;
box.addEventListener('input',()=>{draft=box.value;validateDraft()});
validateDraft();
} else {
const timed=tab==='timed', weak=tab==='weak', unfinished=book().slots[tab];
const faults=problems();
const [_,ico,title]=tabs.find(entry=>entry[0]===tab);
const caption=timed?'Выберите длительность и набирайте слова до сигнала таймера. Отсчёт начнётся с первого нажатия.':
weak?(faults.length?'Чаще всего вы ошибались на этих клавишах за последние 20 тренировок. Повторите их в словах.':'После первой тренировки с ошибками здесь появится упражнение для сложных клавиш.'):
'Знакомые слова в случайном порядке. Без заглавных букв и знаков препинания.';
const options=timed?switcher('duration',[[30,'30 с'],[60,'1 мин'],[180,'3 мин'],[300,'5 мин'],[600,'10 мин']],duration,'Длительность'):
weak?faultChips(faults,5):switcher('wordCount',[10,25,50,100].map(n=>[n,wordLabel(n)]),wordCount,'Количество слов');
const actions=weak && !faults.length && !unfinished ? actionButton('training','К тренировке'):
(unfinished?actionButton('resume','Продолжить','play',tab,'secondary'):'')+actionButton('practice',unfinished?'Начать заново':'Начать','arrow',tab);
target.innerHTML=`<div class="scroll practice-detail"><div>
<span class="round-icon">${icon(ico,30)}</span><h2>${title}</h2><p>${caption}</p>
${options}<div class="bottom-actions">${actions}</div></div></div>`;
}
}
function faultChips(faults,max) {
if(!faults.length) return '';
return `<div class="chips">${faults.slice(0,max).map(({key,misses})=>
`<span title="${misses} ${plural(misses,'ошибка','ошибки','ошибок')}"><kbd>${esc(readableKey(key))}</kbd> × ${misses}</span>`).join('')}</div>`;
}
function learnedLessons() {
const known=new Set(book().history.flatMap(row=>[...Object.keys(row.hits),...Object.keys(row.misses)]));
const practiced=lessons().filter(lesson=>book().finished[lesson.id]);
const seen=[...known].filter(c=>c!==' '&&keyboard().byChar[c]);
if(seen.length)practiced.push({text:seen.join(' ')});
return practiced;
}
function validateDraft() {
const {value,skipped}=Engine.cleanText(draft,state.lang,settings.variant);
$('#length').textContent=charLabel(value.length)+' / 10 000';
const warning=$('#validation');
const disabled=!value.length || value.length>10000;
warning.textContent=value.length>10000?'Сократите текст до 10 000 знаков.':
skipped.length?'Будут пропущены: '+skipped.slice(0,10).join(' ')+(skipped.length>10?' …':''):
'Переносы строк станут пробелами.';
warning.classList.toggle('warning',skipped.length>0 || disabled && draft.length>0);
$('[data-action="newCustom"]').disabled=disabled;
return disabled?'':value;
}
function loadText(text) {
if(page!=='library' || tab!=='custom') return;
draft=text; $('#draft').value=text; validateDraft();
}
function pageAction(action,value) {
switch(action) {
case 'tab': tab=value; libraryBody(); break;
case 'lesson': {
const item=[...lessons(),...Practice.texts(state.lang)].find(l=>l.id===value);
if(item?.type==='lesson')openCourse(item.id);
else if(item) restartSession(item,true);
break;
}
case 'resume': if(book().slots[value]) restartSession(book().slots[value],true); break;
case 'duration': duration=Number(value); libraryBody(); break;
case 'wordCount': wordCount=Number(value); libraryBody(); break;
case 'practice': {
const item=Practice.generate(state.lang,value,value==='timed'?duration:wordCount,problems(),learnedLessons());
if(item.text) beginPractice(item);
break;
}
case 'newCustom': {
const text=validateDraft();
if(text) beginPractice({id:'custom', type:'custom',title:'Свой текст',caption:'Ваш текст · '+charLabel(text.length), text});
break;
}
case 'openText': $('#text-file').click(); break;
case 'recall': openReview(value);break;
case 'statsPeriod': graphMode=value; renderGraph(); break;
case 'showWeak': tab='weak'; navigate('library'); break;
case 'goCourse': tab='course'; navigate('library'); break;
}
}
let newExercise=null;
function beginPractice(item) {
if(book().slots[item.id]?.attempts) { newExercise=item; restartPanel(true); return }
restartSession(item);
}
let graphMode='time';
const dateLabel=stamp=>new Date(stamp).toLocaleDateString('ru-RU',{day:'numeric', month:'short',hour:'2-digit',minute:'2-digit'});
const spanLabel=ms=>{
if(ms<60000) return (ms===0?0:Math.max(1,Math.floor(ms/1000)))+' <small>сек</small>';
const hours=Math.floor(ms/3600000);
return (hours?hours+' <small>ч</small> ':'')+Math.floor(ms%3600000/60000)+' <small>мин</small>';
};
function metric(ico,label,value) {
return `<div class="summary-metric"><span class="metric-title">${icon(ico,17)}${label}</span><b>${value}</b></div>`;
}
function stats() {
const {history,totals}=book();
const faults=problems();
const summary=metric('time','За всё время',spanLabel(totals.ms))+
metric('book','Тренировок',totals.runs.toLocaleString('ru-RU'))+
metric('keyboard','Знаков',totals.count.toLocaleString('ru-RU'))+
metric('speed','Рекорд скорости',speedLabel(totals.best));
const historyList=history.length?`<div class="history-list">${history.map(run=>`<div>
<time>${dateLabel(run.when)}</time><strong></strong><span>${speedLabel(run.speed)}</span>
<span class="${run.accuracy>=95?'good':''}">${pct(run.accuracy)}</span><span>${Engine.formatTime(run.ms)}</span>
</div>`).join('')}</div>`:'<p>Здесь появятся результаты завершённых упражнений.</p>';
const tip=faults.length?
`<p>Ошибки за последние 20 тренировок</p>${faultChips(faults,4)}${actionButton('showWeak','Потренировать','arrow','','link')}`:
`<p>${history.length?'В последних упражнениях не было ошибок. Продолжайте в том же темпе!':'После тренировки здесь появятся клавиши, которым стоит уделить внимание.'}</p>
${actionButton('training','К тренировке','arrow','','link')}`;
$('#other').innerHTML=`<div class="panel stats scroll">
${recallNotice()}<div class="totals">${summary}</div>
<div class="week"><div id="chart"></div><div class="hard"><h3>Сложные клавиши</h3>${tip}</div></div>
<div class="history"><h3>История</h3>${historyList}</div>
</div>`;
$$('.history-list strong').forEach((node,i)=>{node.textContent=history[i].title});
renderGraph();
}
function renderGraph() {
const time=graphMode==='time';
const days=[];
for(let offset=6;offset>=0;offset--) {
const d=new Date(); d.setDate(d.getDate()-offset);
const items=book().history.filter(row=>row.date===Engine.dayKey(d));
const ms=items.reduce((sum,r)=>sum+r.ms,0);
const count=items.reduce((sum,r)=>sum+r.count,0);
const value=time?Math.round(ms/1000):Engine.speed(count,ms);
const label=d.toLocaleDateString('ru-RU',{weekday:'short'});
days.push({d,label,ms,value});
}
const max=Math.max(1,...days.map(d=>d.value));
const bars=days.map(({d,label,value,ms},i)=>{
const amount=time?Engine.formatTime(ms):value;
const hint=d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})+' · '+amount+(time?'':' зн/мин');
return `<div class="bar ${i===6?'today':''}" title="${hint}"><div>
<span><em>${value?amount:''}</em></span>
</div>${label}</div>`;
}).join('');
$('#chart').innerHTML=`<div class="chart-heading"><h3>За 7 дней</h3>
${switcher('statsPeriod',[['time','Время'],['speed','Скорость']],graphMode,'Показатель')}</div>
<div class="graph">${bars}</div>`;
$$('#chart .bar > div > span').forEach((bar,i)=>{bar.style.height=days[i].value/max*100+'%'});
}
function showPanel(name,title,content,options={}) {
const existing=modal.open;
const scroll=modal.querySelector('.dialog-inner')?.scrollTop || 0;
const focus=modal.contains(document.activeElement) && document.activeElement.matches(':focus-visible')?
[document.activeElement.dataset.action,document.activeElement.dataset.value]:null;
overlay=name;
modal.className='dialog-'+name;
modal.innerHTML=`<div class="dialog-inner scroll">
<button class="dismiss" data-action="close" aria-label="Закрыть" title="Закрыть (Esc)">${icon('close',18)}</button>
${options.medal?`<span class="round-icon">${icon(options.medal,34)}</span>`:''}
<h2 tabindex="-1" id="modal-heading">${esc(title)}</h2>${content}</div>`;
if(!existing) modal.showModal();
const previous=focus && $$('#modal button').find(b=>b.dataset.action===focus[0]&&b.dataset.value===focus[1]);
(previous || $('#modal-heading')).focus({preventScroll:true});
if(existing) $('.dialog-inner').scrollTop=scroll;
}
function closePanel() {
modal.close(); overlay='';
if(document.activeElement instanceof HTMLElement) document.activeElement.blur();
}
function settingsPanel() {
const line=(title,body,sub='')=>`<div class="setting"><div>${title}${sub?`<p>${sub}</p>`:''}</div>${body}</div>`;
const flag=(key,title)=>line(title,toggle(key,title));
const rows=[
line('Русская раскладка',switcher('variant',[['mac','Apple'],['pc','ПК']],settings.variant,'Русская раскладка'),
settings.variant==='mac'?'Ё справа от Ъ, точка на ⇧7':'Ё слева от 1, точка справа от Ю'),
line('Размер текста',switcher('size',[[.86,'Мелкий'],[1,'Средний'],[1.16,'Крупный']],settings.size,'Размер текста')),
flag('showBoard','Экранная клавиатура'),flag('colors','Цветовые зоны пальцев'),flag('guide','Подсказки для пальцев'),
flag('sound','Звук клавиш'),flag('autoPause','Пауза через 30 секунд без ввода'),
].join('');
showPanel('settings','Настройки',`<div class="settings-list">${rows}</div><p role="status" id="settings-error" hidden></p>
<div class="transfer"><b>Прогресс в этом браузере</b>
<p>Перенесите уроки и статистику на другое устройство. Свои тексты останутся здесь. Подходит и файл progress-v1.json с Mac.</p>
<div>${actionButton('export','Скачать прогресс','','','link')}${actionButton('import','Загрузить из файла','','','link')}</div></div>
<div class="settings-foot"><span>${storageLost?'Автосохранение недоступно':'Данные сохраняются на устройстве'}</span>${actionButton('close','Готово','')}</div>`);
}
function showSettingError(text) {
const label=$('#settings-error');
if(!label) { toast(text); return }
label.hidden=false;
label.textContent=text;
}
function helpPanel() {
const ru=state.lang==='ru';
const hands=[...(ru?'ФЫВАОЛДЖ':'ASDFJKL;')].map((c,i)=>
`<kbd class="${i===3||i===4?'rest':''}">${c}</kbd>`).join('');
const steps=[
['Найдите выступы',`Поставьте указательные пальцы на ${ru?'А и О':'F и J'}. Остальные пальцы положите на соседние клавиши, как на схеме.`],
['Смотрите на экран','Оранжевый цвет показывает нужную клавишу. Внизу виден палец, которым её нажимать. После удара возвращайте его на основной ряд.'],
['Начните медленно','Пробел нажимайте большим пальцем. Для заглавной буквы держите Shift мизинцем другой руки. Если ошиблись, просто нажмите нужную клавишу.'],
['Выберите RU или EN','Подключите клавиатуру или нажимайте клавиши на экране. Для внешней клавиатуры с Ё слева от 1 выберите «ПК» в настройках.'],
['Закрепите навык','Пройдите четыре шага с точностью от 95%. После проверки тренажёр предложит повторения через 1, 3 и 7 дней.'],
];
showPanel('help','Как печатать вслепую',`<div class="hands-help">${hands}</div>
<div class="steps">${steps.map(([title,text],i)=>`<div><span>${i+1}</span><div><h3>${title}</h3><p>${text}</p></div></div>`).join('')}</div>
<div class="shortcuts"><span><kbd>Esc</kbd> Пауза</span><span><kbd>Enter</kbd> Дальше</span><span><kbd>Shift</kbd> Регистр</span></div>
<div class="bottom-actions">${actionButton('close','Понятно','check')}</div>`);
}
function restartPanel(replace=false) {
showPanel('restart','Начать заново?',`<p>${replace?'Новая тренировка заменит незавершённое упражнение в этом режиме.':'Текущая попытка не попадёт в статистику. Уже пройденные уроки сохранятся.'}</p>
<div class="bottom-actions">${actionButton('close','Отмена','','','secondary')}${actionButton('confirmRestart','Начать заново','reset')}</div>`);
}
let currentResult=null;
function resultPanel(run,index) {
const title=run.type==='timed'?'Время вышло':'Готово!';
const faults=Engine.difficult([run],state.lang,settings.variant);
currentResult={run,index,faults};
const chips=faultChips(faults,5);
const review=run.errors?`<p>Ошибок: ${run.errors}</p>${chips}${actionButton('review','Потренировать эти клавиши','arrow','','link')}`:
`<p class="success">${icon('check',16)} Без единой ошибки</p>`;
const next=run.type==='text'?'Следующий текст':run.type==='words'||run.type==='timed'?'Ещё раз':'К урокам';
const stats=metric('speed','Скорость',speedLabel(run.speed))+metric('target','Точность',pct(run.accuracy))+metric('time','Время',Engine.formatTime(run.ms));
showPanel('result',title,`<p>${esc(run.title)} · ${charLabel(run.count)}</p><div class="totals">${stats}</div>
<div class="score-review">${review}</div><div class="bottom-actions">
${actionButton('repeat','Повторить','reset','','secondary')}
${actionButton('next',next,'return')}</div>`,{medal:'logo'});
}
function panelAction(action,value) {
if(action==='export' && ['settings','restore'].includes(overlay)) {saveCopy();return}
if(action==='import' && overlay==='settings') {$('#progress-file').click();return}
if(overlay==='restore') {
if(action==='restore')applyProgress();
else if(action==='close') {imported=null; settingsPanel()}
return;
}
if(overlay==='result') {
if(currentResult.status) {courseResultAction(action);return}
const {run,faults}=currentResult;
switch(action) {
case 'repeat': restartSession(session); break;
case 'review': restartSession(Practice.generate(state.lang,'weak',24,faults,learnedLessons())); break;
case 'next':case 'enter':
if(run.type==='text') {
const all=Practice.texts(state.lang);
restartSession(all[(all.findIndex(t=>t.id===run.id)+1)%all.length],true);
} else if(run.type==='words'||run.type==='timed') restartSession(Practice.generate(state.lang,run.type,session.amount));
else {tab='course'; navigate('library')}
break;
case 'close': navigate('training'); break;
}
} else if(overlay==='restart' && (action==='confirmRestart'||action==='enter')) {
restartSession(newExercise || session);
newExercise=null;
} else if(action==='close' || action==='enter') {
newExercise=null;
closePanel();
} else if(overlay==='settings') {
if(action==='setting') changeSetting(value,!settings[value]);
if(action==='variant') changeSetting('variant',value);
if(action==='size') changeSetting('size',Number(value));
}
}

"use strict";
function recallNotice() {
const p=book(), queue=Coach.due(p), id=queue[0];
const schedule=Object.values(p.path).map(r=>r.due).filter(Number.isInteger);
if(!id) {
const text=schedule.length?'Ближайшее повторение — '+Coach.label(Math.min(...schedule))+'.':
lessons().every(l=>p.finished[l.id])?'Все повторения пройдены. Можно перейти к рассказам.':
'В уроке 4 шага. После проверки вернитесь через день, затем ещё через 3 и 7 дней.';
return `<div class="recall muted">${icon('time',19)}<span>${text}</span></div>`;
}
const name=lessons()[Coach.indexOf(id)].title;
return `<div class="recall">${icon('reset',20)}<span><b>Пора повторить</b> · ${esc(name)}${queue.length>1?' и ещё '+(queue.length-1):''}</span>
${actionButton('recall','Повторить','arrow',id,'link')}</div>`;
}
function openCourse(id=book().active) {
const p=book();
if(p.slots[id]) restartSession(p.slots[id],true);
else {
const next=Coach.indexOf(id)>=0?id:Coach.next(p,state.lang)||'lesson-1';
restartSession(Coach.make(p,state.lang,next));
}
}
function openReview(id) {
const review=Coach.startReview(book(),id);
if(review)openCourse(review);
}
function stagePanel() {
const plan=book().path[session.id]||{};
const review=session.type==='review';
const tips=['Найдите нужные клавиши и верните пальцы в исходное положение.',
'Соедините движения в короткие пары и сочетания.',
'Наберите знакомые слова или фразы в удобном темпе.',
'Справьтесь с новым заданием на те же клавиши.'];
const sequence=review?['Через день','Ещё через 3 дня','Ещё через 7 дней']:Coach.names;
const step=review?book().path[Coach.lessonId(session.id)]?.turn||0:plan.step||0;
const steps=sequence.map((t,i)=>`<li ${i===step?'aria-current="step"':''}>
<span>${i<step?icon('check',17):i+1}</span><div><b>${t}</b>${review?'':'<p>'+tips[i]+'</p>'}</div></li>`).join('');
showPanel('path',review?'Повторение':'Как устроен урок',`<ol class="plan">${steps}</ol>
<p>Наберите от 95% точности. Если дважды ошибётесь на одном знаке, сначала потренируете его отдельно. Ограничения по скорости нет.</p>
<div class="bottom-actions">${actionButton('close','Понятно','check')}</div>`);
}
function coachedResult(run,index,status) {
const {previous,faults,kind,repeated,review,due,done}=status;
const p=book(), next=Coach.names[previous+1];
let title,copy,button;
switch(kind) {
case 'step':
title='Шаг '+(previous+1)+' из 4 пройден';
copy='Дальше — «'+next+'».'+(faults.length?' В начале повторим трудные сочетания.':'');
button='Дальше';break;
case 'repair':
title='Закрепим сочетания';
copy=(repeated?'Один знак вызвал трудности несколько раз. ':'Для зачёта нужно 95% точности. ')+
'Сначала короткое упражнение по ошибкам, затем ещё одна попытка.';
button='Отработать';break;
case 'retry':
title='Вернёмся к заданию';
copy='Повторите '+(review?'упражнение':'шаг «'+Coach.names[previous]+'»')+' в спокойном темпе. Цель — 95% точности.';
button='Попробовать снова';break;
case 'reviewed':
title='Закрепили!';
copy=due?'Следующее повторение — '+Coach.label(due)+'.':'Все три повторения этого урока пройдены.';
button='Продолжить';break;
case 'mastered':
title=done?'Курс пройден!':'Урок пройден!';
copy=due?'Чтобы закрепить навык, вернитесь '+(due<=Coach.day()?'к повторению сегодня':Coach.label(due))+'.':'Все четыре шага пройдены.';
if(!done)copy+=' Далее — «'+lessons()[Coach.indexOf(p.active)].title+'».';
button=done?'К рассказам':'Следующий урок';break;
}
currentResult={run,index,status};
const stats=metric('speed','Скорость',speedLabel(run.speed))+metric('target','Точность',pct(run.accuracy))+metric('time','Время',Engine.formatTime(run.ms));
const mistakes=faults.length?`<div class="chips">${faults.map(f=>`<span><kbd>${esc(f.key===' '?'Пробел':f.key)}</kbd> × ${run.misses[f.key]} · ${esc(f.word)}</span>`).join('')}</div>`:
`<p class="success">${icon('check',16)} Без единой ошибки</p>`;
const alternative=kind==='repair'?actionButton('skipRepair','Сразу к заданию','','','secondary'):actionButton('courseList','К урокам','','','secondary');
showPanel('result',title,`<p>${esc(run.title)} · ${charLabel(run.count)}</p><div class="totals">${stats}</div>
<div class="score-review">${mistakes}<p>${esc(copy)}</p></div>
<div class="bottom-actions">${alternative}${actionButton('next',button,'return')}</div>`,
{medal:kind==='mastered'?'trophy':kind==='repair'?'target':'logo'});
}
function courseResultAction(action) {
if(action==='close') {navigate('training');return}
if(action==='courseList') {tab='course';navigate('library');return}
if(action==='skipRepair')delete book().path[session.id].repair;
if(!['skipRepair','next','enter'].includes(action))return;
if(currentResult.status.done) {tab='texts';navigate('library');return}
openCourse();
}
function saveCopy() {
const link=document.createElement('a');
const url=URL.createObjectURL(new Blob([Journal.exportData(state)],{type:'application/json'}));
link.href=url;
link.download='polet-'+Engine.dayKey()+'.json';
document.body.append(link);
link.click();
link.remove();
setTimeout(()=>URL.revokeObjectURL(url),30000);
}
let imported=null;
async function readProgress(input) {
const file=input.files?.[0]; input.value='';
if(!file)return;
try {
if(file.size>5*1024*1024)throw Error();
const data=JSON.parse(await file.text());
const prepared=Journal.restore(data);
if(overlay!=='settings')return;
imported=prepared;
const total=imported.ru.totals.runs+imported.en.totals.runs;
const legacy=data.version===1;
const message=legacy?'Из версии для Mac перенесём статистику и историю. Для уроков от 95% останется пройти проверку.':'Восстановим историю, шаги курса и расписание повторений.';
showPanel('restore','Загрузить прогресс?',`<p>В файле тренировок — ${total}. ${message}</p>
<p>Прогресс в этом браузере и незавершённые задания будут заменены. ${actionButton('export','Скачать текущий прогресс','','','link')}</p>
<div class="bottom-actions">${actionButton('close','Отмена','','','secondary')}${actionButton('restore','Загрузить','check')}</div>`);
} catch {
imported=null;
if(overlay==='settings')showSettingError('Выберите файл прогресса «Полёта» в формате JSON до 5 МБ.');
}
}
function applyProgress() {
if(!imported)return;
const old=state;
const prepared={...imported,settings:{...settings,...imported.settings,theme:settings.theme}};
try {localStorage.setItem(Journal.key,JSON.stringify(prepared))}
catch {imported=null;settingsPanel();showSettingError(storageMessage);return}
clearTimeout(saveTimer);
Object.assign(old,{lang:prepared.lang,ru:prepared.ru,en:prepared.en});
Object.assign(settings,prepared.settings);
imported=null;
closePanel();
draft='';caps=false;touchShift=false;wrong=false;phase='ready';page='training';
session=getSession();refresh();window.scrollTo(0,0);toast('Прогресс загружен');
}

"use strict";
function changeSetting(key,v) {
if(!(key in settings)) return;
if (key==='variant' && v!==settings.variant) {
const inaccessible=Object.values(state.ru.slots).some(s=>[...s.text].some(ch=>!Engine.map('ru',v).byChar[ch]));
if(inaccessible) {
showSettingError('Завершите упражнение с символами текущей раскладки, чтобы сменить её.');
return;
}
}
settings[key]=v;
if(key==='theme') {
try {localStorage.setItem('avrovdenis.theme',v==='night'?'dark':'light')}catch{}
}
recolor();
if(key==='sound') { if(v) audio('tap'); else silence() }
if(['guide','colors','variant','size','showBoard'].includes(key) && page==='training') {
buildBoard(); updatePause();
}
if(overlay==='settings') settingsPanel();
persist(true);
}
function command(action,value) {
if(overlay) { panelAction(action,value); return }
switch(action) {
case 'training':case 'library':case 'stats':
if(page==='training' && action==='library') {
tab=({lesson:'course',review:'course',text:'texts'})[session.type]||session.type;
}
navigate(action); break;
case 'theme': changeSetting('theme',settings.theme==='day'?'night':'day'); break;
case 'sound': changeSetting('sound',!settings.sound); break;
case 'language': switchLanguage(value || (state.lang==='ru'?'en':'ru')); break;
case 'keyboard': if(page==='training') changeSetting('showBoard', !settings.showBoard); break;
case 'path': pause(true); if(!overlay) stagePanel(); break;
case 'tap': pressKey(value); break;
case 'restart':
if(page==='training') {
if(session.attempts) { pause(true); if(!overlay) restartPanel() }
else restartSession(session);
}
break;
case 'pause': pause(); break;
case 'settings':case 'help':
pause(true);
if(!overlay) (action==='settings'?settingsPanel:helpPanel)();
break;
default: pageAction(action,value);
}
}
function erase() {
if(phase==='paused')return;
if(wrong)clearError();else Engine.backspace(session);
if(phase==='running')activityAt=performance.now();
flashKey('Backspace');updateNotice();updateLines();hint();measures();persist();
}
function pressKey(code) {
if(page!=='training'||overlay)return;
if(phase==='paused') {pause();return}
if(code==='Backspace') {erase();return}
if(code==='Enter')return;
if(code.startsWith('Shift')||code==='CapsLock') {
if(code==='CapsLock')caps=!caps;
else touchShift=!touchShift;
reflectShift();updateNotice();hint();return;
}
const e={code,shiftKey:touchShift,getModifierState:()=>caps};
if(touchShift){touchShift=false;reflectShift()}
typeCharacter(e,Engine.stroke(e,state.lang,settings.variant));
}
document.addEventListener('click',event=>{
const button=event.target.closest('button');
if(button && !button.disabled) {
if(event.detail) button.blur();
command(button.dataset.action,button.dataset.value);
} else if(event.target===modal) {
const b=modal.getBoundingClientRect();
if(event.clientX<b.left || event.clientX>b.right || event.clientY<b.top || event.clientY>b.bottom) panelAction('close');
}
});
modal.addEventListener('cancel',e=>{ e.preventDefault(); panelAction('close') });
document.addEventListener('keydown',e=>{
if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
if(e.target.closest('a,summary,input,#manual,[contenteditable]'))return;
if(overlay) {
if(e.key==='Escape') { e.preventDefault(); if(!e.repeat) panelAction('close') }
if(e.key==='Enter' && !e.repeat && !e.target.closest('button')) {
e.preventDefault(); panelAction('enter');
}
return;
}
if(page!=='training') {
if(e.key==='Escape') { e.preventDefault(); navigate('training') }
else if(page==='library' && !e.altKey && !e.target.closest('textarea')) libraryKeys(e);
return;
}
if(e.key==='Escape') { e.preventDefault(); if(!e.repeat) pause(); return }
if(e.target.closest('button') && ['Enter',' '].includes(e.key)) return;
if(e.key==='Tab') return;
if(touchShift){touchShift=false;reflectShift()}
caps=!!e.getModifierState?.('CapsLock');
if(e.key==='CapsLock'||e.key==='Shift') {
updateNotice(); hint(); return;
}
if(e.key==='Enter') {
e.preventDefault();
if(phase==='paused' && !e.repeat) pause();
return;
}
if(e.key==='Backspace') {
e.preventDefault();
if(e.repeat || phase==='paused') return;
erase();return;
}
const char=Engine.stroke(e,state.lang,settings.variant);
if(char===null) return;
e.preventDefault();
if(e.repeat) return;
if(e.target.closest('button')) e.target.blur();
if($('#training').getBoundingClientRect().top<0)window.scrollTo(0,0);
typeCharacter(e,char);
},true);
document.addEventListener('keyup',event=>{
if (page==='training' && event.key==='CapsLock') {
caps=!!event.getModifierState?.('CapsLock'); updateNotice(); hint();
}
});
window.addEventListener('blur',()=>{pause(true);silence()});
window.addEventListener('pagehide',()=>{pause(true);persist(true)});
document.addEventListener('visibilitychange',()=> {
if(document.hidden) {pause(true);persist(true)}
else if(!overlay) header();
});
window.addEventListener('resize',()=>{if(page==='training'&&phase!=='paused')layoutLines()});
$('#progress-file').addEventListener('change',e=>readProgress(e.target));
$('#text-file').addEventListener('change',async e=>{
const file=e.target.files?.[0];e.target.value='';
if(!file)return;
if(file.size>1_000_000) {toast('Выберите текстовый файл до 1 МБ.');return}
try {loadText(await file.text())}catch{toast('Не удалось прочитать текстовый файл.')}
});
for(const el of $$('i[data-icon]')) el.innerHTML=icon(el.dataset.icon,el.dataset.size||20);
session=getSession();
refresh();
if(storageLost)toast(storageMessage,7000);
if(document.fonts)document.fonts.ready.then(()=>{if(page==='training'&&phase!=='paused')layoutLines()});

})();