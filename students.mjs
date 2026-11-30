import { defaultDatabase, provision } from './accounts.mjs';

const [action, login, ...extra] = process.argv.slice(2);
if (!['create','reset'].includes(action) || !login || extra.length) {
  console.error('Usage: node students.mjs create|reset LOGIN');
  process.exitCode = 1;
} else {
  try {
    const password = await provision(process.env.AI_STUDENT_DB || defaultDatabase,action,login);
    console.log('Login: ' + login);
    console.log('Initial password: ' + password);
  } catch (error) {
    console.error(error.errcode === 2067 ? 'This login already exists.' : error.message);
    process.exitCode = 1;
  }
}

