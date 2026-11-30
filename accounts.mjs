import { DatabaseSync } from 'node:sqlite';
import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';

export const defaultDatabase = fileURLToPath(new URL('ai-student.sqlite',import.meta.url));
const hashPassword = promisify(scrypt);
const digest = value => createHash('sha256').update(value).digest('hex');
const validLogin = value => typeof value === 'string' && /^[a-z0-9][a-z0-9_.-]{2,39}$/.test(value);
const sessionAge = 7 * 24 * 60 * 60;
const saltSize = 16;
const keySize = 64;

const catalog = runInNewContext(['data.js','examples.js','grading.js'].map(file =>
  readFileSync(new URL('public/' + file,import.meta.url),'utf8')).join('\n') + '\n({course, gradeAnswer})');
const modules = new Set(catalog.course.map(module => module.id));
const questions = new Map(catalog.course.flatMap(module => (module.diagnostic ?? []).map(question =>
  [module.id + '/' + question.id,question.options.length])));
const tasks = new Map(catalog.course.flatMap(module => [...module.tasks,...(module.rangeTasks ?? [])].map(task =>
  [module.id + '/' + task.id,task])));
const validLang = value => value === 'ru' || value === 'kk';
const entries = value => value && typeof value === 'object' && !Array.isArray(value) ? Object.entries(value) : [];

