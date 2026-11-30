'use strict';

const copy = {
  home:tr('Курс картасы','Карта курса'), diag:tr('Диагностика','Диагностика'),
  lesson:tr('Сабақ','Урок'), practice:tr('Жаттығу','Практика'), tutor:tr('Көмекші','Помощник'), stats:tr('Прогресс','Прогресс'),
  course:tr('Python-ды нөлден үйрен','Python с нуля'),
  intro:tr('Алғашқы жолдан бастап өз викторинаңды жасауға дейін.','От первой строки к собственной консольной викторине.'),
  start:tr('Диагностиканы бастау','Начать диагностику'), resumeDiag:tr('Диагностиканы жалғастыру','Продолжить диагностику'),
  diagIntro:tr('Алғашқы төрт модуль бойынша екі сұрақтан. Нәтиже қай сабақтан бастау керегін анықтайды.','По два вопроса на первые четыре модуля. Результат подскажет, с какого урока начать.'),
  redo:tr('Диагностиканы қайталау','Пройти диагностику заново'), result:tr('Диагностика нәтижесі','Результат диагностики'),
  unchecked:tr('Әлі тексерілмеген','Ещё не проверено'), underway:tr('Әзірленуде','В разработке'),
  levels:[tr('Бастапқы','Начальный'),tr('Орташа','Средний'),tr('Жоғары','Продвинутый')],
  open:tr('Сабақты ашу','Открыть урок'),
  nextStep:tr('Келесі қадам','Следующий шаг'), courseProgress:tr('Курс бойынша прогресс','Прогресс курса'),
  stages:[tr('Негіздер','Основы'),tr('Деректермен жұмыс','Работа с данными'),tr('Шағын жоба','Мини-проект')],
  solved:tr('Шешілді','Решено'), ready:tr('Бастауға болады','Готов к изучению'), started:tr('Орындалып жатыр','В работе'),
  variablesChanged:tr('Айнымалылар жаңарды','Переменные обновились'), outputChanged:tr('Шығаруға жаңа жол қосылды','В выводе появилась новая строка'),
  noChanges:tr('Мәндер мен шығару өзгермеді','Значения и вывод без изменений'),
  resultLabel:tr('Тексеру нәтижесі','Результат проверки'),
  resume:tr('Курсты жалғастыру','Продолжить курс'), done:tr('Аяқталды','Завершено'),
  allDone:tr('Курс аяқталды','Курс завершён'), noRecommendation:tr('Ұсыныс алу үшін диагностикадан өт.','Пройди диагностику, чтобы получить рекомендацию.'),
  review:tr('Әлсіз дағдыны қайталау','Повторить слабый навык'),
  recommended:tr('Қайталау ұсынылады','Рекомендуем повторить'),
  diagnosticReason:tr('Диагностикада осы сұрақта қателестің','В диагностике ты ошибся в вопросе'),
  chosen:tr('Таңдаған жауабың','Твой выбор'),
  practiceReason:tr('Осы тапсырмадағы соңғы жауабың қате болды','В этом задании последний ответ был неверным'),
  rangeReason:tr('range() туралы сұрақта 4-ті соңғы сан деп таңдадың. Цикл қай санда тоқтайтынын қарайық.','В вопросе про range() ты включил верхнюю границу 4. Разберём, на каком числе остановится цикл.'),
  rangeError:tr('4 — тоқтау шегі. range(1, 4) 4-ке жетпей тоқтайды, сондықтан тек 1, 2 және 3 шығады.','4 — граница остановки. range(1, 4) останавливается перед 4, поэтому выводятся только 1, 2 и 3.'),
  rangeFollowup:tr('4 те шығуы үшін қандай шек керек?','Какую границу нужно указать, чтобы 4 тоже появилось?'),
  followup:tr('Осы қадамды орындағанда қандай нәтиже шығады?','Что получится, если выполнить этот шаг?'),
  explainError:tr('Қатемді түсіндір','Объясни мою ошибку'),
  practiceProgress:tr('Жаттығу','Практика'),
  sequence:tr('Курстың реті бойынша келесі аяқталмаған модуль.','Следующий незавершённый модуль по порядку курса.'),
  difficulty:tr('Жаттығу деңгейі','Сложность практики'),
  question:tr('Сұрақ','Вопрос'), task:tr('Тапсырма','Задание'), of:tr(' / ',' из '),
  goal:tr('Мақсат','Цель'), code:tr('Python коды','Код Python'), input:tr('Енгізу','Ввод'), output:tr('Күтілетін шығару','Ожидаемый вывод'),
  lines:tr('Жолдар бойынша түсіндіру','Объяснение по строкам'), mistake:tr('Жиі кездесетін қате','Частая ошибка'),
  trace:tr('Дайын қадамдық трассалау','Подготовленная пошаговая трассировка'), traceNote:tr('Мәндер белгіленген жол орындалғаннан кейін көрсетіледі.','Значения показаны после выполнения выделенной строки.'),
  predict:tr('Бірінші қадамға дейін болжа: цикл қандай сандарды шығарады және соңғы қосынды қандай болады?','Перед первым шагом предскажи, какие числа напечатает цикл и какой будет итоговая сумма.'),
  rangeActions:tr('range() бойынша үш қадам','Три шага с range()'),
  step:tr('Келесі қадам','Следующий шаг'), reset:tr('Бастапқы күйге қайтару','Сбросить'), line:tr('Ағымдағы жол','Текущая строка'),
  values:tr('Айнымалылар','Переменные'), currentOutput:tr('Шығару','Вывод'), traceStart:tr('Орындау әлі басталған жоқ.','Выполнение ещё не началось.'),
  extra:tr('Тағы бір мысал','Ещё один пример'), projectSteps:tr('Жобаның қадамдары','Шаги проекта'), projectTests:tr('Тексеру мысалдары','Проверочные примеры'),
  given:tr('Берілгені','Дано'), find:tr('Табу керек','Нужно найти'),
  modes:{
    output:tr('Күтілетін шығарумен салыстыру','Сравнение с ожидаемым выводом'),
    blank:tr('Тексеру: бос орынды толтыру','Проверка заполнения пропуска'),
    repair:tr('Тексеру: түзетілген жолды үлгімен салыстыру','Сверка исправленной строки с образцом')
  },
  compare:tr('Жауап үлгімен салыстырылады. Python коды іске қосылмайды.','Ответ сравнивается с образцом. Код Python не запускается.'),
  answer:tr('Жауабың','Твой ответ'), submit:tr('Тексеру','Проверить'), hint:tr('Ишара','Подсказка'),
  moreHint:tr('Тағы бір ишара','Ещё подсказка'), rule:tr('Келесі тапсырмаға ереже','Правило для следующей задачи'),
  anotherInput:tr('Кіріс деректері өзгеруі мүмкін','Входные данные могут меняться'),
  singleOutput:tr('Шыққан бір жолды дәл жаз. Код пен тырнақшаларды қоспа.','Введи одну строку вывода как на экране, без кода и кавычек.'),
  numericOutput:tr('Бүтін санды тырнақшасыз және түсіндірмесіз енгіз.','Введи целое число без кавычек и пояснений.'),
  multiOutput:tr('Мәндерді шығу ретімен жеке жолдарға жаз.','Запиши значения в порядке вывода, по одному на строку.'),
  rangeOutput:tr('Мәндерді жеке жолдарға немесе үтірмен жаз.','Запиши значения по одному на строку или через запятую.'),
  blankFormat:tr('Тек бос орынға қойылатын бөлікті енгіз.','Введи только то, что нужно подставить вместо пропуска.'),
  repairFormat:tr('Тек түзетілген жолды енгіз. Бастапқы шегіністі сақта.','Введи только исправленную строку. Сохрани исходный отступ.'),
  repairIndent:tr('Функция ішіндегі жолды төрт бос орыннан баста.','Начни строку внутри функции с четырёх пробелов.'),
  format:tr('Жауап пішімін тексер.','Проверь формат ответа.'),
  rangeZero:tr('range() нөлден басталса, 0 артық шығады. Бірінші мәнді 2 күйінде қалдыр.','При начале с 0 цикл напечатает лишний ноль. Сохрани начальное значение 2.'),
  rangeFixed:tr('Тұрақты шек бір ғана кіріске сай келуі мүмкін. Жолды last = 6 және last = 8 үшін тексер.','Фиксированная граница может подойти только для одного ввода. Проверь строку при last = 6 и last = 8.'),
  emptyAnswer:tr('Жауапты енгіз.','Введи ответ.'), wrong:tr('Әзірге қате. Қайта байқап көр.','Пока неверно. Попробуй ещё раз.'),
  correct:tr('Дұрыс!','Верно!'), solution:tr('Шешуі','Решение'), nextTask:tr('Келесі тапсырма','Следующее задание'),
  empty:tr('Дерек әлі жоқ. Диагностикадан өт немесе жаттығуды баста.','Данных пока нет. Пройди диагностику или начни практику.'),
  attempts:tr('Жауап саны','Попытки'), accuracy:tr('Дұрыс жауап үлесі','Точность'), completed:tr('Шешілген тапсырмалар','Решённые задания'),
  storage:tr('Прогресс осы аккаунтта серверге сақталады.','Прогресс сохраняется на сервере в твоём аккаунте.'),
  storageError:tr('Өзгерістер серверге әлі сақталмады.','Изменения пока не сохранены на сервере.'),
  serverNeeded:tr('Кіру үшін START.cmd арқылы жергілікті серверді іске қос.','Для входа запусти локальный сервер через START.cmd.'),
  loginTitle:tr('Оқушы аккаунтына кіру','Вход в аккаунт ученика'),
  login:tr('Логин','Логин'), password:tr('Құпиясөз','Пароль'), signIn:tr('Кіру','Войти'), signOut:tr('Шығу','Выйти'),
  credentials:tr('Логин немесе құпиясөз қате.','Неверный логин или пароль.'),
  rate:tr('Әрекет тым көп. Бір минуттан кейін қайтала.','Слишком много попыток. Повтори через минуту.'),
  session:tr('Сессия аяқталды. Қайта кір.','Сессия завершилась. Войди снова.'),
  connection:tr('Серверге қосылу мүмкін болмады. Қайта байқап көр.','Связаться с сервером не удалось. Попробуй снова.'),
  retry:tr('Қайталау','Повторить'),
  import:tr('Осы браузерден прогресті импорттау','Импортировать прогресс из этого браузера'),
  importTo:tr('Прогресс мына аккаунтқа қосылады','Прогресс будет добавлен в аккаунт'),
  confirm:tr('Импортты растау','Подтвердить импорт'), cancel:tr('Бас тарту','Отмена'),
  imported:tr('Қосылған әрекеттер','Добавлено попыток'),
  importedDiag:tr('Диагностика нәтижесі көшірілді.','Результат диагностики перенесён.'),
  importedLang:tr('Тіл параметрі көшірілді.','Настройка языка перенесена.'),
  importedLevels:tr('Көшірілген деңгей параметрлері','Перенесено настроек сложности'),
  tutorIntro:tr('Python туралы сұрақ қой. Модель қосылса, сұрақ сервер арқылы жіберіледі.','Задай вопрос по Python. Если подключена модель, вопрос передаётся через сервер.'),
  promptExamples:tr('Сұрақ мысалдары','Примеры вопросов'), prompt:tr('Python туралы сұрағың','Твой вопрос по Python'),
  ask:tr('Жауап алу','Получить ответ'), waiting:tr('Жауап дайындалуда…','Готовим ответ…'), promptError:tr('Сұрақты енгіз.','Введи вопрос.'),
  unknown:tr('Мысалы, «range() қалай жұмыс істейді?» деп сұра.','Попробуй спросить «Как работает range()?» или «Зачем нужен int()?».'),
  offline:tr('Алгоритмдік офлайн режим','Алгоритмический офлайн-режим'), online:tr('Серверлік ЖИ моделі','Серверная ИИ-модель'),
  language:tr('Интерфейс тілі','Язык интерфейса')
};

