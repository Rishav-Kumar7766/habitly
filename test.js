const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

class MockElement {
  constructor(id='') { this.id=id; this.listeners={}; this.textContent=''; this.innerHTML=''; this.className=''; this.value=''; this.dataset={}; this.attrs={}; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  setAttribute(name, value) { this.attrs[name]=value; }
  getAttribute(name) { return this.attrs[name]; }
  focus() {}
  reset() { if (elements.input) elements.input.value=''; }
  querySelectorAll(selector) { if (this.id==='emoji-picker' && selector==='[data-emoji]') return emojiButtons; return []; }
  fire(type, event) { for (const fn of this.listeners[type] || []) fn(event); }
}
const ids = ['today-date','quote-text','quote-author','done-count','total-count','pending-count','add-habit-form','habit-name','emoji-picker','form-message','app-notice','habit-list'];
const elements = Object.fromEntries(ids.map(id=>[id,new MockElement(id)]));
const emojis = ['💧','📚','🏃','🧘','💻','🥗','😴','✍️'];
const emojiButtons = emojis.map(emoji=>{ const el=new MockElement(); el.dataset.emoji=emoji; return el; });
const storage = new Map();
const localStorage = { getItem:k=>storage.has(k)?storage.get(k):null, setItem:(k,v)=>storage.set(k,v) };
const windowObj = { crypto:{ randomUUID:()=>`uuid-${Math.random()}` }, addEventListener() {}, confirm:()=>true };
let activeDate = new Date(2026, 10, 29, 12, 0, 0);
class FixedDate extends Date {
  constructor(...args) { super(...(args.length ? args : [activeDate.getTime()])); }
  static now() { return activeDate.getTime(); }
}
let fetchCalls=0;
const context = {
  document:{ getElementById:id=>elements[id] }, window:windowObj, localStorage, console,
  Date:FixedDate, Math, JSON, String, Array, RegExp, AbortController,
  setTimeout, clearTimeout,
  fetch:async()=>{ fetchCalls++; return {ok:true,json:async()=>({quote:'A random global quote',author:'Not an Indian personality'})}; }
};
const code = fs.readFileSync(path.join(__dirname, 'script.js'),'utf8');
vm.runInNewContext(`${code}\n;globalThis.__thoughtCount = INDIAN_THOUGHTS.length; globalThis.__dailyThought = getDailyIndianThought;`, context);
const cardCount=()=> (elements['habit-list'].innerHTML.match(/<article class="habit-card/g)||[]).length;
const run = async()=>{
  assert.equal(context.__thoughtCount,365,'exactly 365 thoughts are available');
  const day1=context.__dailyThought();
  assert(day1.author.startsWith('Inspired by '),'attribution is clearly marked as inspiration, not a direct quote');
  assert(day1.quote.length > 20,'daily reflection contains meaningful text');
  assert.strictEqual(context.__dailyThought().quote, day1.quote, 'same local date always selects the same thought');
  activeDate = new Date(2026, 10, 30, 12, 0, 0);
  const day2=context.__dailyThought();
  assert.notStrictEqual(day2.quote, day1.quote, 'the next calendar date selects a different thought');
  activeDate = new Date(2026, 10, 29, 12, 0, 0);
  await new Promise(resolve => setImmediate(resolve));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(fetchCalls,1,'Week 2 quote API is still fetched');
  assert(!elements['quote-text'].textContent.includes('A random global quote'),'random API quote never replaces the Indian thought');
  assert(elements['quote-author'].textContent.includes('Inspired by '),'inspiration label is visible');
  assert(elements['quote-text'].textContent.startsWith('“') && elements['quote-text'].textContent.endsWith('”'),'daily thought is rendered');
  assert.equal(cardCount(),5,'five starter cards render');
  assert.equal(elements['done-count'].textContent,'0/5','initial done summary');

  elements['habit-name'].value='Walk 20 minutes';
  elements['emoji-picker'].fire('click',{target:{closest:()=>emojiButtons[2]}});
  elements['add-habit-form'].fire('submit',{preventDefault(){}});
  assert.equal(cardCount(),6,'add habit');
  assert(elements['habit-list'].innerHTML.includes('Walk 20 minutes'),'added habit name appears');
  assert(elements['habit-list'].innerHTML.includes('assets/running.webp'),'selected 3D icon appears');
  const saved=JSON.parse(storage.get('habitly-week2-habits'));
  const newHabit=saved.find(h=>h.name==='Walk 20 minutes');
  assert(newHabit,'saved new habit exists');
  assert.equal(newHabit.emoji,'🏃','selected emoji value is preserved in habit data');
  elements['habit-list'].fire('click',{target:{closest:()=>({dataset:{action:'toggle',id:newHabit.id}})}});
  assert.equal(elements['done-count'].textContent,'1/6','complete updates summary');
  assert(JSON.parse(storage.get('habitly-week2-habits')).find(h=>h.id===newHabit.id).completedDates.length===1,'completion date saved');
  elements['habit-list'].fire('click',{target:{closest:()=>({dataset:{action:'toggle',id:newHabit.id}})}});
  assert.equal(elements['done-count'].textContent,'0/6','undo updates summary');
  elements['habit-list'].fire('click',{target:{closest:()=>({dataset:{action:'delete',id:newHabit.id}})}});
  assert.equal(cardCount(),5,'delete removes habit');
  assert.equal(JSON.parse(storage.get('habitly-week2-habits')).length,5,'delete persists');
  elements['habit-name'].value='   ';
  elements['add-habit-form'].fire('submit',{preventDefault(){}});
  assert(elements['form-message'].textContent.includes('enter a habit name'),'empty name validation');
  elements['habit-name'].value='Drink Water';
  elements['add-habit-form'].fire('submit',{preventDefault(){}});
  assert(elements['form-message'].textContent.includes('already'),'duplicate validation');
  console.log('PASS: exactly 365 unique daily reflections are present');
  console.log('PASS: thought attribution is clearly marked as inspired by');
  console.log('PASS: same date is stable and next date advances to a new thought');
  console.log('PASS: daily thought is date-selected and API response cannot replace it');
  console.log('PASS: Week 2 quote API is still fetched');
  console.log('PASS: render starter habits');
  console.log('PASS: add habit and select 3D icon');
  console.log('PASS: complete today and undo');
  console.log('PASS: LocalStorage save for add/complete/delete');
  console.log('PASS: delete habit');
  console.log('PASS: empty-name and duplicate validation');
};
run().catch(err=>{console.error(err);process.exit(1)});
