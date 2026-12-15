const sections = [
 ['Команда', [
  ['Ім’я та роль контактної особи','Хто координує проєкт з боку Highlink?',1,'text'],
  ['Робочий email','На цю адресу можна відповісти щодо брифу.',1,'email'],
  ['Хто погоджує сайт і хто відповідає за технічні питання?','Імена, ролі, зручний канал зв’язку та доступність для спільного брифу.'],
  ['Бажана дата запуску','Чи прив’язаний запуск до презентації, кампанії або виходу на новий ринок?']]],
 ['Продукт', [
  ['Як ви описуєте Highlink одним реченням?','Що отримує власник клубу та чому це важливо для нього?',1],
  ['CRM для клубу','Основні функції, 2–3 ситуації використання, користь для власника й адміністратора.'],
  ['Telegram Mini App','Які дії доступні гравцю зараз: бронювання, оплата, QR, бонуси?'],
  ['Shell та керування обладнанням','Що бачить гравець на ПК? Що адміністратор робить централізовано?'],
  ['Актуальні модулі й тарифи','Підтвердьте чотири модулі або уточніть п’ятий. Які функції вже доступні? Яка ціна за пристрій і що входить у пакети?']]],
 ['Аудиторія', [
  ['Хто має записатися на демо?','Розмір клубу чи мережі, географія, хто приймає рішення і хто користується продуктом.',1],
  ['Проблеми й заперечення','Що зараз заважає заробляти? Через що клуб може відкласти підключення?'],
  ['Конкуренти й відмінності','Посилання на 2–4 конкурентів та причини, з яких обирають Highlink.'],
  ['Канали та показники','Звідки прийдуть відвідувачі? Як зрозуміємо, що сайт працює: заявки, бронювання, якість лідів?']]],
 ['Демо', [
  ['Бажаний шлях відвідувача','Календар, заявка на дзвінок, месенджер або поєднання. Які поля потрібні для заявки?',1],
  ['Календар і обробка заявок','Посилання на сервіс бронювання, часовий пояс, тривалість демо, куди надсилати заявки і хто їх опрацьовує.'],
  ['Що відбувається після заявки?','Текст підтвердження, очікуваний час відповіді, сценарій для клієнта без доступного слота.']]],
 ['Матеріали', [
  ['Прототип і презентація','Посилання на чинний прототип, презентацію, відеодемо та скриншоти. Відкрийте доступ команді RTEM.'],
  ['Бренд і референси','Логотипи, брендбук, шрифти, приклади сайтів і конкретні деталі, які подобаються.'],
  ['Докази й контакти','Логотипи клубів, відгуки, підтверджені метрики та згода на публікацію. Додайте контакти для футера.'],
  ['Українська та англійська версії','Посилання на тексти, відповідальний за переклад, готовність матеріалів, мова за замовчуванням.']]],
 ['Запуск', [
  ['Домен, хостинг і GitHub','Які сервіси або акаунти вже є? Хто надасть доступи і прийме репозиторій після запуску?'],
  ['Аналітика, SEO та юридичні сторінки','Статус GA4, GTM і Search Console. Пошукові теми, вимоги до політики приватності та cookie.'],
  ['Що обов’язково до запуску?','Пріоритети першої версії й побажання після запуску. Додайте технічні обмеження або відкриті питання.']]]
];
const form = document.querySelector('form'), area = document.querySelector('#step'), nav = document.querySelector('nav');
const next = document.querySelector('#next'), back = document.querySelector('#back'), status = document.querySelector('#status');
const storageKey = 'rtem-highlink-brief-v1';
let answers = {}, index = 0, pending = false;
try { answers = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
const key = (i,j) => i + '-' + j;
function transcript() {
 return sections.map(([title, fields],i) => title + '\n' + fields.map(([label],j) => label + '\n' + (answers[key(i,j)]?.trim() || '—')).join('\n\n')).join('\n\n');
}
function render(focus = false) {
 const review = index === sections.length;
 document.querySelector('#count').textContent = 'Крок ' + (index + 1) + ' із ' + (sections.length + 1);
 Object.assign(document.querySelector('progress'),{max:sections.length+1,value:index+1});
 nav.replaceChildren();
 [...sections.map(section => section[0]), 'Перевірка'].forEach((title,i) => {
  const button = document.createElement('button');
  Object.assign(button,{type:'button',textContent:title,disabled:pending});
  if (i === index) button.setAttribute('aria-current','step');
  button.onclick = () => { index = i; render(true); };
  nav.append(button);
 });
 area.replaceChildren();
 const heading = document.createElement('h2');
 heading.tabIndex = -1;
 heading.textContent = review ? 'Перевірте відповіді' : sections[index][0];
 area.append(heading);
 if (review) {
  const summary = document.createElement('pre');
  summary.textContent = transcript();
  area.append(summary);
 } else sections[index][1].forEach(([title,hint,required,type],j) => {
  const id = key(index,j), label = document.createElement('label'), note = document.createElement('small');
  const field = document.createElement(type ? 'input' : 'textarea');
  label.htmlFor = id;
  label.textContent = title + (required ? ' *' : '');
  note.id = 'hint-' + id;
  note.textContent = hint;
  if (type) field.type = type;
  Object.assign(field,{id,required:Boolean(required),value:answers[id] || ''});
  field.setAttribute('aria-describedby',note.id);
  field.oninput = () => {
   answers[id] = field.value;
   try { localStorage.setItem(storageKey,JSON.stringify(answers)); } catch {}
  };
  area.append(label,note,field);
 });
 back.disabled = index === 0 || pending;
 next.disabled = pending;
 next.textContent = review ? 'Надіслати бриф' : 'Далі';
 if (focus) heading.focus();
}
back.onclick = () => { index--; render(true); };
document.querySelector('#download').onclick = () => {
 const url = URL.createObjectURL(new Blob([transcript()],{type:'text/plain;charset=utf-8'}));
 const link = Object.assign(document.createElement('a'),{href:url,download:'Highlink-brief.txt'});
 link.click();
 setTimeout(() => URL.revokeObjectURL(url),1000);
};
form.onsubmit = async event => {
 event.preventDefault();
 if (pending) return;
 if (index < sections.length) { index++; render(true); return; }
 const invalid = sections.findIndex(([,fields],i) => fields.some(([, ,required,type],j) => {
  const value = answers[key(i,j)]?.trim();
  return required && (!value || (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)));
 }));
 if (invalid !== -1) {
  index = invalid;
  render(true);
  status.textContent = 'Заповніть обов’язкові поля цього розділу.';
  form.reportValidity();
  return;
 }
 pending = true;
 render();
 status.textContent = 'Надсилаємо відповіді…';
 try {
  const response = await fetch(form.action,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({_subject:'Highlink × RTEM Design — заповнений бриф',project:'Highlink',email:answers['0-1'].trim(),name:answers['0-0'].trim(),message:transcript()})});
  if (!response.ok) throw new Error('Submission failed');
  status.textContent = 'Дякуємо! Бриф надіслано команді RTEM Design.';
 } catch {
  pending = false;
  render();
  status.textContent = 'Не вдалося надіслати бриф. Спробуйте ще раз або завантажте копію відповідей.';
 }
};
render();