const promptExamples = [
  tr('range() қалай жұмыс істейді?','Как работает range()?'),
  tr('int() не үшін керек?','Зачем нужен int()?'),
  tr('if пен elif айырмашылығы қандай?','Чем отличаются if и elif?')
];
const storageKey = 'ai-student-python-v1';
const modules = new Map(course.map(module => [module.id, module]));
const diagnostic = course.flatMap(module => (module.diagnostic ?? []).map(question => ({
  ...question, id:module.id + '/' + question.id, module
})));
const exercises = new Set(course.flatMap(module => [...(module.tasks ?? []), ...(module.rangeTasks ?? [])]
  .map(exercise => module.id + '/' + exercise.id)));

function oldProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return saved && Array.isArray(saved.attempts) ? saved : null;
  } catch { return null; }
}

const legacy = oldProgress();
function emptyProgress(lang) {
  return {lang:lang === 'ru' ? 'ru' : 'kk',diagnostic:{},practiceLevels:{},attempts:[]};
}
let state = emptyProgress(legacy?.lang);
let account = null;
let accountBusy = false;
let accountError = '';
let loginName = '';
let confirmingImport = false;
let importResult = null;
let sessionVersion = 0;
let pendingWrites = [];
let writing = null;
let storageFailed = false;

async function api(path,body) {
  const response = await fetch('/api/' + path,body === undefined ? undefined : {
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
  });
  return {status:response.status,...await response.json()};
}

