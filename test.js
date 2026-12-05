const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

class MockElement {
  constructor(id = '') {
    this.id = id;
    this.listeners = {};
    this.textContent = '';
    this.innerHTML = '';
    this.className = '';
    this.value = '';
    this.dataset = {};
    this.attrs = {};
    const classes = new Set();
    this.classList = {
      toggle: (name, force) => force ? classes.add(name) : classes.delete(name),
      contains: (name) => classes.has(name)
    };
  }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  setAttribute(name, value) { this.attrs[name] = value; }
  getAttribute(name) { return this.attrs[name]; }
  focus() {}
  reset() { if (elements.input) elements.input.value = ''; }
  querySelectorAll(selector) {
    if (this.id === 'emoji-picker' && selector === '[data-emoji]') return emojiButtons;
    if (this.id === 'habit-filters' && selector === '[data-filter]') return filterButtons;
    return [];
  }
  fire(type, event) { for (const fn of this.listeners[type] || []) fn(event); }
}

const ids = [
  'today-date', 'quote-text', 'quote-author', 'done-count', 'total-count',
  'pending-count', 'best-streak-count', 'weekly-rate', 'weekly-chart',
  'habit-filters', 'add-habit-form', 'habit-name', 'emoji-picker',
  'form-message', 'app-notice', 'habit-list'
];
const elements = Object.fromEntries(ids.map((id) => [id, new MockElement(id)]));
const emojis = ['💧', '📚', '🏃', '🧘', '💻', '🥗', '😴', '✍️'];
const emojiButtons = emojis.map((emoji) => {
  const button = new MockElement();
  button.dataset.emoji = emoji;
  return button;
});
const filterButtons = ['all', 'done', 'pending'].map((filter) => {
  const button = new MockElement();
  button.dataset.filter = filter;
  return button;
});
const storage = new Map();
const localStorage = {
  getItem: (key) => storage.has(key) ? storage.get(key) : null,
  setItem: (key, value) => storage.set(key, value)
};
const windowObj = {
  crypto: { randomUUID: () => `uuid-${Math.random()}` },
  addEventListener() {},
  confirm: () => true
};
let activeDate = new Date(2026, 10, 29, 12, 0, 0);
class FixedDate extends Date {
  constructor(...args) { super(...(args.length ? args : [activeDate.getTime()])); }
  static now() { return activeDate.getTime(); }
}
let fetchCalls = 0;
const context = {
  document: { getElementById: (id) => elements[id] },
  window: windowObj,
  localStorage,
  console,
  Date: FixedDate,
  Math,
  JSON,
  String,
  Array,
  RegExp,
  AbortController,
  setTimeout,
  clearTimeout,
  fetch: async () => {
    fetchCalls += 1;
    return {
      ok: true,
      json: async () => ({ quote: 'A random global quote', author: 'Not an Indian personality' })
    };
  }
};
const code = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8');
vm.runInNewContext(`${code}\n;globalThis.__test = {
  thoughts: INDIAN_THOUGHTS,
  dailyThought: getDailyIndianThought,
  getDateString,
  calculateStreak,
  calculateWeeklyCompletionRate,
  calculateBestCurrentStreak,
  getBestStreak,
  setFilter: setHabitFilter,
  getFilter: () => activeFilter,
  getHabits: () => habits
};`, context);

