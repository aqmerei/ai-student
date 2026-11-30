import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';
import { createApp } from './server.mjs';
import { provision } from './accounts.mjs';
import { randomUUID } from 'node:crypto';
import { mkdtemp, unlink, rmdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const source = ['data.js','examples.js','grading.js','practice-help.js','app.js'].map(file =>
  readFileSync(new URL('public/' + file, import.meta.url),'utf8')).join('\n');

function browser(store = new Map(), fetch, {signedIn = true} = {}) {
  const nodes = Object.fromEntries(['#main','#nav','#prompt','#reply','#answer','#login-name','#login-password'].map(id => [id, {}]));
  nodes['#languages'] = { setAttribute() {} };
  const events = {};
  const document = {
    documentElement:{}, querySelector:key => nodes[key], querySelectorAll:() => [],
    addEventListener:(event, callback) => { events[event] = callback; }
  };
  Object.values(nodes).forEach(node => Object.assign(node,{matches:() => true,focus() {}}));
  const context = createContext({
    localStorage:{getItem:key => store.get(key) ?? null,setItem:(key,value) => store.set(key,value)},
    document, fetch, crypto:{randomUUID}, window:{scrollTo() {}}, location:{protocol:'file:'},
    testProgress:JSON.parse(store.get('mock-server-progress') ?? 'null'),
    persist:value => store.set('mock-server-progress',JSON.stringify(value))
  });
  const run = code => runInContext(code,context);
  run(source);
  if (signedIn) run("useAccount({login:'student',progress:testProgress}); save = () => persist(state); render()");
  if (fetch) run('aiConfigured = true');
  return {run,nodes,document,events,
    submit:id => events.submit({target:{id},preventDefault(){}}),
    type:(id,value) => events.input({target:{id,value}}),
    click:dataset => events.click({target:{closest:() => ({dataset})}})};
}

const demo = "[0,1,1,1,1,1,1,1].forEach(actions.diagnostic)";

test('diagnostic identifies a specific skill and leaves unmeasured skills unscored', () => {
  const {run,nodes} = browser();
  assert.match(nodes['#main'].innerHTML,/Python-ды нөлден үйрен/);
  run("state.lang = 'ru'; actions.page('stats'); render()");
  assert.match(nodes['#main'].innerHTML,/Данных пока нет/);
  run("actions.page('diag'); render()");
  assert.match(nodes['#main'].innerHTML,/Первая программа · Вопрос 1 \/ 8/);
  run(demo + '; render()');
  assert.match(nodes['#main'].innerHTML,/Результат диагностики · 7 \/ 8/);
  assert.match(nodes['#main'].innerHTML,/Диагностика<\/strong> · 1\/2/);
  assert.match(nodes['#main'].innerHTML,/ты включил верхнюю границу 4/);
  assert.match(nodes['#main'].innerHTML,/Практика<\/strong> · 0\/2/);
  assert.equal(run("weakness().module.id"),'loops');
  assert.equal(run("nextModule().id"),'first-program');
  assert.equal(run("skill(modules.get('loops'))"),1);
  assert.equal(run("skill(modules.get('conditions'))"),2);
});

test('identical total scores recommend different missed skills; a perfect result only offers course order', () => {
  const {run,nodes,click} = browser();
  let focused = false;
  let scrolled = false;
  nodes['main h1'] = {matches:() => false, focus:options => {focused = options.preventScroll;}};
  run('window.scrollTo = (x,y) => { window.atTop = x === 0 && y === 0; }');
  run("state.lang = 'ru'; actions.page('diag'); [0,1,1,1,0,1,0,1].forEach(actions.diagnostic); render()");
  assert.match(nodes['#main'].innerHTML,/Результат диагностики · 7 \/ 8/);
  assert.equal(run('weakness().question.id'),'conditions/boundary');
  assert.match(nodes['#main'].innerHTML,/Твой выбор · Child/);
  assert.doesNotMatch(nodes['#main'].innerHTML,/ты включил верхнюю границу 4/);
  click({action:'review',value:'conditions'});
  assert.match(nodes['#main'].innerHTML,/<h1>Условия<\/h1>/);
  scrolled = run('window.atTop');
  assert.ok(focused && scrolled);
  run("actions.page('diag'); actions.redo(); [0,1,1,1,1,1,0,1].forEach(actions.diagnostic); render()");
  assert.equal(run('weakness()'),null);
  assert.match(nodes['#main'].innerHTML,/data-value="first-program" class="primary">Продолжить курс/);
});

test('demo traces a loop, explains a range mistake bilingually, fixes it and resumes after reload', async () => {
  const store = new Map();
  const {run,nodes,submit,type,click} = browser(store);
  run(demo + "; state.lang = 'ru'; render()");
  assert.match(nodes['#main'].innerHTML,/Основы[\s\S]*Работа с данными[\s\S]*Мини-проект/);
  assert.match(nodes['#main'].innerHTML,/Прогресс курса/);
  click({action:'review',value:'loops'});
  assert.match(nodes['#main'].innerHTML,/Перед первым шагом предскажи/);
  assert.match(nodes['#main'].innerHTML,/Выполнение ещё не началось/);
  assert.doesNotMatch(nodes['#main'].innerHTML,/<code>1\n2\n3\n6<\/code>/);
  run('for (let i = 0; i < 6; i++) actions.step(); render()');
  assert.match(nodes['#main'].innerHTML,/Текущая строка 3/);
  assert.match(nodes['#main'].innerHTML,/n = 2, total = 3/);
  assert.match(nodes['#main'].innerHTML,/<code>1<\/code>/);
  run('for (let i = 0; i < 6; i++) actions.step(); render()');
  assert.match(nodes['#main'].innerHTML,/Текущая строка 5/);
  assert.match(nodes['#main'].innerHTML,/<code>1\n2\n3\n6<\/code>/);
  run('actions.reset(); render()');
  assert.match(nodes['#main'].innerHTML,/Вывод<\/h3><pre class="code"><code>—/);
  click({action:'practice',value:'loops'});
  assert.match(nodes['#main'].innerHTML,/Задание 1 \/ 4/);
  assert.match(nodes['#main'].innerHTML,/Сравнение с ожидаемым выводом/);
  await submit('practice-form');
  assert.match(nodes['#main'].innerHTML,/Введи ответ/);
  type('answer','1, 2, 3, 4');
  await submit('practice-form');
  assert.match(nodes['#main'].innerHTML,/4 — граница остановки/);
  assert.match(nodes['#main'].innerHTML,/Объясни мою ошибку/);
  click({action:'hint'});
  assert.equal(nodes['#answer'].value,'1, 2, 3, 4');
  assert.equal(run('weakness().exercise.id'),'predict-range-output');
  await click({action:'explain'});
  assert.match(nodes['#main'].innerHTML,/Алгоритмический офлайн-режим/);
  click({lang:'kk'});
  assert.match(nodes['#main'].innerHTML,/Алгоритмдік офлайн режим/);
  assert.match(nodes['#main'].innerHTML,/4 — тоқтау шегі/);
  click({action:'hint'});
  assert.match(nodes['#main'].innerHTML,/Трассалауда n қандай мәндерді қабылдайтынын қара/);
  click({lang:'ru'});
  type('answer','1\r\n2\r\n3');
  await submit('practice-form');

  const reopened = browser(store);
  reopened.click({action:'review',value:'loops'});
  reopened.click({action:'practice',value:'loops'});
  assert.match(reopened.nodes['#main'].innerHTML,/Задание 2 \/ 4/);
  assert.match(reopened.nodes['#main'].innerHTML,/Проверка заполнения пропуска/);
  reopened.type('answer','5');
  await reopened.submit('practice-form');
  assert.match(reopened.nodes['#main'].innerHTML,/Верно!/);
  reopened.click({action:'practice',value:'loops'});
  assert.equal(reopened.run('exerciseId'),'transfer-range-stop');
  reopened.type('answer','10');
  await reopened.submit('practice-form');
  assert.equal(reopened.run('weakness()'),null);
  reopened.click({action:'page',value:'stats'});
  assert.match(reopened.nodes['#main'].innerHTML,/75%/);
  assert.match(reopened.nodes['#main'].innerHTML,/Практика<\/strong> · 3\/4/);
  assert.match(reopened.nodes['#main'].innerHTML,/Решено 3 из 4/);
  assert.equal(reopened.run('state.attempts.length'),4);
});

test('if trace skips the false branch and keeps the same code in both languages', () => {
  const {run,nodes} = browser();
  run("actions.lesson('conditions'); actions.step(); actions.step(); render()");
  assert.match(nodes['#main'].innerHTML,/Ағымдағы жол 2<\/strong> · Жалған/);
  run("state.lang = 'ru'; actions.step(); render()");
  assert.match(nodes['#main'].innerHTML,/Текущая строка 4<\/strong> · Истина/);
  assert.match(nodes['#main'].innerHTML,/elif 12 &lt;= age and age &lt; 18:/);
  run('actions.step(); render()');
  assert.match(nodes['#main'].innerHTML,/<code>Teen<\/code>/);
});

test('legacy results stay intact and are excluded from Python scores', () => {
  const legacy = JSON.stringify({lang:'ru',answers:[1,2,0,1],attempts:[{topic:1,level:0,correct:true}]});
  const store = new Map([['ai-student-cs-v1',legacy]]);
  const {run,nodes} = browser(store);
  assert.match(nodes['#main'].innerHTML,/Python-ды нөлден үйрен/);
  assert.equal(run('state.attempts.length'),0);
  assert.equal(run('diagnosticComplete()'),false);
  run(demo);
  assert.equal(store.get('ai-student-cs-v1'),legacy);
});

test('existing solved loop exercises survive the addition of two tasks', () => {
  const original = {lang:'ru',diagnostic:{},practiceLevels:{loops:1},attempts:[
    {id:'loops/trace-sum',correct:true},{id:'loops/fix-range-stop',correct:true}
  ]};
  const {run} = browser(new Map([['mock-server-progress',JSON.stringify(original)]]));
  assert.equal(run("solvedCount(modules.get('loops'))"),2);
  run("actions.practice('loops')");
  assert.equal(run('exerciseId'),'predict-range-output');
});

test('practice levels share a core exercise and assign distinct follow-ups', () => {
  const {run} = browser();
  assert.equal(run("assigned(modules.get('loops')).at(-1).id"),'while-counter');
  run(demo);
  assert.equal(run("assigned(modules.get('loops'))[1].id"),'fix-range-stop');
  run("actions.redo(); [0,1,1,1,1,1,0,1].forEach(actions.diagnostic)");
  assert.equal(run("assigned(modules.get('loops'))[2].id"),'repair-range-step');
  assert.equal(run("assigned(modules.get('loops')).at(-1).id"),'trace-sum');
});

test('eight ready modules have unique task identities and complete bilingual materials', () => {
  const {run,nodes} = browser();
  assert.equal(run('course.length'),8);
  assert.equal(run('exercises.size'),34);
  assert.equal(run('course.every(item => item.lines.length === item.code.split("\\n").length)'),true);
  run(demo + "; state.lang = 'ru'; actions.page('home'); render()");
  assert.equal((nodes['#main'].innerHTML.match(/Ещё не проверено/g) ?? []).length,4);
  for (const id of ['strings-lists','functions','dictionaries-errors','quiz-project']) {
    run('actions.lesson(' + JSON.stringify(id) + '); render()');
    assert.match(nodes['#main'].innerHTML,/Объяснение по строкам/);
    assert.match(nodes['#main'].innerHTML,/Ожидаемый вывод/);
  }
  assert.match(nodes['#main'].innerHTML,/Score: 3 \/ 3/);
  assert.match(nodes['#main'].innerHTML,/Score: 2 \/ 3/);
  assert.match(nodes['#main'].innerHTML,/Score: 0 \/ 3/);
});

test('all 34 exercises have distinct bilingual first and second hints, feedback and transfer rules', () => {
  const {run} = browser();
  run(`
    for (const module of course) {
      for (const exercise of [...module.tasks,...(module.rangeTasks ?? [])]) {
        const help = practiceHelp[exercise.id];
        const samples = [exercise.prompt,exercise.hint,exercise.solution,...help];
        if (!samples.every(pair => pair.kk?.trim() && pair.ru?.trim())) throw Error(exercise.id);
        if (help[0].ru === exercise.hint.ru || help[0].kk === exercise.hint.kk ||
            help[1].ru === help[0].ru || help[1].kk === help[0].kk) throw Error(exercise.id);
        if (exercise.input !== undefined && !help[3]) throw Error(exercise.id);
        const indent = exercise.id === 'repair-cost' ? '    ' : '';
        if (gradeAnswer(exercise,indent + exercise.answer).kind !== 'correct') throw Error(exercise.id);
        const common = commonAnswers[exercise.id] ?? ({
          'predict-range-output':'1, 2, 3, 4','fix-range-stop':'4',
          'repair-range-step':'for n in range(0, last + 1, 2):'
        })[exercise.id];
        if (!gradeAnswer(exercise,indent + common).reason) throw Error(exercise.id);
      }
    }
  `);
});

test('each module accepts a correct answer and offers task-specific feedback for an incorrect one', async () => {
  const {run,nodes,type,submit,click} = browser();
  const ids = JSON.parse(run('JSON.stringify(course.map(module => module.id))'));
  const wrong = ['Stop\nGo','749','200','1, 2, 3, 4','3','74','4','Score: 3'];
  for (let index = 0; index < ids.length; index++) {
    run('actions.practice(' + JSON.stringify(ids[index]) + '); state.lang = "ru"; render()');
    const answer = run('assigned(modules.get(moduleId))[0].answer');
    type('answer',wrong[index]);
    click({action:'hint'});
    assert.match(nodes['#main'].innerHTML,/Ещё подсказка/);
    click({action:'hint'});
    click({lang:'kk'});
    assert.equal(nodes['#answer'].value,wrong[index]);
    await submit('practice-form');
    assert.match(nodes['#main'].innerHTML,/Әзірге қате/);
    await click({action:'explain'});
    assert.match(nodes['#main'].innerHTML,/Алгоритмдік офлайн режим/);
    type('answer',answer);
    await submit('practice-form');
    assert.match(nodes['#main'].innerHTML,/Келесі тапсырмаға ереже/);
  }
  assert.equal(run('state.attempts.length'),16);
});

test('format, known range mistakes and uncertain errors have different grading', async () => {
  const {run,nodes,type,submit} = browser();
  run("state.lang = 'ru'; actions.practice('loops')");
  type('answer','1; 2; 3');
  await submit('practice-form');
  assert.match(nodes['#main'].innerHTML,/Проверь формат ответа/);
  assert.equal(run('state.attempts.length'),0);
  type('answer','8, 9');
  await submit('practice-form');
  assert.match(nodes['#main'].innerHTML,/записывай значение только при выполнении строки print\(n\)/);
  assert.equal(run('mistakeHelp.reason'),undefined);
  run(`
    const advanced = modules.get('loops').tasks[3];
    if (gradeAnswer(advanced,'for n in range(0, last + 1, 2):').reason !== 'range-zero') throw Error('zero');
    if (gradeAnswer(advanced,'for n in range(2, 9, 2):').reason !== 'range-fixed') throw Error('fixed');
    if (gradeAnswer(advanced,'for n in range(2,last+1,2):').kind !== 'correct') throw Error('spacing');
    const functionBody = modules.get('functions').tasks[3];
    if (gradeAnswer(functionBody,'return price * count').kind !== 'format') throw Error('indent');
    if (gradeAnswer(functionBody,'    return price*count').kind !== 'correct') throw Error('indented');
  `);
});

test('unassessed practice allows a saved difficulty and checks repaired code as a sample', async () => {
  const store = new Map();
  const {run,type,submit} = browser(store);
  run(demo + "; actions.practice('quiz-project'); actions.difficulty(2)");
  type('answer','Score: 2');
  await submit('practice-form');

  const resumed = browser(store);
  resumed.run("actions.practice('quiz-project')");
  assert.equal(resumed.run('exerciseId'),'repair-perfect-check');
  resumed.type('answer','if score = = len(questions):');
  await resumed.submit('practice-form');
  assert.equal(resumed.run('feedback'),'wrong');
  resumed.type('answer','if score==len(questions):');
  await resumed.submit('practice-form');
  assert.equal(resumed.run('feedback'),'correct');
  assert.equal(resumed.run("completed(modules.get('quiz-project'))"),true);
  assert.equal(resumed.run("skill(modules.get('quiz-project'))"),null);
});

test('tutor examples fill the field and offline explanations change language', async () => {
  const {run,nodes,submit} = browser();
  run("actions.page('tutor'); actions.promptExample(0); render()");
  assert.equal(nodes['#prompt'].value,'range() қалай жұмыс істейді?');
  await submit('tutor-form');
  assert.match(nodes['#main'].innerHTML,/Алгоритмдік офлайн режим/);
  assert.match(nodes['#reply'].textContent,/range\(1, 4\)/);
  run("state.lang = 'ru'; render()");
  assert.match(nodes['#reply'].textContent,/Правая граница 4 исключена/);
});

test('configured tutor falls back when the model returns an error', async () => {
  const {run,nodes,submit} = browser(new Map(),async url => url === '/api/status' ?
    {json:async () => ({configured:true})} : {ok:false});
  await new Promise(resolve => setImmediate(resolve));
  run("actions.page('tutor'); actions.promptExample(1); render()");
  await submit('tutor-form');
  assert.match(nodes['#main'].innerHTML,/Алгоритмдік офлайн режим/);
  assert.match(nodes['#reply'].textContent,/count = int\(input\(\)\)/);
});

async function serve(t, options, cleanup) {
  const server = createApp(options).listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(async () => {
    await close(server);
    if (cleanup) await cleanup();
  });
  return 'http://127.0.0.1:' + server.address().port;
}
const request = data => ({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
const sample = {lang:'kk',question:'range() қалай жұмыс істейді?',skills:{loops:1}};
const close = server => new Promise((resolve,reject) => server.close(error => error ? reject(error) : resolve()));
const send = (base,path,data,cookie) => {
  const options = data === undefined ? {headers:{}} : request(data);
  options.headers.Connection = 'close';
  if (cookie) options.headers.Cookie = cookie;
  return fetch(base + '/api/' + path,options);
};

async function testDatabase() {
  const directory = await mkdtemp(join(tmpdir(),'ai-student-test-'));
  const path = join(directory,'students.sqlite');
  return {dbPath:path,cleanup:async () => { await unlink(path); await rmdir(directory); }};
}

test('two SQLite accounts retain sessions and progress, isolate data and import the same set twice', async t => {
  const {dbPath,cleanup} = await testDatabase();
  let server;
  t.after(async () => {
    if (server?.listening) await close(server);
    await cleanup();
  });
  const firstPassword = await provision(dbPath,'create','student-one');
  const secondPassword = await provision(dbPath,'create','student-two');
  assert.notEqual(firstPassword,secondPassword);
  assert.ok(!readFileSync(dbPath).includes(Buffer.from(firstPassword)));
  assert.ok(!readFileSync(dbPath).includes(Buffer.from(secondPassword)));
  server = createApp({dbPath}).listen(0,'127.0.0.1');
  await once(server,'listening');
  const port = server.address().port;
  const base = 'http://127.0.0.1:' + port;
  const get = async cookie => (await send(base,'account',undefined,cookie)).json();
  async function login(name,password) {
    const response = await send(base,'login',{login:name,password});
    assert.equal(response.status,200);
    const session = response.headers.get('set-cookie');
    assert.match(session,/HttpOnly; SameSite=Strict; Path=\/; Max-Age=604800/);
    return session.split(';')[0];
  }
  const first = await login('student-one',firstPassword);
  const second = await login('student-two',secondPassword);
  assert.equal((await get(first)).login,'student-one');
  assert.deepEqual((await get(second)).progress.attempts,[]);
  assert.deepEqual(await get(undefined),{login:null});
  assert.equal((await send(base,'progress',{account:'student-one',kind:'language',value:'ru'},second)).status,409);
  assert.equal((await send(base,'progress',{account:'student-one',kind:'language',value:'ru'})).status,401);
  assert.equal((await fetch(base + '/api/account?login=student-one',{headers:{Cookie:second}}).then(r => r.json())).login,'student-two');
  assert.equal((await send(base,'progress',{account:'student-one',kind:'language',value:'ru'},first)).status,200);
  assert.equal((await send(base,'progress',{account:'student-one',kind:'level',module:'functions',value:2},first)).status,200);
  const diag = JSON.parse(browser().run(demo + '; JSON.stringify(state.diagnostic)'));
  assert.equal((await send(base,'progress',{account:'student-one',kind:'diagnostic',value:diag},first)).status,200);
  const event = {account:'student-one',kind:'attempt',event:randomUUID(),exercise:'loops/fix-range-stop',answer:'4',correct:true};
  assert.equal((await send(base,'progress',event,first)).status,200);
  assert.equal((await send(base,'progress',event,first)).status,200);
  assert.deepEqual((await get(first)).progress.attempts,[{id:'loops/fix-range-stop',correct:false,reason:'range-boundary'}]);
  const legacy = {account:'student-one',lang:'kk',diagnostic:{...diag,'loops/range-stop':0},
    practiceLevels:{functions:0},attempts:[
      {id:'loops/predict-range-output',correct:false},{id:'loops/predict-range-output',correct:false},
      {id:'loops/predict-range-output',correct:true},{id:'unknown',correct:true}
    ]};
  const imported = await send(base,'import',legacy,first).then(r => r.json());
  assert.deepEqual(imported.imported,{attempts:3,diagnostic:false,language:false,levels:0});
  assert.equal((await send(base,'import',legacy,first).then(r => r.json())).imported.attempts,0);
  assert.equal((await send(base,'import',legacy,second)).status,409);
  const before = (await get(first)).progress;
  assert.equal(before.attempts.length,4);
  assert.equal(before.lang,'ru');
  assert.equal(before.practiceLevels.functions,2);
  assert.deepEqual(before.diagnostic,diag);
  assert.deepEqual((await get(second)).progress.attempts,[]);
  assert.equal((await send(base,'logout',{account:'student-one'},first)).status,200);
  assert.deepEqual(await get(first),{login:null});
  const reentered = await login('student-one',firstPassword);
  assert.deepEqual((await get(reentered)).progress,before);
  await close(server);
  server = createApp({dbPath}).listen(port,'127.0.0.1');
  await once(server,'listening');
  assert.deepEqual((await get(reentered)).progress,before);
  const resetPassword = await provision(dbPath,'reset','student-one');
  assert.deepEqual(await get(reentered),{login:null});
  assert.equal((await send(base,'login',{login:'student-one',password:firstPassword})).status,401);
  const afterReset = await login('student-one',resetPassword);
  assert.deepEqual((await get(afterReset)).progress,before);
  assert.equal((await get(second)).login,'student-two');
  const db = new DatabaseSync(dbPath);
  try {
    db.prepare('UPDATE sessions SET expires = 0 WHERE student_id = (SELECT id FROM students WHERE login = ?)').run('student-two');
  } finally { db.close(); }
  assert.deepEqual(await get(second),{login:null});
});

test('the provisioning command and login/import UI work with the SQLite server', async t => {
  const {dbPath,cleanup} = await testDatabase();
  const {stdout} = await promisify(execFile)(process.execPath,[
    fileURLToPath(new URL('students.mjs',import.meta.url)),'create','classroom-demo'
  ],{env:{...process.env,AI_STUDENT_DB:dbPath}});
  const password = stdout.match(/Initial password: ([\w-]+)/)?.[1];
  assert.ok(password);
  const base = await serve(t,{dbPath},cleanup);
  let cookie;
  const fetchFromPage = async (url,options) => {
    const response = await send(base,url.slice('/api/'.length),options?.body ? JSON.parse(options.body) : undefined,cookie);
    const session = response.headers.get('set-cookie');
    if (session) cookie = session.split(';')[0];
    return response;
  };
  const seed = new Map([['ai-student-python-v1',JSON.stringify({lang:'ru',
    attempts:[{id:'loops/predict-range-output',correct:true}]})]]);
  const first = browser(seed,fetchFromPage,{signedIn:false});
  first.run("location.protocol = 'http:'; render()");
  assert.match(first.nodes['#main'].innerHTML,/Вход в аккаунт ученика/);
  first.nodes['#login-name'].value = 'classroom-demo';
  first.nodes['#login-password'].value = 'wrong-password';
  await first.submit('login-form');
  assert.match(first.nodes['#main'].innerHTML,/Неверный логин или пароль/);
  first.nodes['#login-password'].value = password;
  await first.submit('login-form');
  assert.match(first.nodes['#nav'].innerHTML,/classroom-demo/);
  first.click({action:'showImport'});
  assert.match(first.nodes['#main'].innerHTML,/<strong>classroom-demo<\/strong>/);
  await first.click({action:'confirmImport'});
  assert.match(first.nodes['#main'].innerHTML,/Добавлено попыток · 1/);
  await first.click({action:'practice',value:'loops'});
  first.type('answer','5');
  await first.submit('practice-form');
  assert.match(first.nodes['#main'].innerHTML,/Верно!/);
  const reloaded = browser(seed,fetchFromPage,{signedIn:false});
  await reloaded.run("location.protocol = 'http:'; restoreSession()");
  assert.match(reloaded.nodes['#nav'].innerHTML,/classroom-demo/);
  assert.equal(reloaded.run('state.attempts.length'),2);
  await reloaded.click({action:'logout'});
  assert.match(reloaded.nodes['#main'].innerHTML,/Вход в аккаунт ученика/);
  assert.equal(reloaded.run('state.attempts.length'),0);
});

test('inline assistant only labels a returned model answer as online and leaves grading to the app', async () => {
  let forwarded;
  let unavailable = false;
  const {run,nodes,submit,type,click} = browser(new Map(),async (url,request) => {
    if (url === '/api/status') return {json:async () => ({configured:true})};
    forwarded = JSON.parse(request.body);
    return unavailable ? {ok:false} : {ok:true,json:async () => ({text:'На каком числе остановится range()?'})};
  });
  await new Promise(resolve => setImmediate(resolve));
  run(demo + "; state.lang = 'ru'; actions.practice('loops'); render()");
  type('answer','1, 2, 3, 4');
  await submit('practice-form');
  assert.doesNotMatch(nodes['#main'].innerHTML,/Серверная ИИ-модель/);
  await click({action:'explain'});
  assert.equal(forwarded.lang,'ru');
  assert.equal(forwarded.mistake.level,1);
  assert.equal(forwarded.mistake.result,'incorrect');
  assert.equal(forwarded.mistake.answer,'1, 2, 3, 4');
  assert.match(forwarded.mistake.prompt,/Предскажи полный вывод/);
  assert.match(nodes['#main'].innerHTML,/Серверная ИИ-модель/);
  assert.equal(run('state.attempts.length'),1);
  assert.equal(run('state.attempts[0].correct'),false);
  click({lang:'kk'});
  assert.match(nodes['#main'].innerHTML,/Алгоритмдік офлайн режим/);
  assert.doesNotMatch(nodes['#main'].innerHTML,/На каком числе остановится/);
  unavailable = true;
  type('answer','1, 2');
  await submit('practice-form');
  await click({action:'explain'});
  assert.match(nodes['#main'].innerHTML,/Алгоритмдік офлайн режим/);
  assert.match(nodes['#main'].innerHTML,/Алғашқы екі мән — 1 және 2/);
  assert.doesNotMatch(nodes['#main'].innerHTML,/4 — тоқтау шегі/);
});

test('localhost serves all browser assets and reports missing optional configuration', async t => {
  const base = await serve(t);
  for (const path of ['/','/style.css','/app.js','/data.js','/examples.js','/grading.js','/practice-help.js']) {
    assert.equal((await fetch(base + path)).status,200);
  }
  assert.deepEqual(await (await fetch(base + '/api/status')).json(),{configured:false});
  assert.equal((await fetch(base + '/api/tutor',request(sample))).status,503);
});

test('configured proxy validates input and forwards measured Python skills to a stub', async t => {
  let forwarded;
  const {dbPath,cleanup} = await testDatabase();
  const password = await provision(dbPath,'create','test-tutor');
  const base = await serve(t,{dbPath,apiKey:'test-key',model:'test-model',fetchModel:async (url,request) => {
    forwarded = {url,body:JSON.parse(request.body)};
    return new Response(JSON.stringify({output:[{type:'message',content:[{type:'output_text',text:'Тест жауабы'}]}]}));
  }},cleanup);
  const login = await fetch(base + '/api/login',request({login:'test-tutor',password}));
  const cookie = login.headers.get('set-cookie').split(';')[0];
  const ask = body => send(base,'tutor',body,cookie);
  assert.equal((await ask({...sample,skills:{functions:2}})).status,400);
  assert.equal((await ask({...sample,question:'a'.repeat(9000)})).status,413);
  assert.deepEqual(await (await ask(sample)).json(),{text:'Тест жауабы'});
  assert.equal(forwarded.url,'https://api.openai.com/v1/responses');
  assert.equal(forwarded.body.store,false);
  assert.deepEqual(JSON.parse(forwarded.body.input),{language:'Kazakh',skills:{loops:1},studentQuestion:sample.question});
  const mistake = {level:1,exercise:'loops/fix-range-stop',prompt:'Шекті енгіз.',code:'range(1, ___)',
    answer:'4',expected:'5',result:'incorrect'};
  assert.equal((await ask({lang:'kk',mistake:{...mistake,result:'correct'}})).status,400);
  assert.equal((await ask({lang:'kk',mistake})).status,200);
  assert.deepEqual(JSON.parse(forwarded.body.input),{language:'Kazakh',checkedExercise:mistake});
});