function save(operation) {
  if (!account) return;
  pendingWrites.push(operation);
  return flushWrites();
}

function flushWrites() {
  if (writing || !account || !pendingWrites.length) return writing;
  writing = writePending(sessionVersion);
  return writing;
}

async function writePending(version) {
  storageFailed = false;
  while (pendingWrites.length) {
    let result;
    try { result = await api('progress',{...pendingWrites[0],account}); }
    catch { result = {}; }
    if (version !== sessionVersion) return;
    if (result.status === 401 || result.status === 409) {
      useAccount({login:null});
      accountError = 'session';
      render();
      return;
    }
    if (!result.ok) { storageFailed = true; break; }
    pendingWrites.shift();
  }
  writing = null;
  const notice = document.querySelector('#sync-status');
  if (notice) notice.innerHTML = syncNotice();
}

let page = 'home';
let moduleId = course[0].id;
let draft = null;
let traceIndex = 0;
let exerciseId;
let answerText = '';
let feedback = null;
let hintStep = 0;
let mistakeHelp = null;
let tutorText = '';
let tutorError = false;
let tutorReply = null;
let aiConfigured = false;
let busy = false;
const main = document.querySelector('#main');
const loc = value => typeof value === 'string' ? value : value[state.lang];
const t = key => loc(copy[key]);
const html = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const btn = (label, action, value = '', primary = false, attributes = '') =>
  '<button type="button" data-action="' + action + '" data-value="' + html(value) + '"' +
  (primary ? ' class="primary"' : '') + attributes + '>' + html(label) + '</button>';
const block = code => '<pre class="code"><code>' + html(code) + '</code></pre>';
const meter = (label, count, max) =>
  '<progress aria-label="' + html(label) + '" value="' + count + '" max="' + max + '"></progress>';
const diagnosticComplete = () => diagnostic.every(question => Number.isInteger(state.diagnostic[question.id]));

function skill(module) {
  if (!diagnosticComplete() || !module.diagnostic) return null;
  return diagnostic.filter(question => question.module === module)
    .reduce((score, question) => score + Number(state.diagnostic[question.id] === question.correct), 0);
}

function assigned(module) {
  if (!module.tasks) return [];
  const standard = [module.tasks[0], module.tasks[1 + practiceLevel(module)]];
  return module.rangeTasks ? [...new Set([...rangeSequence(module), ...standard])] : standard;
}

function rangeSequence(module) {
  return [module.rangeTasks[0], module.tasks[2],
    practiceLevel(module) === 2 ? module.tasks[3] : module.rangeTasks[1]];
}

const practiceLevel = module => skill(module) ??
  ([0,1,2].includes(state.practiceLevels[module.id]) ? state.practiceLevels[module.id] : 0);

function resolved(module, exercise) {
  return state.attempts.some(item => item.id === module.id + '/' + exercise.id && item.correct);
}

const solvedCount = module => assigned(module).filter(exercise => resolved(module, exercise)).length;
const completed = module => Boolean(module.tasks) && solvedCount(module) === assigned(module).length;

function nextModule() {
  return course.find(module => module.tasks && !completed(module));
}

function weakness() {
  for (const attempt of state.attempts.slice().reverse()) {
    if (attempt.correct) continue;
    const [id, taskId] = attempt.id.split('/');
    const module = modules.get(id);
    const exercise = assigned(module).find(item => item.id === taskId);
    if (exercise && !resolved(module,exercise)) return {module,exercise,reason:attempt.reason};
  }
  if (!diagnosticComplete()) return null;
  const missed = diagnostic.filter(question => state.diagnostic[question.id] !== question.correct)
    .filter(({module,id}) => id === 'loops/range-stop' ?
      !rangeSequence(module).every(exercise => resolved(module,exercise)) : !completed(module))
    .sort((a,b) => skill(a.module) - skill(b.module));
  return missed.length ? {module:missed[0].module,question:missed[0]} : null;
}

function weaknessReason(review) {
  if (review.reason === 'range-boundary') return t('rangeError');
  if (review.exercise) return t('practiceReason') + ' · ' + loc(review.exercise.prompt);
  const selected = state.diagnostic[review.question.id];
  if (review.question.id === 'loops/range-stop' && selected === 1) return t('rangeReason');
  return t('diagnosticReason') + ' · ' + loc(review.question.prompt) + ' ' +
    t('chosen') + ' · ' + loc(review.question.options[selected]) + '.';
}

