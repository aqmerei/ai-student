'use strict';

const commonAnswers = {
  'order-output':'Go\nWait\nStop','message-output':'Ready\nQuiz','print-blank':'Print',
  'repair-message':'# print("Ready")','purchase-output':'250250250','new-purchase':'560',
  'convert-count':'str','repair-purchase':'count = input()','fare-output':'200',
  'fare-young':'Other','fare-blank':'<','fare-repair':'if 12 <= age or age < 18:',
  'trace-sum':'1\n2\n3\n4','while-counter':'3\n5','transfer-range-stop':'9',
  'match-initials':'3','append-item':'book','count-short-names':'count',
  'repair-last-index':'print(items[len(items)])','cost-return-output':'74','reuse-cost':'60',
  'extract-cost':'print','repair-cost':'print(price * count)','count-votes':'4','unknown-vote':'1',
  'count-default':'1','repair-keyerror':'print(counts[key])','mixed-quiz-output':'Score: 3',
  'perfect-message':'Keep practising!','add-quiz-point':'2','repair-perfect-check':'if score >= 2:'
};

function normalizedOutput(value) {
  return value.replace(/\r\n?/g,'\n').replace(/\n$/,'');
}

function rangeList(value) {
  return normalizedOutput(value).split(/\s*,\s*|\n/).map(line => line.trim()).join('\n');
}

function pythonTokens(text) {
  return (text.match(/"[^"\n]*"|'[^'\n]*'|[\p{L}\d_]+|[=!<>+*/%-]=|\/\/|\*\*|[^\s]/gu) ?? [])
    .map(token => /^'[^"']*'$/.test(token) ? '"' + token.slice(1,-1) + '"' : token).join('\x1f');
}

function gradeAnswer(task, answer) {
  if (!answer.trim()) return {kind:'empty'};
  let given = normalizedOutput(answer);
  let expected = task.answer;
  if (task.mode === 'repair') {
    const indent = task.id === 'repair-cost' ? '    ' : '';
    if (given.includes('\n') || given.match(/^[ \t]*/)[0] !== indent ||
        !/^\s*[#\p{L}_]/u.test(given) || /```/.test(given)) return {kind:'format'};
    given = pythonTokens(given);
    expected = pythonTokens(expected);
  } else if (task.mode === 'blank') {
    given = given.trim();
    if (given.includes('\n') || (/^-?\d+$/.test(expected) && !/^-?\d+$/.test(given)) ||
        (/^[a-z]+$/.test(expected) && !/^[a-z_][a-z0-9_]*$/i.test(given)) ||
        (/^[<>]=?$/.test(expected) && !/^(?:[<>]=?|==|!=)$/.test(given))) return {kind:'format'};
  } else if (task.id === 'predict-range-output') {
    given = rangeList(given);
    if (!/^-?\d+(\n-?\d+)*$/.test(given)) return {kind:'format'};
  } else if (/^-?\d+(\n-?\d+)*$/.test(expected)) {
    if (!/^-?\d+(\n-?\d+)*$/.test(given) || (!expected.includes('\n') && given.includes('\n'))) return {kind:'format'};
  } else if (/```/.test(given) || (!expected.includes('\n') && given.includes('\n')) ||
      given === '"' + expected + '"' || given === "'" + expected + "'") return {kind:'format'};

  if (given === expected) return {kind:'correct'};
  if ((task.id === 'predict-range-output' && given === '1\n2\n3\n4') ||
      (task.id === 'fix-range-stop' && given === '4')) return {kind:'wrong',reason:'range-boundary'};
  if (task.id === 'repair-range-step') {
    if (/range\(\s*0\s*,/.test(answer)) return {kind:'wrong',reason:'range-zero'};
    if (/range\(\s*2\s*,\s*\d+\s*,/.test(answer)) return {kind:'wrong',reason:'range-fixed'};
  }
  const common = commonAnswers[task.id];
  if (common && given === (task.mode === 'repair' ? pythonTokens(common) : common)) {
    return {kind:'wrong',reason:'common'};
  }
  return {kind:'wrong'};
}