function openDatabase(path) {
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY, login TEXT UNIQUE NOT NULL, password TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, student_id INTEGER NOT NULL REFERENCES students(id), expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS settings (student_id INTEGER NOT NULL REFERENCES students(id), name TEXT NOT NULL, value TEXT NOT NULL,
      PRIMARY KEY (student_id, name));
    CREATE TABLE IF NOT EXISTS attempts (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL REFERENCES students(id), event TEXT NOT NULL,
      exercise TEXT NOT NULL, correct INTEGER NOT NULL, reason TEXT, UNIQUE (student_id, event));
  `);
  return db;
}

async function passwordHash(password,salt) {
  return Buffer.from(await hashPassword(password,salt,keySize,{N:32768,r:8,p:1,maxmem:64 * 1024 * 1024}));
}

export async function provision(path,action,login,initialPassword) {
  if (!validLogin(login)) throw new Error('Use 3–40 lowercase Latin letters, digits, dots, dashes or underscores. Start with a letter or digit.');
  const password = initialPassword ?? randomBytes(15).toString('base64url');
  const salt = randomBytes(saltSize);
  const hash = salt.toString('hex') + ':' + (await passwordHash(password,salt)).toString('hex');
  const db = openDatabase(path);
  try {
    db.exec('BEGIN IMMEDIATE');
    if (action === 'create') db.prepare('INSERT INTO students (login,password) VALUES (?,?)').run(login,hash);
    else if (action === 'reset') {
      const row = db.prepare('UPDATE students SET password = ? WHERE login = ? RETURNING id').get(hash,login);
      if (!row) throw new Error('Account not found.');
      db.prepare('DELETE FROM sessions WHERE student_id = ?').run(row.id);
    } else throw new Error('Unknown command.');
    db.exec('COMMIT');
  } catch (error) { db.exec('ROLLBACK'); throw error; }
  finally { db.close(); }
  return password;
}

if (process.env.RENDER_EXTERNAL_URL && process.env.JURY_DEMO_PASSWORD) {
  const password = process.env.JURY_DEMO_PASSWORD;
  if (password.length < 16 || password.length > 128) {
    throw new Error('JURY_DEMO_PASSWORD must contain 16–128 characters.');
  }
  try {
    await provision(process.env.AI_STUDENT_DB || defaultDatabase,'create','jury-demo',password);
  } catch (error) {
    if (error.errcode !== 2067) throw error;
  }
}

export async function readJson(req,limit) {
  if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
    req.resume();
    return {status:415};
  }
  const chunks = [];
  let size = 0;
  try {
    for await (const chunk of req.iterator({destroyOnReturn:false})) {
      size += chunk.length;
      if (size > limit) { req.resume(); return {status:413}; }
      chunks.push(chunk);
    }
    const value = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    return value && typeof value === 'object' && !Array.isArray(value) ? {value} : {status:400};
  } catch { return {status:400}; }
}

export function createAccounts(path) {
  const db = openDatabase(path);
  const clock = () => Math.floor(Date.now() / 1000);
  const attempts = db.prepare('SELECT exercise AS id, correct, reason FROM attempts WHERE student_id = ? ORDER BY id');
  const insertAttempt = db.prepare('INSERT OR IGNORE INTO attempts (student_id,event,exercise,correct,reason) VALUES (?,?,?,?,?)');
  const set = db.prepare('INSERT INTO settings VALUES (?,?,?) ON CONFLICT(student_id,name) DO UPDATE SET value = excluded.value');
  const seed = db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?,?)');
  const publicOrigin = process.env.RENDER_EXTERNAL_URL ? new URL(process.env.RENDER_EXTERNAL_URL).origin : null;
  const cookie = (token,age) => 'ai_student_session=' + token + '; HttpOnly; SameSite=Strict; Path=/; Max-Age=' + age + (publicOrigin?.startsWith('https://') ? '; Secure' : '');
  let activeLogins = 0;
  const loginAttempts = new Map();

  function progress(id) {
    const settings = Object.fromEntries(db.prepare('SELECT name,value FROM settings WHERE student_id = ?')
      .all(id).map(row => [row.name,JSON.parse(row.value)]));
    return {
      lang:settings.lang ?? 'kk',
      diagnostic:settings.diagnostic ?? {},
      practiceLevels:Object.fromEntries(Object.entries(settings).filter(([name]) => modules.has(name))),
      attempts:attempts.all(id).map(row => ({id:row.id,correct:Boolean(row.correct),reason:row.reason ?? undefined}))
    };
  }

  function current(req) {
    const token = req.headers.cookie?.match(/(?:^|;\s*)ai_student_session=([a-f0-9]{64})(?:;|$)/)?.[1];
    if (!token) return null;
    return db.prepare(`SELECT students.id, students.login, sessions.token FROM sessions
      JOIN students ON students.id = sessions.student_id WHERE token = ? AND expires > ?`).get(digest(token),clock());
  }

  function diagnostic(value) {
    return Object.fromEntries(entries(value).filter(([id, answer]) =>
      questions.has(id) && Number.isInteger(answer) && answer >= 0 && answer < questions.get(id)));
  }

  function saveOperation(id,op) {
    if (op.kind === 'language' && validLang(op.value)) set.run(id,'lang',JSON.stringify(op.value));
    else if (op.kind === 'level' && modules.has(op.module) && [0,1,2].includes(op.value)) {
      set.run(id,op.module,JSON.stringify(op.value));
    } else if (op.kind === 'diagnostic') {
      const answers = diagnostic(op.value);
      if (Object.keys(answers).length !== questions.size) return false;
      set.run(id,'diagnostic',JSON.stringify(answers));
    } else if (op.kind === 'attempt' && tasks.has(op.exercise) && typeof op.event === 'string' &&
        /^[a-f0-9-]{36}$/.test(op.event) && typeof op.answer === 'string' && op.answer.length <= 500) {
      const result = catalog.gradeAnswer(tasks.get(op.exercise),op.answer);
      if (result.kind === 'empty' || result.kind === 'format') return false;
      insertAttempt.run(id,'live:' + op.event,op.exercise,Number(result.kind === 'correct'),result.reason ?? null);
    } else return false;
    return true;
  }

  function importProgress(id,data) {
    if (!Array.isArray(data.attempts) || data.attempts.length > 25000) return null;
    db.exec('BEGIN IMMEDIATE');
    try {
      const answers = diagnostic(data.diagnostic);
      const hasDiagnostic = Object.keys(answers).length === questions.size;
      const importedDiagnostic = hasDiagnostic && seed.run(id,'diagnostic',JSON.stringify(answers)).changes > 0;
      const importedLanguage = validLang(data.lang) && seed.run(id,'lang',JSON.stringify(data.lang)).changes > 0;
      let importedLevels = 0;
      for (const [module,level] of entries(data.practiceLevels)) {
        if (modules.has(module) && [0,1,2].includes(level)) importedLevels += seed.run(id,module,JSON.stringify(level)).changes;
      }
      const occurrences = new Map();
      let importedAttempts = 0;
      for (const attempt of data.attempts) {
        if (!attempt || !tasks.has(attempt.id) || typeof attempt.correct !== 'boolean') continue;
        const signature = attempt.id + ':' + Number(attempt.correct);
        const ordinal = (occurrences.get(signature) ?? 0) + 1;
        occurrences.set(signature,ordinal);
        const reason = attempt.reason === 'range-boundary' ? attempt.reason : null;
        importedAttempts += insertAttempt.run(id,'legacy:' + signature + ':' + ordinal,
          attempt.id,Number(attempt.correct),reason).changes;
      }
      db.exec('COMMIT');
      return {attempts:importedAttempts,diagnostic:importedDiagnostic,language:importedLanguage,levels:importedLevels};
    } catch (error) { db.exec('ROLLBACK'); throw error; }
  }

  async function handle(req,res,route,json) {
    if (req.method === 'GET' && route === '/api/account') {
      const student = current(req);
      return json(200,student ? {login:student.login,progress:progress(student.id)} : {login:null});
    }
    if (req.method !== 'POST') return json(404,{error:'not_found'});
    if (req.headers.origin && req.headers.origin !== (publicOrigin ?? 'http://' + req.headers.host)) return json(403,{error:'origin'});
    const student = current(req);
    if (route !== '/api/login' && !student) return json(401,{error:'session'});
    const {status,value} = await readJson(req,route === '/api/import' ? 2 * 1024 * 1024 : 8192);
    if (status) return json(status,{error:'payload'});
    if (route === '/api/login') {
      const {login,password} = value;
      if (!validLogin(login) || typeof password !== 'string' || !password || password.length > 256) {
        return json(401,{error:'credentials'});
      }
      const now = clock();
      for (const [key,hit] of loginAttempts) if (hit.until <= now) loginAttempts.delete(key);
      const hit = loginAttempts.get(login) ?? {count:0,until:now + 60};
      if (hit.count >= 8 || activeLogins >= 4 || loginAttempts.size >= 1024) return json(429,{error:'rate'});
      hit.count++;
      loginAttempts.set(login,hit);
      const row = db.prepare('SELECT id,password FROM students WHERE login = ?').get(login);
      const [salt,key] = row?.password.split(':') ?? ['00'.repeat(saltSize),'00'.repeat(keySize)];
      activeLogins++;
      let actual;
      try { actual = await passwordHash(password,Buffer.from(salt,'hex')); }
      finally { activeLogins--; }
      if (!timingSafeEqual(actual,Buffer.from(key,'hex')) || !row) return json(401,{error:'credentials'});
      const token = randomBytes(32).toString('hex');
      db.exec('BEGIN IMMEDIATE');
      try {
        if (db.prepare('SELECT password FROM students WHERE id = ?').get(row.id)?.password !== row.password) {
          db.exec('ROLLBACK');
          return json(401,{error:'credentials'});
        }
        if (student) db.prepare('DELETE FROM sessions WHERE token = ?').run(student.token);
        db.prepare('DELETE FROM sessions WHERE expires <= ?').run(now);
        db.prepare('INSERT INTO sessions VALUES (?,?,?)').run(digest(token),row.id,now + sessionAge);
        db.exec('COMMIT');
      } catch (error) { db.exec('ROLLBACK'); throw error; }
      loginAttempts.delete(login);
      res.setHeader('Set-Cookie',cookie(token,sessionAge));
      return json(200,{login,progress:progress(row.id)});
    }
    // A password reset or logout may have invalidated the session while reading the body.
    if (current(req)?.token !== student.token) return json(401,{error:'session'});
    if (value.account !== student.login) return json(409,{error:'session_changed'});
    if (route === '/api/logout') {
      db.prepare('DELETE FROM sessions WHERE token = ?').run(student.token);
      res.setHeader('Set-Cookie',cookie('',0));
      return json(200,{ok:true});
    }
    if (route === '/api/progress') return saveOperation(student.id,value) ?
      json(200,{ok:true}) : json(400,{error:'progress'});
    if (route === '/api/import') {
      const imported = importProgress(student.id,value);
      return imported ? json(200,{imported,progress:progress(student.id)}) : json(400,{error:'import'});
    }
    return json(404,{error:'not_found'});
  }

  return {handle, close:() => db.close(), authenticated:req => Boolean(current(req))};
}