function nextCard() {
  const review = weakness();
  const module = nextModule();
  const resume = module && state.attempts.some(attempt => assigned(module)
    .some(exercise => attempt.id === module.id + '/' + exercise.id));
  const reviewAction = review ? '<div><p class="recommendation">' + html(loc(review.module.title)) + '</p>' +
    btn(t('review'),'review',review.module.id,true) + '<p class="action-reason">' + html(weaknessReason(review)) + '</p></div>' : '';
  const continueAction = module ? '<div><p class="recommendation">' + html(loc(module.title)) + '</p>' +
    btn(t('resume'),resume ? 'practice' : 'lesson',module.id,!review && diagnosticComplete()) +
    '<p class="action-reason">' + t('sequence') + '</p></div>' : '<p class="feedback good">' + t('allDone') + '</p>';
  const diagnosticAction = diagnosticComplete() ? '' : '<div><p>' + t('noRecommendation') + '</p>' +
    btn(t(draft?.length ? 'resumeDiag' : 'start'),'page','diag',!review) + '</div>';
  const content = '<div class="route-grid">' + reviewAction + diagnosticAction + continueAction + '</div>';
  return '<section class="card next"><h2>' + t('nextStep') + '</h2>' + content + '</section>';
}

function courseSummary() {
  const count = course.reduce((total,module) => total + solvedCount(module),0);
  const max = course.reduce((total,module) => total + assigned(module).length,0);
  const label = t('solved') + ' ' + count + t('of') + max;
  return '<section class="card course-summary"><h2>' + t('courseProgress') + '</h2><p class="progress-count">' +
    label + '</p>' + meter(label,count,max) + '</section>';
}

function moduleCards(showButtons = true, grouped = false) {
  const review = weakness();
  const rows = course.map((module, index) => {
    const score = skill(module);
    const count = solvedCount(module);
    const max = assigned(module).length;
    const title = loc(module.title);
    const done = completed(module);
    const status = !module.tasks ? t('underway') : done ? t('done') : count ? t('started') : t('ready');
    const highlighted = review?.module === module;
    return '<li class="topic' + (done ? ' is-done' : '') + (highlighted ? ' is-recommended' : '') +
      '"><div class="module-name"><span class="module-number" aria-hidden="true">' + (index + 1) +
      '</span><div><h3>' + html(title) + '</h3><span class="label">' + status + '</span>' +
      (highlighted ? ' <span class="label review-label">' + t('recommended') + '</span>' : '') + '</div></div>' +
      '<p class="module-diagnostic"><strong>' + t('diag') + '</strong> · ' +
      (score === null ? t('unchecked') : score + '/2 · ' + loc(copy.levels[score])) + '</p>' +
      (max ? '<div class="module-practice"><p><strong>' + t('practiceProgress') + '</strong> · ' + count + '/' + max +
      '</p>' + (grouped ? '' : '<p>' + t('solved') + ' ' + count + t('of') + max + '</p>') +
      meter(title,count,max) + '</div>' + (showButtons ? btn(t('open'),'lesson',module.id,false,
        ' aria-label="' + html(t('open') + ' · ' + title) + '"') : '') : '') + '</li>';
  });
  const list = items => '<ol class="module-list">' + items.join('') + '</ol>';
  if (!grouped) return list(rows);
  return [rows.slice(0,4),rows.slice(4,7),rows.slice(7)].map((items,index) =>
    '<section class="route-stage"><h3>' + loc(copy.stages[index]) + '</h3>' + list(items) + '</section>').join('');
}

function sample(input, output, outputLabel = t('output')) {
  return (input === undefined ? '' : '<h3>' + t('input') + '</h3>' + block(input)) +
    '<h3>' + outputLabel + '</h3>' + block(output);
}

function numberedCode(source, active) {
  const code = source.split('\n').map((line, index) =>
    '<span class="code-line' + (active === index + 1 ? ' active-line' : '') + '">' +
    '<span aria-hidden="true" class="line-number">' + (index + 1) + '</span>' + html(line) + '</span>').join('');
  return '<pre class="code numbered" tabindex="0" aria-label="' + t('code') + '"><code>' + code + '</code></pre>';
}

function traceView(module) {
  const frame = module.trace[traceIndex - 1];
  const previous = module.trace[traceIndex - 2];
  const changes = frame ? [
    frame[1] !== (previous?.[1] ?? '') ? t('variablesChanged') +
      (previous?.[1] ? ' · ' + html(previous[1]) + ' → ' + html(frame[1]) : '') : '',
    frame[2] !== (previous?.[2] ?? '') ? t('outputChanged') : ''
  ].filter(Boolean) : [];
  return '<section class="card example"><h2>' + t('trace') + '</h2><p>' + t('traceNote') + '</p>' +
    (module.rangeTasks && !frame ? '<p><strong>' + t('predict') + '</strong></p>' : '') +
    numberedCode(module.code,frame?.[0]) + '<div class="trace-status" role="status">' +
    (frame ? '<p><strong>' + t('line') + ' ' + frame[0] + '</strong>' + (frame[3] ? ' · ' + loc(frame[3]) : '') +
      '</p><dl><dt>' + t('values') + '</dt><dd><code>' + html(frame[1] || '—') +
      '</code></dd></dl>' : '<p>' + t('traceStart') + '</p>') + '<h3>' + t('currentOutput') + '</h3>' +
    block(frame?.[2] || '—') + (frame ? '<p class="trace-change">' + (changes.join(' · ') || t('noChanges')) + '</p>' : '') +
    '</div><div class="actions">' +
    btn(t('step'),'step','',true,traceIndex === module.trace.length ? ' disabled' : '') +
    btn(t('reset'),'reset') + '</div></section>';
}