const cardCount = () => (elements['habit-list'].innerHTML.match(/<article class="habit-card/g) || []).length;
const chartDays = () => (elements['weekly-chart'].innerHTML.match(/class="chart-day/g) || []).length;
const run = async () => {
  // Week 2 daily-thought and API regression checks.
  assert.equal(context.__test.thoughts.length, 365, '365 daily thoughts are available');
  const day1 = context.__test.dailyThought();
  assert(day1.author.startsWith('Inspired by '), 'thought attribution is marked as inspiration');
  assert(day1.quote.length > 20, 'daily thought contains meaningful text');
  assert.strictEqual(context.__test.dailyThought().quote, day1.quote, 'same date always selects the same thought');
  activeDate = new Date(2026, 10, 30, 12, 0, 0);
  assert.notStrictEqual(context.__test.dailyThought().quote, day1.quote, 'next date selects another thought');
  activeDate = new Date(2026, 10, 29, 12, 0, 0);
  await new Promise((resolve) => setImmediate(resolve));
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(fetchCalls, 1, 'Week 2 quote API is still fetched');
  assert(!elements['quote-text'].textContent.includes('A random global quote'), 'random API response cannot replace Indian thought');
  assert(elements['quote-author'].textContent.includes('Inspired by '), 'inspiration label remains visible');
  assert(elements['quote-text'].textContent.startsWith('“') && elements['quote-text'].textContent.endsWith('”'), 'thought is rendered');

  // Exact date arithmetic and streak edge cases from the Week 3 brief.
  assert.equal(context.__test.getDateString(0), '2026-11-29', 'today is YYYY-MM-DD in local time');
  assert.equal(context.__test.getDateString(1), '2026-11-28', 'yesterday date helper works');
  assert.equal(context.__test.getDateString(6), '2026-11-23', 'six-days-ago helper works');
  assert.equal(context.__test.calculateStreak(['2026-11-27', '2026-11-28', '2026-11-29']), 3, 'streak counts today and consecutive earlier days');
  assert.equal(context.__test.calculateStreak(['2026-11-26', '2026-11-27', '2026-11-28']), 3, 'if today is pending, streak counts back from yesterday');
  assert.equal(context.__test.calculateStreak(['2026-11-25', '2026-11-27']), 0, 'a missed day resets the current streak');
  assert.equal(context.__test.calculateStreak([]), 0, 'empty completion history has zero streak');
  assert.equal(context.__test.calculateBestCurrentStreak([
    { completedDates: ['2026-11-26', '2026-11-27', '2026-11-28', '2026-11-29'] },
    { completedDates: ['2026-11-28', '2026-11-29'] },
    { completedDates: [] }
  ]), 4, 'Best Streak is the highest current streak, not a historical record');
  assert.equal(context.__test.calculateWeeklyCompletionRate([]), 0, 'weekly rate is zero with no habits');
  assert.equal(context.__test.calculateWeeklyCompletionRate([
    { completedDates: ['2026-11-29', '2026-11-28'] },
    { completedDates: ['2026-11-29'] }
  ]), 21, 'weekly completion rate divides completed habit-days by total habit-days');

  // First render, summary values and chart today highlight.
  assert.equal(cardCount(), 5, 'five starter habit cards render');
  assert.equal(elements['done-count'].textContent, '0/5', 'Week 2 live done-today summary remains');
  assert.equal(elements['total-count'].textContent, '5', 'total habits summary renders');
  assert.equal(elements['pending-count'].textContent, '5', 'pending summary renders');
  assert.equal(elements['best-streak-count'].textContent, '0 days', 'best current streak starts at zero');
  assert.equal(elements['weekly-rate'].textContent, '0%', 'this-week completion starts at zero');
  assert.equal(chartDays(), 7, 'weekly chart has exactly seven bars');
  assert(elements['weekly-chart'].innerHTML.includes('is-today'), 'today bar is highlighted');
  assert(elements['weekly-chart'].innerHTML.includes('chart-today-marker'), 'today marker is visible');
  assert(elements['weekly-chart'].innerHTML.includes('0%'), 'chart labels bars with completion percentages');

  // Add a habit, then prove the selected filter stays applied.
  elements['habit-name'].value = 'Walk 20 minutes';
  elements['emoji-picker'].fire('click', { target: { closest: () => emojiButtons[2] } });
  elements['add-habit-form'].fire('submit', { preventDefault() {} });
  assert.equal(cardCount(), 6, 'add habit works');
  assert(elements['habit-list'].innerHTML.includes('Walk 20 minutes'), 'new habit is visible with All filter');
  assert(elements['habit-list'].innerHTML.includes('assets/running.webp'), 'selected 3D icon appears');
  let saved = JSON.parse(storage.get('habitly-week2-habits'));
  const newHabit = saved.find((habit) => habit.name === 'Walk 20 minutes');
  assert(newHabit, 'added habit is saved');
  assert.equal(newHabit.emoji, '🏃', 'selected emoji stays in saved data');

  context.__test.setFilter('done');
  assert.equal(context.__test.getFilter(), 'done', 'Done today filter becomes active');
  assert.equal(cardCount(), 0, 'Done today shows no cards before any completion');
  elements['habit-list'].fire('click', {
    target: { closest: () => ({ dataset: { action: 'toggle', id: newHabit.id } }) }
  });
  assert.equal(context.__test.getFilter(), 'done', 'selected filter remains after completing a habit');
  assert.equal(cardCount(), 1, 'completed habit appears under Done today filter');
  assert.equal(elements['done-count'].textContent, '1/6', 'done summary updates live');
  assert.equal(elements['best-streak-count'].textContent, '1 day', 'best current streak updates live');
  assert(elements['weekly-chart'].innerHTML.includes('17%'), 'bar chart updates to percentage for six habits');
  saved = JSON.parse(storage.get('habitly-week2-habits'));
  assert(saved.find((habit) => habit.id === newHabit.id).completedDates.includes('2026-11-29'), 'completion date persists');

  // Add and delete while Pending is active, preserving the selected filter.
  context.__test.setFilter('pending');
  assert.equal(cardCount(), 5, 'Pending filter shows remaining habits');
  elements['habit-name'].value = 'Morning Stretch';
  elements['add-habit-form'].fire('submit', { preventDefault() {} });
  assert.equal(context.__test.getFilter(), 'pending', 'filter stays selected after adding a habit');
  assert.equal(cardCount(), 6, 'new pending habit appears while Pending is selected');
  const pendingHabit = JSON.parse(storage.get('habitly-week2-habits')).find((habit) => habit.name === 'Morning Stretch');
  elements['habit-list'].fire('click', {
    target: { closest: () => ({ dataset: { action: 'delete', id: pendingHabit.id } }) }
  });
  assert.equal(context.__test.getFilter(), 'pending', 'filter stays selected after deleting a habit');
  assert.equal(cardCount(), 5, 'deleted habit disappears from Pending view');

  // Undo also respects the currently selected filter.
  context.__test.setFilter('done');
  elements['habit-list'].fire('click', {
    target: { closest: () => ({ dataset: { action: 'toggle', id: newHabit.id } }) }
  });
  assert.equal(context.__test.getFilter(), 'done', 'filter stays selected after undo');
  assert.equal(cardCount(), 0, 'undone habit leaves Done today view');
  assert.equal(elements['done-count'].textContent, '0/6', 'undo updates done-today summary');

  // All filter restores every habit; delete one and confirm persistence.
  context.__test.setFilter('all');
  assert.equal(cardCount(), 6, 'All filter restores all current habits');
  elements['habit-list'].fire('click', {
    target: { closest: () => ({ dataset: { action: 'delete', id: newHabit.id } }) }
  });
  assert.equal(cardCount(), 5, 'delete removes habit');
  assert.equal(JSON.parse(storage.get('habitly-week2-habits')).length, 5, 'delete persists to Week 2 storage key');

  // Validation regression checks.
  elements['habit-name'].value = '   ';
  elements['add-habit-form'].fire('submit', { preventDefault() {} });
  assert(elements['form-message'].textContent.includes('enter a habit name'), 'empty-name validation');
  elements['habit-name'].value = 'Drink Water';
  elements['add-habit-form'].fire('submit', { preventDefault() {} });
  assert(elements['form-message'].textContent.includes('already'), 'duplicate validation');

  // Delete all remaining habits to cover the no-habits edge case.
  for (const habit of [...context.__test.getHabits()]) {
    elements['habit-list'].fire('click', {
      target: { closest: () => ({ dataset: { action: 'delete', id: habit.id } }) }
    });
  }
  assert.equal(elements['total-count'].textContent, '0', 'zero habits are shown in live totals');
  assert.equal(elements['done-count'].textContent, '0/0', 'done summary never divides by zero');
  assert.equal(elements['pending-count'].textContent, '0', 'pending is zero with no habits');
  assert.equal(elements['best-streak-count'].textContent, '0 days', 'best streak is zero with no habits');
  assert.equal(elements['weekly-rate'].textContent, '0%', 'weekly rate is zero with no habits');
  assert.equal(chartDays(), 7, 'empty-state chart still safely renders seven zero bars');
  assert.equal((elements['weekly-chart'].innerHTML.match(/>0%<\/span>/g) || []).length, 7, 'all seven chart values show zero percent');

  console.log('PASS: Week 2 daily thoughts, API fallback and LocalStorage behavior');
  console.log('PASS: getDateString returns local YYYY-MM-DD keys');
  console.log('PASS: calculateStreak handles today, yesterday, missed days and empty dates');
  console.log('PASS: Best Streak is the highest current streak across habits');
  console.log('PASS: This Week completion rate uses the last seven days');
  console.log('PASS: weekly chart shows seven percentage bars and highlights today');
  console.log('PASS: All, Done today and Pending filters remain selected after add/complete/undo/delete');
  console.log('PASS: no-habits edge case displays zero without dividing by zero');
  console.log('PASS: Week 2 add, complete, delete, validation and persistence regressions');
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
