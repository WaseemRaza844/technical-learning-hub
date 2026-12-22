const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '../docs');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(m => m[1]);
assert(scripts.includes('app.js'), 'Application script is missing');
assert(scripts.includes('data/genai.js'), 'GenAI question bank is missing');
const context = vm.createContext({window: {}});
for (const script of scripts) {
  assert(!script.includes('..') && !path.isAbsolute(script) && !script.includes(':'), 'Expected local script path');
  const file = path.join(root, script);
  assert(fs.existsSync(file), 'Missing website asset: ' + script);
  if (script.startsWith('data/')) vm.runInContext(fs.readFileSync(file, 'utf8'), context, {timeout: 1000});
}
const modules = Object.values(context.window);
assert(modules.length === 6, 'Expected six learning tracks');
const ids = new Set();
let total = 0;
const nonempty = x => typeof x === 'string' && x.trim().length > 0;
for (const m of modules) {
  assert(nonempty(m.title) && Array.isArray(m.topics) && m.topics.length && m.topics.every(nonempty), 'Invalid module metadata');
  assert(nonempty(m.short) && nonempty(m.practice) && fs.existsSync(path.resolve(root,'..',m.practice)), 'Missing track metadata or practice file');
  assert(Array.isArray(m.primer) && m.primer.length === m.topics.length && new Set(m.primer.map(p=>p.topic)).size === m.topics.length, 'Expected one primer per topic');
  for (const p of m.primer) assert(Number.isInteger(p.topic) && p.topic >= 0 && p.topic < m.topics.length && nonempty(p.title) && Array.isArray(p.paragraphs) && p.paragraphs.length && p.paragraphs.every(nonempty), 'Invalid primer');
  for (const p of m.primer) {
    assert(Array.isArray(p.sections) && p.sections.length===p.paragraphs.length && p.sections.every(s=>nonempty(s.heading)&&nonempty(s.text)), 'Missing categorized primer');
    assert(nonempty(p.worked)&&nonempty(p.takeaway), 'Missing example or takeaway');
    assert(nonempty(p.comparison.title)&&Array.isArray(p.comparison.headers)&&p.comparison.headers.every(nonempty)&&p.comparison.headers.length>=2, 'Invalid comparison header');
    assert(Array.isArray(p.comparison.rows)&&p.comparison.rows.length>=2&&p.comparison.rows.every(r=>Array.isArray(r)&&r.length===p.comparison.headers.length&&r.every(nonempty)), 'Invalid comparison rows');
  }
  if(m.short === 'Programming') assert(m.primer.every(p=>nonempty(p.example)), 'Programming examples missing');
  if(m.language === 'SQL') { assert(nonempty(m.schema) && nonempty(m.diagram) && m.primer.every(p=>nonempty(p.sql)), 'SQL schema/primer missing'); assert(m.code.every(q=>Array.isArray(q.expected)), 'SQL expected rows missing'); }
  for (const type of ['oral', 'mcq', 'code']) {
    assert(Array.isArray(m[type]), 'Missing question list: ' + type);
    for (const q of m[type]) {
      assert(nonempty(q.id) && !ids.has(q.id), 'Duplicate or missing question ID: ' + q.id);
      ids.add(q.id);
      total++;
      assert(Number.isInteger(q.topic) && q.topic >= 0 && q.topic < m.topics.length, 'Invalid topic: ' + q.id);
      assert(nonempty(q.question), 'Missing question: ' + q.id);
      if (type === 'oral') assert(nonempty(q.answer) && nonempty(q.rubric) && nonempty(q.detail), 'Missing interview answer or rubric: ' + q.id);
      if (type === 'mcq') {
        assert(Array.isArray(q.options) && q.options.length >= 2 && q.options.every(nonempty) && new Set(q.options).size === q.options.length, 'Invalid choices: ' + q.id);
        assert(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length && nonempty(q.explanation), 'Invalid MCQ answer: ' + q.id);
      }
      if (type === 'code') assert(nonempty(q.title) && nonempty(q.starter) && nonempty(q.solution) && nonempty(q.explanation), 'Missing coding material: ' + q.id);
    }
  }
}
assert(total > 0, 'Empty question bank');
console.log('Validated ' + total + ' questions in ' + modules.length + ' module(s).');