function lessonView() {
  const module = modules.get(moduleId);
  const steps = module.projectSteps ? '<h2>' + t('projectSteps') + '</h2><ol>' +
    module.projectSteps.map(step => '<li>' + html(loc(step)) + '</li>').join('') + '</ol>' : '';
  const more = module.extra ? '<section class="card"><h2>' + t('extra') + '</h2><p>' + html(loc(module.extra.note)) +
    '</p>' + numberedCode(module.extra.code) + sample(module.extra.input,module.extra.output) + '</section>' : '';
  const cases = module.cases ? '<section class="card"><h2>' + t('projectTests') + '</h2><div class="lesson-grid">' +
    module.cases.map(item => '<div>' + sample(item.input,item.output) + '</div>').join('') + '</div></section>' : '';
  const rangeRoute = module.rangeTasks ? '<section class="card"><h2>' + t('rangeActions') +
    '</h2><ol>' + rangeSequence(module).map(exercise => '<li>' + html(loc(exercise.prompt)) + '</li>').join('') +
    '</ol>' + btn(t('practice'),'practice',module.id,true) + '</section>' : '';
  return '<h1>' + html(loc(module.title)) + '</h1><div class="lesson-grid"><section class="card"><h2>' + t('goal') +
    '</h2><p>' + html(loc(module.goal)) + '</p>' + steps + '<h2>' + t('lines') + '</h2><ol>' +
    module.lines.map(line => '<li>' + html(loc(line)) + '</li>').join('') + '</ol><h2>' + t('mistake') +
    '</h2><p>' + html(loc(module.mistake)) + '</p></section>' +
    (module.trace ? traceView(module) : '<section class="card example"><h2>' + t('code') +
      '</h2>' + numberedCode(module.code) + sample(module.input,module.output) + '</section>') + '</div>' +
    (rangeRoute || btn(t('practice'),'practice',module.id,true)) + more + cases;
}

function mistakeExplanation(exercise) {
  if (mistakeHelp.reason === 'range-boundary') {
    return t('rangeError') + ' ' + t('rangeFollowup');
  }
  return loc(practiceHelp[exercise.id][0]) + ' ' + t('followup');
}

function knownMistake(exercise,reason) {
  if (reason === 'common' && commonMistakes[exercise.id]) return loc(commonMistakes[exercise.id]);
  const key = {'range-boundary':'rangeError','range-zero':'rangeZero','range-fixed':'rangeFixed'}[reason];
  return key ? t(key) : '';
}

function answerFormat(exercise) {
  if (exercise.mode === 'repair') return t('repairFormat') + (exercise.id === 'repair-cost' ? ' ' + t('repairIndent') : '');
  if (exercise.mode === 'blank') return t('blankFormat') + (/^-?\d+$/.test(exercise.answer) ? ' ' + t('numericOutput') : '');
  if (exercise.id === 'predict-range-output') return t('rangeOutput');
  if (exercise.answer.includes('\n')) return t('multiOutput');
  return t(/^-?\d+$/.test(exercise.answer) ? 'numericOutput' : 'singleOutput');
}

function mistakeView(exercise) {
  const reply = mistakeHelp?.reply;
  if (!reply) return btn(t(mistakeHelp?.busy ? 'waiting' : 'explainError'),'explain','',false,
    mistakeHelp?.busy ? ' disabled' : '');
  const online = reply.lang === state.lang && reply.mode === 'ai';
  return '<div id="error-reply" class="feedback" role="status"><span class="label">' +
    t(online ? 'online' : 'offline') + '</span><p>' +
    html(online ? reply.text : mistakeExplanation(exercise)) + '</p></div>';
}

function practiceView() {
  const module = modules.get(moduleId);
  const list = assigned(module);
  const index = list.findIndex(exercise => exercise.id === exerciseId);
  const exercise = list[index];
  const count = solvedCount(module);
  const rank = practiceLevel(module);
  const difficulty = skill(module) === null ? '<div class="actions" role="group" aria-label="' + t('difficulty') + '">' +
    copy.levels.map((label,i) => btn(loc(label),'difficulty',i,false,' aria-pressed="' + (i === rank) + '"')).join('') + '</div>' : '';
  const heading = '<h1>' + t('practice') + '</h1><h2>' + html(loc(module.title)) + '</h2>' + difficulty;
  if (!exercise) return heading + '<p class="feedback good">' + t('done') + ' · ' + count + t('of') +
    list.length + '</p>' + nextCard();
  const [secondHint,selfCheck,rule,secondExample] = practiceHelp[exercise.id];
  const format = answerFormat(exercise);
  const success = feedback === 'correct';
  const text = !feedback || feedback === 'emptyAnswer' ? '' : success ? ' ' + t('solution') + ' · ' +
    html(loc(exercise.solution)) : ' ' + html(feedback === 'format' ? format :
      knownMistake(exercise,mistakeHelp.reason) || loc(selfCheck));
  return heading + '<section class="card assessment practice"><span class="label">' + loc(copy.levels[rank]) +
    ' · ' + t('task') + ' ' + (index + 1) + ' / ' + list.length + '</span>' +
    meter(t('practice'),count,list.length) + '<div class="practice-grid"><div class="problem-pane"><h3>' + t('find') +
    '</h3><p>' + html(loc(exercise.prompt)) + '</p><h3>' + t('given') + '</h3>' + block(exercise.code) +
    (exercise.input === undefined ? '' : '<h3>' + t('input') + '</h3>' + block(exercise.input)) +
    (secondExample ? '<p><strong>' + t('anotherInput') + '</strong> · ' + html(loc(secondExample)) + '</p>' : '') +
    '</div><div class="answer-pane"><p><strong>' + loc(copy.modes[exercise.mode]) +
    '</strong></p><p>' + html(format) + '</p><p>' + t('compare') + '</p>' +
    (success ? '' : '<form id="practice-form" novalidate><label for="answer">' + t('answer') + '</label>' +
      (exercise.mode === 'repair' || exercise.answer.includes('\n')
        ? '<textarea class="answer" id="answer" maxlength="500" spellcheck="false"></textarea>'
        : '<input class="answer" id="answer" maxlength="500" spellcheck="false" autocomplete="off"' +
          (/^\d+$/.test(exercise.answer) ? ' inputmode="numeric"' : '') + '>') +
      '<div class="actions"><button class="primary">' + t('submit') + '</button>' +
      (hintStep === 0 ? btn(t('hint'),'hint') : hintStep === 1 ? btn(t('moreHint'),'hint') : '') + '</div></form>') +
    (hintStep ? '<div class="hint-panel" role="status"><strong>' + t('hint') + '</strong><p>' + html(loc(exercise.hint)) + '</p>' +
      (hintStep > 1 ? '<strong>' + t('moreHint') + '</strong><p>' + html(loc(secondHint)) + '</p>' : '') + '</div>' : '') +
    (feedback ? '<div class="feedback ' + (success ? 'good' : 'wrong') + '" role="status"><h3>' + t('resultLabel') + '</h3><strong>' +
      t(feedback) + '</strong>' + text + (success ? block(exercise.id === 'repair-cost' ? '    ' + exercise.answer : exercise.answer) +
        '<p><strong>' + t('rule') + '</strong> · ' + html(loc(rule)) + '</p>' : '') +
      (feedback === 'wrong' ? '<div class="actions">' + mistakeView(exercise) + '</div>' : '') + '</div>' : '') +
    (success && !completed(module) ? btn(t('nextTask'),'practice',module.id,true) : '') +
    '</div></div></section>' + (success && completed(module) ? nextCard() : '');
}

const views = {
  home:() => '<div class="course-heading"><h1>' + t('course') + '</h1><p>' + t('intro') + '</p></div>' +
    '<div class="overview-grid">' + nextCard() + courseSummary() + '</div><h2>' + t('home') + '</h2>' + moduleCards(true,true),
  diag() {
    if (diagnosticComplete() && draft === null) {
      const score = diagnostic.filter(question => state.diagnostic[question.id] === question.correct).length;
      return '<h1>' + t('result') + ' · ' + score + ' / ' + diagnostic.length + '</h1>' + nextCard() +
        '<div class="actions">' + btn(t('redo'),'redo') + '</div>' + moduleCards(false);
    }
    const index = draft?.length ?? 0;
    const question = diagnostic[index];
    return '<h1>' + t('diag') + '</h1><p>' + t('diagIntro') + '</p><section class="card assessment"><span class="label">' +
      html(loc(question.module.title)) + ' · ' + t('question') + ' ' + (index + 1) + ' / ' + diagnostic.length + '</span>' +
      meter(t('diag'),index,diagnostic.length) + block(question.code) + '<h2>' + html(loc(question.prompt)) +
      '</h2><div class="options">' + question.options.map((value, i) => btn(loc(value),'diagnostic',i)).join('') + '</div></section>';
  },
  lesson:lessonView,
  practice:practiceView,
  stats() {
    const correct = state.attempts.filter(attempt => attempt.correct);
    const total = state.attempts.length;
    const values = [total,total ? Math.round(100 * correct.length / total) + '%' : '—',new Set(correct.map(item => item.id)).size];
    return '<h1>' + t('stats') + '</h1><p>' + t('storage') + '</p>' + nextCard() +
      (!total && !diagnosticComplete() ? '<p>' + t('empty') + '</p>' :
        '<div class="grid">' + ['attempts','accuracy','completed'].map((key, i) => '<section class="card"><div class="stat">' +
          values[i] + '</div><h2>' + t(key) + '</h2></section>').join('') + '</div>' + moduleCards());
  },
  tutor() {
    const online = tutorReply?.lang === state.lang && tutorReply.mode === 'ai';
    return '<h1>' + t('tutor') + '</h1><p>' + t('tutorIntro') + '</p><section class="card tutor">' +
      '<form id="tutor-form" novalidate><label for="prompt">' + t('prompt') + '</label>' +
      '<textarea id="prompt" maxlength="500"></textarea>' +
      (tutorError ? '<p class="feedback wrong" role="status">' + t('promptError') + '</p>' : '') +
      '<div class="actions"><button class="primary"' + (busy ? ' disabled' : '') + '>' + t(busy ? 'waiting' : 'ask') +
      '</button></div></form><h2>' + t('promptExamples') + '</h2><div class="actions">' +
      promptExamples.map((example, i) => btn(loc(example),'promptExample',i)).join('') + '</div>' +
      (tutorReply ? '<div class="feedback"><span class="label">' + t(online ? 'online' : 'offline') +
        '</span><pre id="reply" role="status"></pre></div>' : '') + '</section>';
  }
};

function syncNotice() {
  return (storageFailed ? '<p class="feedback wrong">' + t('storageError') + '</p>' + btn(t('retry'),'retrySave') : '') +
    (account && accountError ? '<p class="feedback wrong">' + t(accountError) + '</p>' : '');
}

function loginView() {
  const offline = location.protocol === 'file:';
  return '<section class="card login"><h1>' + t('loginTitle') + '</h1>' +
    (offline ? '<p>' + t('serverNeeded') + '</p>' : '<form id="login-form">' +
      '<label for="login-name">' + t('login') + '</label><input id="login-name" name="login" autocomplete="username" ' +
      'value="' + html(loginName) + '" maxlength="40" required>' +
      '<label for="login-password">' + t('password') + '</label><input id="login-password" name="password" ' +
      'type="password" autocomplete="current-password" maxlength="256" required>' +
      '<div class="actions"><button class="primary"' + (accountBusy ? ' disabled' : '') + '>' + t('signIn') +
      '</button></div></form>') +
    (accountError ? '<p role="alert" class="feedback wrong">' + t(accountError) + '</p>' : '') + '</section>';
}

function importView() {
  if (!legacy) return '';
  const result = importResult ? '<p role="status" class="feedback good">' + t('imported') + ' · ' +
    importResult.attempts + '. ' + (importResult.diagnostic ? t('importedDiag') + ' ' : '') +
    (importResult.language ? t('importedLang') + ' ' : '') +
    (importResult.levels ? t('importedLevels') + ' · ' + importResult.levels + '.' : '') + '</p>' : '';
  const action = confirmingImport ? '<p>' + t('importTo') + ' <strong>' + html(account) +
    '</strong></p><div class="actions">' + btn(t('confirm'),'confirmImport','',true,accountBusy ? ' disabled' : '') +
    btn(t('cancel'),'cancelImport') + '</div>' : btn(t('import'),'showImport');
  return '<section class="card import-panel">' + action + result + '</section>';
}

function useAccount(result) {
  sessionVersion++;
  account = result.login;
  state = result.progress ?? emptyProgress(state.lang);
  page = 'home';
  moduleId = course[0].id;
  draft = null;
  traceIndex = 0;
  resetPractice();
  tutorText = '';
  tutorReply = null;
  tutorError = false;
  busy = false;
  pendingWrites = [];
  writing = null;
  storageFailed = false;
  accountError = '';
  loginName = '';
  confirmingImport = false;
  importResult = null;
}

async function login(event) {
  event.preventDefault();
  if (accountBusy) return;
  loginName = document.querySelector('#login-name').value.trim().toLowerCase();
  const password = document.querySelector('#login-password').value;
  accountBusy = true;
  accountError = '';
  render();
  try {
    const result = await api('login',{login:loginName,password});
    if (result.login) useAccount(result);
    else accountError = result.status === 401 ? 'credentials' : result.status === 429 ? 'rate' : 'connection';
  } catch { accountError = 'connection'; }
  accountBusy = false;
  render();
  focus(account ? 'main h1' : '#login-password',Boolean(account));
}

async function logout() {
  if (!account || accountBusy) return;
  if (pendingWrites.length && !storageFailed) await flushWrites();
  if (!account || pendingWrites.length) return;
  accountBusy = true;
  try {
    const result = await api('logout',{account});
    if (result.ok || result.status === 401 || result.status === 409) useAccount({login:null});
    else accountError = 'connection';
  } catch { accountError = 'connection'; }
  accountBusy = false;
  render();
  focus('#login-name');
}

async function importLegacy() {
  if (!account || !legacy || !confirmingImport || accountBusy || pendingWrites.length) return;
  accountBusy = true;
  accountError = '';
  render();
  try {
    const result = await api('import',{...legacy,account});
    if (result.imported) {
      state = result.progress;
      importResult = result.imported;
      confirmingImport = false;
    } else if (result.status === 401 || result.status === 409) {
      useAccount({login:null});
      accountError = 'session';
    } else accountError = 'connection';
  } catch { accountError = 'connection'; }
  accountBusy = false;
  render();
}

function render() {
  document.documentElement.lang = state.lang;
  document.title = 'AI STUDENT · ' + t('course');
  document.querySelector('#languages').setAttribute('aria-label',t('language'));
  document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed',button.dataset.lang === state.lang));
  const nav = ['home','diag','lesson','practice','tutor','stats'];
  document.querySelector('#nav').innerHTML = account ? nav.map(key => btn(t(key),'page',key,false,
    page === key ? ' aria-current="page"' : '')).join('') + '<div class="account-menu"><span>' +
    html(account) + '</span>' + btn(t('signOut'),'logout') + '</div>' : '';
  document.body?.classList.toggle('signed-out',!account);
  main.innerHTML = account ? '<div id="sync-status" role="status">' + syncNotice() + '</div>' +
    ((page === 'home' || page === 'stats') ? importView() : '') + views[page]() : loginView();
  if (!account) return;
  const answer = document.querySelector('#answer');
  if (answer) answer.value = answerText;
  if (page === 'tutor') {
    document.querySelector('#prompt').value = tutorText;
    if (tutorReply) document.querySelector('#reply').textContent =
      tutorReply.mode === 'ai' && tutorReply.lang === state.lang ? tutorReply.text : offlineReply(tutorReply.question);
  }
}

function resetPractice() {
  const module = modules.get(moduleId);
  exerciseId = assigned(module).find(exercise => !resolved(module,exercise))?.id;
  answerText = '';
  feedback = null;
  mistakeHelp = null;
  hintStep = 0;
}

function offlineReply(text) {
  const module = course.find(item => item.keywords?.test(text));
  if (!module) return t('unknown');
  return loc(module.goal) + '\n\n' + module.code + '\n\n' +
    (module.input === undefined ? '' : t('input') + '\n' + module.input + '\n\n') +
    t('output') + '\n' + module.output + '\n\n' +
    module.lines.map((line, i) => (i + 1) + '. ' + loc(line)).join('\n');
}

const actions = {
  page(value) {
    const next = nextModule();
    if (value === 'lesson' && page !== 'lesson') return actions.lesson(page === 'practice' ? moduleId : next?.id ?? course[0].id);
    if (value === 'practice' && page !== 'practice') return actions.practice(page === 'lesson' ? moduleId : next?.id ?? course[0].id);
    page = value;
  },
  lesson(value) { moduleId = value; traceIndex = 0; page = 'lesson'; },
  review(value) { actions.lesson(value); },
  practice(value) { moduleId = value; resetPractice(); page = 'practice'; },
  difficulty(value) {
    state.practiceLevels[moduleId] = Number(value);
    resetPractice();
    return save({kind:'level',module:moduleId,value:Number(value)});
  },
  redo() { draft = []; },
  diagnostic(value) {
    draft ??= [];
    draft.push(Number(value));
    if (draft.length === diagnostic.length) {
      state.diagnostic = Object.fromEntries(diagnostic.map((question,i) => [question.id,draft[i]]));
      draft = null;
      return save({kind:'diagnostic',value:state.diagnostic});
    }
  },
  hint() {
    hintStep = Math.min(2,hintStep + 1);
  },
  step() { traceIndex = Math.min(traceIndex + 1, modules.get(moduleId).trace.length); },
  reset() { traceIndex = 0; },
  promptExample(value) { tutorText = loc(promptExamples[Number(value)]); tutorError = false; }
};

function focus(selector, screen = false) {
  const element = document.querySelector(selector);
  if (!element) return;
  if (!element.matches('button,input,textarea')) element.tabIndex = -1;
  element.focus({preventScroll:screen});
  if (screen) window.scrollTo(0,0);
}

document.addEventListener('click', event => {
  const target = event.target.closest('button');
  if (!target) return;
  const {lang, action, value} = target.dataset;
  if (accountBusy) return;
  if (action === 'logout') return logout();
  if (action === 'confirmImport') return importLegacy();
  if (action === 'retrySave') return flushWrites();
  if (action === 'showImport' || action === 'cancelImport') {
    confirmingImport = action === 'showImport';
    render();
    focus(confirmingImport ? '[data-action="confirmImport"]' : '[data-action="showImport"]');
    return;
  }
  if (action === 'explain') return explainMistake();
  let saved;
  if (lang) { state.lang = lang; saved = save({kind:'language',value:lang}); }
  else if (account && Object.hasOwn(actions,action)) saved = actions[action](value);
  else return;
  render();
  if (lang) return saved;
  if (action === 'promptExample') focus('#prompt');
  else if (action === 'step') focus(traceIndex === modules.get(moduleId).trace.length ?
    '[data-action="reset"]' : '[data-action="step"]');
  else if (action === 'hint') focus(hintStep === 2 ? '#answer' : '[data-action="hint"]');
  else if (action === 'reset') focus('[data-action="reset"]');
  else if (action === 'difficulty') focus('[data-action="difficulty"][aria-pressed="true"]');
  else if (action === 'diagnostic' && draft) focus('.assessment h2',true);
  else focus('main h1',true);
  return saved;
});

document.addEventListener('input', event => {
  if (event.target.id === 'prompt') tutorText = event.target.value;
  if (event.target.id === 'answer') answerText = event.target.value;
  if (event.target.id === 'login-name') loginName = event.target.value;
});

async function requestTutor(payload) {
  if (aiConfigured) {
    try {
      const response = await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(payload)});
      if (response.ok) {
        const result = await response.json();
        if (typeof result.text === 'string' && result.text.trim()) return {mode:'ai',text:result.text,lang:payload.lang};
      }
    } catch { /* Fall back to the prepared explanation. */ }
  }
  return {mode:'offline'};
}

async function explainMistake() {
  const help = mistakeHelp;
  if (!help || feedback !== 'wrong' || help.busy || help.reply) return;
  const module = modules.get(moduleId);
  const exercise = assigned(module).find(item => item.id === exerciseId);
  help.busy = true;
  render();
  help.reply = await requestTutor({lang:state.lang,mistake:{
    level:practiceLevel(module), exercise:module.id + '/' + exercise.id,
    prompt:loc(exercise.prompt), code:exercise.code, input:exercise.input,
    answer:help.answer, expected:exercise.answer, result:'incorrect'
  }});
  help.busy = false;
  if (page === 'practice' && mistakeHelp === help) { render(); focus('#error-reply'); }
}

document.addEventListener('submit', async event => {
  if (event.target.id === 'login-form') return login(event);
  if (!account) return;
  if (event.target.id === 'practice-form') {
    event.preventDefault();
    const module = modules.get(moduleId);
    const exercise = assigned(module).find(item => item.id === exerciseId);
    if (!exercise || feedback === 'correct') return;
    const result = gradeAnswer(exercise,answerText);
    feedback = result.kind === 'empty' ? 'emptyAnswer' : result.kind;
    mistakeHelp = null;
    let saved;
    if (result.kind === 'correct' || result.kind === 'wrong') {
      const id = module.id + '/' + exercise.id;
      state.attempts.push({id,correct:result.kind === 'correct',reason:result.reason});
      if (result.kind === 'wrong') mistakeHelp = {answer:answerText,reason:result.reason};
      saved = save({kind:'attempt',exercise:id,answer:answerText,event:crypto.randomUUID()});
    }
    if (feedback === 'correct') hintStep = 0;
    render();
    focus(feedback === 'correct' ? '.assessment [role="status"]' : '#answer');
    return saved;
  }
  if (event.target.id !== 'tutor-form') return;
  event.preventDefault();
  if (busy) return;
  const question = tutorText.trim();
  tutorError = !question;
  if (tutorError) { render(); focus('#prompt'); return; }
  const version = sessionVersion;
  busy = true;
  tutorReply = null;
  render();
  const skills = Object.fromEntries(course.flatMap(module => skill(module) === null ? [] : [[module.id,skill(module)]]));
  const reply = await requestTutor({question,lang:state.lang,skills});
  if (version !== sessionVersion) return;
  tutorReply = {...reply,question};
  busy = false;
  if (page === 'tutor') { render(); focus('#reply'); }
});

window.addEventListener?.('beforeunload',event => {
  if (pendingWrites.length) event.preventDefault();
});

async function restoreSession() {
  if (accountBusy || location.protocol === 'file:') return;
  const version = sessionVersion;
  try {
    const result = await api('account');
    if (result.status !== 200 || accountBusy || version !== sessionVersion || result.login === account) return;
    const expired = account && !result.login;
    useAccount(result);
    if (expired) accountError = 'session';
    render();
  } catch {
    if (!account && !accountBusy && version === sessionVersion) { accountError = 'connection'; render(); }
  }
}

render();
if (location.protocol !== 'file:') {
  restoreSession();
  window.addEventListener?.('focus',restoreSession);
  fetch('/api/status').then(response => response.json()).then(status => {
    aiConfigured = status.configured === true;
  }).catch(() => {});
}

