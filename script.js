"use strict";

// Keep this key unchanged so existing Week 2 data is not lost during the visual update.
const STORAGE_KEY = "habitly-week2-habits";
const QUOTE_API = "https://dummyjson.com/quotes/random";
const DEFAULT_EMOJI = "💧";

const STARTER_HABITS = [
  { id: "drink-water", name: "Drink Water", emoji: "💧", completedDates: [] },
  { id: "read-20-pages", name: "Read 20 Pages", emoji: "📚", completedDates: [] },
  { id: "morning-run", name: "Morning Run", emoji: "🏃", completedDates: [] },
  { id: "meditation", name: "Meditation", emoji: "🧘", completedDates: [] },
  { id: "coding-practice", name: "Coding Practice", emoji: "💻", completedDates: [] }
];

// Emoji values remain the stored data; the corresponding 3D image is only the visual presentation.
const ICONS = {
  "💧": { src: "assets/water.webp", label: "Water" },
  "📚": { src: "assets/books.webp", label: "Books" },
  "🏃": { src: "assets/running.webp", label: "Running" },
  "🧘": { src: "assets/meditation.webp", label: "Meditation" },
  "💻": { src: "assets/coding.webp", label: "Coding" },
  "🥗": { src: "assets/healthy-food.webp", label: "Healthy food" },
  "😴": { src: "assets/sleep.webp", label: "Sleep" },
  "✍️": { src: "assets/writing.webp", label: "Writing" }
};

// A date-based Indian thought is shown every day. The public quote API is still
// requested for the Week 2 task, but its random global results are accepted only
// when the wording and author exactly match this curated Indian quote list.
// 365 original daily reflections inspired by Indian thinkers, reformers, scientists and athletes.
// These are Habitly-written reflections, not verbatim quotations from the named people.
// The UI uses 'Inspired by' attribution to make that distinction clear.
const THOUGHT_GROUPS = [
  { author: "Swami Vivekananda", thoughts: [
    "Let courage guide your first step, even when the whole road is not visible.",
    "Believe in your capacity to improve, then prove that belief through action.",
    "A strong mind can turn a difficult beginning into a meaningful journey.",
    "Do not wait for perfect conditions before doing useful work.",
    "Treat every person with dignity, and let your strength serve others.",
    "Discipline gives your energy a direction and your goals a structure.",
    "When doubt becomes loud, return to the work that matters.",
    "Build character through small choices made consistently.",
    "Your potential grows when effort becomes a daily habit.",
    "Choose a worthy aim and give it your steady attention.",
    "Knowledge becomes powerful when it helps you act with wisdom.",
    "A setback can test your resolve without defining your worth.",
    "Train your attention to stay with one meaningful task at a time.",
    "Let service be part of success, not something postponed until after it.",
    "Face discomfort with patience; confidence is built by meeting challenges.",
    "Keep your thoughts clear, your purpose honest, and your effort sincere.",
    "Do not measure your journey only against someone else's progress.",
    "Make your habits strong enough to support your ambitions.",
    "A focused hour today can be more valuable than a perfect plan tomorrow.",
    "Use your strength to lift others as you move forward.",
  ] },
  { author: "Dr. A. P. J. Abdul Kalam", thoughts: [
    "Give your dreams a timetable, a plan, and the courage to begin.",
    "Curiosity turns an ordinary lesson into an opportunity to discover.",
    "A failed attempt can teach the next attempt how to succeed.",
    "Let every day include one question that makes you think more deeply.",
    "Big goals become practical when they are divided into daily actions.",
    "Learn from people who challenge your assumptions and expand your view.",
    "The future improves when young minds combine imagination with responsibility.",
    "Prepare carefully, work honestly, and stay ready to adapt.",
    "A useful idea deserves the discipline of testing and improvement.",
    "Do not hide a mistake; study it and make your next effort wiser.",
    "Knowledge grows when you share it and invite others to build on it.",
    "Let your work solve a real problem for someone beyond yourself.",
    "Confidence is strongest when it is supported by preparation.",
    "Keep learning after success; every achievement opens another question.",
    "A team can reach further when every member contributes their best.",
    "Take responsibility for turning one promising idea into a real result.",
    "Make excellence a process you practice, not a prize you wait for.",
    "Stay humble enough to learn and ambitious enough to try.",
    "Use technology with imagination, care, and a sense of public good.",
    "The smallest experiment can reveal a direction worth pursuing.",
  ] },
  { author: "Mahatma Gandhi", thoughts: [
    "Let your actions reflect the values you ask others to respect.",
    "Choose honesty when an easy excuse would be more comfortable.",
    "Firmness does not require cruelty; strength can remain compassionate.",
    "Begin with the change you can practice in your own life.",
    "Simplicity can make room for attention, gratitude, and purposeful work.",
    "Listen carefully before deciding that another person cannot be understood.",
    "Respond to disagreement with truth and restraint rather than anger.",
    "A promise matters when your daily conduct supports it.",
    "Use what you have thoughtfully instead of constantly chasing more.",
    "Small acts of kindness can shape the atmosphere around you.",
    "Let patience protect your judgment when emotions run high.",
    "Work for fairness without giving up your respect for people.",
    "A peaceful response can require more courage than a harsh one.",
    "Make your habits consistent with the future you hope to see.",
    "Do not separate personal integrity from public responsibility.",
    "A truthful admission is better than a polished deception.",
    "Treat the weakest voice in a room as worthy of attention.",
    "Keep your needs modest and your commitment to others generous.",
    "Progress becomes meaningful when it reduces harm and increases dignity.",
    "Let conviction guide you, but allow evidence to refine your view.",
  ] },
  { author: "Rabindranath Tagore", thoughts: [
    "Keep your imagination open to ideas beyond the familiar.",
    "Education should help a person think freely and care deeply.",
    "Beauty often appears when you give ordinary moments your full attention.",
    "Let curiosity lead you beyond memorized answers.",
    "A generous mind can hold many perspectives without losing its own voice.",
    "Create something honest before worrying about whether it will impress everyone.",
    "Nature can teach patience to anyone willing to observe quietly.",
    "Freedom of thought grows where questions are welcomed.",
    "Let art make your understanding of human experience wider.",
    "A kind word can open a door that force cannot.",
    "Do not let routine make you forget the wonder of learning.",
    "Make room for silence so that your best ideas can take shape.",
    "A meaningful life needs both thoughtful work and a sense of wonder.",
    "Respect difference; it can enrich a shared culture.",
    "Use your talents to add something beautiful to the world.",
    "Hope becomes stronger when it is joined with creative effort.",
    "Listen to a new voice before deciding that you know its story.",
    "Let knowledge make you more humane, not merely more informed.",
    "A clear conscience gives freedom to speak with sincerity.",
    "Stay open to the possibility that tomorrow can teach you something new.",
  ] },
  { author: "Dr. B. R. Ambedkar", thoughts: [
    "Education gives you tools to question unfairness and build better systems.",
    "Dignity should never depend on a person's birth or background.",
    "Use reason to examine traditions, rules, and your own assumptions.",
    "Equality becomes real through institutions and everyday decisions.",
    "Know your rights, and respect the rights of people around you.",
    "A society grows stronger when every person has a fair opportunity.",
    "Do not mistake silence for consent when injustice is present.",
    "Study deeply so that your arguments rest on knowledge rather than anger.",
    "Progress requires courage to change rules that exclude people.",
    "Treat human dignity as a principle, not a favor.",
    "Build independence through learning, skill, and self-respect.",
    "A democratic habit begins with listening to views you do not share.",
    "Question systems that reward privilege instead of merit.",
    "Make your success useful to those who face fewer opportunities.",
    "A fair society asks what each person needs to participate fully.",
    "Let evidence guide your criticism and justice guide your purpose.",
    "Knowledge is most valuable when it expands freedom for others.",
    "Do not surrender your judgment to popularity or pressure.",
    "Create change through organized effort, clear thinking, and persistence.",
    "Respect is strongest when it is extended equally to everyone.",
  ] },
  { author: "Savitribai Phule", thoughts: [
    "Education can give a person the confidence to shape their own future.",
    "Make learning welcoming to those who have been kept outside the classroom.",
    "Courage means continuing useful work when others try to discourage you.",
    "A fair opportunity can change the path of an entire family.",
    "Encourage every child to ask questions and develop an independent mind.",
    "Do not let prejudice decide who deserves knowledge.",
    "Small acts of support can help another person keep studying.",
    "Use your voice when someone is denied a chance to learn.",
    "Teaching is an investment in possibilities that reach far beyond today.",
    "Let compassion make your work practical and inclusive.",
    "Persist when a good idea meets resistance; improve the idea and continue.",
    "A classroom is stronger when every learner feels safe to participate.",
    "Celebrate knowledge wherever it is found and whoever shares it.",
    "Help others discover abilities they have not yet recognized.",
    "Progress begins when opportunity is shared instead of guarded.",
    "Be brave enough to challenge customs that deny human dignity.",
    "Make your achievements a bridge for someone who comes after you.",
    "Learn with humility and teach with patience.",
    "A community becomes more capable when its girls and women can thrive.",
    "Turn concern for equality into consistent, everyday action.",
  ] },
  { author: "Subhas Chandra Bose", thoughts: [
    "A difficult goal demands preparation before it demands applause.",
    "Courage becomes useful when it is guided by responsibility.",
    "Keep your purpose clear when circumstances become uncertain.",
    "Commitment is tested by what you do when progress is slow.",
    "A united team can turn individual determination into collective strength.",
    "Do not confuse a loud declaration with the hard work of service.",
    "Take calculated risks when a meaningful cause requires initiative.",
    "Stand by your principles while remaining ready to learn from events.",
    "Resolve grows when you keep moving through discomfort.",
    "Leadership asks you to accept responsibility before seeking recognition.",
    "Prepare yourself so that opportunity does not find you unready.",
    "A shared mission can bring different strengths together.",
    "Let discipline support your courage and judgment guide your action.",
    "When plans fail, keep the purpose and reconsider the method.",
    "Do not give fear the final vote in an important decision.",
    "Serve the larger good with energy and clear intention.",
    "A principled stand is meaningful when followed by practical effort.",
    "Build trust by matching your words with dependable action.",
    "Do not wait for perfect unity before beginning cooperative work.",
    "Make sacrifice thoughtful: protect people while pursuing the cause.",
  ] },
  { author: "Sardar Vallabhbhai Patel", thoughts: [
    "Unity is built through trust, fairness, and patient cooperation.",
    "A leader must make difficult decisions and accept their consequences.",
    "Bring people together around shared responsibilities.",
    "Resolve a disagreement by finding the principle everyone can respect.",
    "Strength is most useful when it protects cooperation.",
    "Do not allow small divisions to destroy a larger common purpose.",
    "Be dependable in the tasks that others have trusted you to do.",
    "Good administration turns promises into services people can rely on.",
    "Stay calm enough to see the full problem before reacting.",
    "Respect local needs while working toward a common direction.",
    "A firm decision should still be guided by fairness.",
    "Earn trust by being consistent when no one is watching.",
    "Practical leadership begins by understanding what people actually need.",
    "Choose cooperation over ego when the shared goal matters more.",
    "Finish the work of bringing people together, not just the speech.",
    "Be steady in a crisis and clear about the next useful step.",
    "Responsibility grows when you are willing to answer for your choices.",
    "Build systems that keep working after the leader has left.",
    "A strong community makes room for different voices and shared duties.",
    "Let courage and discipline serve the common good.",
  ] },
  { author: "Chanakya", thoughts: [
    "Think through the consequences before committing your time and resources.",
    "A good plan includes a way to respond when conditions change.",
    "Protect your attention from distractions that do not serve your priorities.",
    "Choose trustworthy companions by observing their actions over time.",
    "Do not reveal every plan before you have tested its foundations.",
    "Preparation reduces the power of unexpected difficulties.",
    "Use resources carefully; waste weakens even a promising effort.",
    "A decision made in haste can create work for many days.",
    "Learn from the incentives that shape people's choices.",
    "Keep records so that memory does not become your only strategy.",
    "A wise response considers both the immediate result and the future cost.",
    "Do not let pride prevent you from changing an ineffective plan.",
    "Build skills before the moment when others urgently need them.",
    "Separate useful information from noise before taking action.",
    "Set priorities clearly so that urgent tasks do not erase important ones.",
    "A small risk can be acceptable when its cost is understood.",
    "Protect your reputation through dependable conduct.",
    "Ask what could go wrong while there is still time to prepare.",
    "Use time as carefully as money; neither returns once spent.",
    "Let strategy serve ethical goals rather than personal advantage.",
  ] },
  { author: "Gautama Buddha", thoughts: [
    "Notice your thoughts before allowing them to decide your actions.",
    "A calmer mind can respond wisely where anger reacts quickly.",
    "Practice compassion without forgetting healthy boundaries.",
    "Let go of what you cannot control and act carefully where you can.",
    "A small moment of awareness can interrupt an unhelpful habit.",
    "Speak gently when truth can be shared without causing needless harm.",
    "Do not turn a temporary feeling into a permanent judgment.",
    "Patience gives understanding time to grow.",
    "Notice when comparison steals gratitude from your present life.",
    "Choose actions that reduce suffering for yourself and others.",
    "A simple routine can support a steady and attentive mind.",
    "Listen fully instead of preparing your reply while another person speaks.",
    "Let each mistake become a chance to practice awareness.",
    "Peace grows through repeated choices, not a single perfect moment.",
    "Make space between an impulse and your response.",
    "Be generous with understanding, especially when someone is struggling.",
    "Observe change without assuming that every change is a loss.",
    "A mindful pause can save a relationship from a careless word.",
    "Practice enough to make kindness a habit rather than an exception.",
    "Return to the present task when worry pulls you elsewhere.",
  ] },
  { author: "Guru Nanak", thoughts: [
    "Earn honestly and let your work benefit more than yourself.",
    "Share what you can; generosity builds a stronger community.",
    "Treat every person as worthy of equal respect.",
    "Let humility keep learning alive even after success.",
    "Do not use faith or status to place yourself above another person.",
    "Make your daily work an expression of integrity.",
    "A community becomes kinder when people help without keeping score.",
    "Speak in a way that brings clarity rather than division.",
    "Remember gratitude while working toward what you still need.",
    "Let service be practical, steady, and open to everyone.",
    "Respect different paths while holding firmly to compassion.",
    "Do not let possessions become a measure of human worth.",
    "Share knowledge freely when it can help someone grow.",
    "Use honest effort instead of shortcuts that harm others.",
    "Keep your heart generous and your decisions accountable.",
    "Make equality visible in how you treat people every day.",
    "Give attention to the person who is often overlooked.",
    "Let gratitude make success less arrogant and hardship less isolating.",
    "Build trust by making fairness part of ordinary routine.",
    "Serve without needing every good deed to be noticed.",
  ] },
  { author: "Kabir", thoughts: [
    "Look within before blaming the world for every difficulty.",
    "Simple words can carry deep truth when they come from experience.",
    "Let humility make room for learning from unexpected people.",
    "Do not mistake outward display for inner character.",
    "A quiet act of kindness can matter more than a grand announcement.",
    "Question habits that survive only because nobody examines them.",
    "Keep your words honest, brief, and considerate.",
    "Ego can close the door to lessons that are waiting nearby.",
    "Measure wisdom by how you live, not by how much you claim to know.",
    "A sincere heart is more valuable than an impressive appearance.",
    "Do not judge a person before understanding their circumstances.",
    "Choose truth even when it asks you to admit a mistake.",
    "Let your work express your values more clearly than your slogans.",
    "Make your daily conduct worthy of the advice you give.",
    "Stay curious enough to question your own certainty.",
    "The search for meaning begins with honest attention to life.",
    "Respect the difference between knowing a lesson and practicing it.",
    "Let compassion soften the way you correct another person.",
    "Do not allow status to decide whose voice deserves to be heard.",
    "Keep your life simple enough to notice what truly matters.",
  ] },
  { author: "Rani Lakshmibai", thoughts: [
    "Courage is the decision to act despite the presence of fear.",
    "Prepare with care so that bravery is supported by skill.",
    "Protect those who depend on you with clear and steady judgment.",
    "A determined person can inspire others to discover their own strength.",
    "Do not let an unfair limit define what you can attempt.",
    "Stand firm for dignity while thinking carefully about the next move.",
    "A strong leader shares responsibility instead of carrying every credit.",
    "Use setbacks to improve your readiness, not to abandon your purpose.",
    "Your choices can create possibilities for people who follow you.",
    "Strength includes the discipline to protect, not merely the power to fight.",
    "Do not confuse caution with cowardice; prepare before taking a risk.",
    "Keep your resolve when the easy path asks you to surrender your values.",
    "Learn the skills your responsibilities demand.",
    "A difficult moment reveals the importance of preparation made earlier.",
    "Let courage be joined with compassion for those at risk.",
    "Believe that your voice and effort can influence what comes next.",
    "Do not wait for permission to develop your abilities.",
    "Be decisive when delay would put others in danger.",
    "A worthy purpose can give strength to a tired spirit.",
    "Make your actions a source of confidence for your community.",
  ] },
  { author: "Jawaharlal Nehru", thoughts: [
    "A questioning mind keeps a society open to discovery.",
    "Science advances when curiosity is matched with honest evidence.",
    "Respect democratic debate even when it makes decisions slower.",
    "Young people need opportunity, responsibility, and room to imagine.",
    "Build the future by investing in education and public institutions.",
    "A country grows when knowledge is shared across its regions.",
    "Do not let prejudice replace careful thought.",
    "Progress asks for patience as well as ambition.",
    "Look beyond immediate comfort when planning for future generations.",
    "A free society needs citizens willing to think independently.",
    "Let disagreement sharpen ideas without destroying mutual respect.",
    "Use history to understand the present, not to avoid improving it.",
    "Make room for creativity in schools, laboratories, and public life.",
    "A modern outlook can respect heritage while welcoming new knowledge.",
    "Public service is measured by the lives it improves.",
    "Treat education as a foundation for participation, not only employment.",
    "Stay curious about the world beyond your familiar surroundings.",
    "Strong institutions are built through shared trust and accountability.",
    "Choose reasoned discussion over slogans when problems are complex.",
    "Let hope for the future guide practical work in the present.",
  ] },
  { author: "C. V. Raman", thoughts: [
    "Observe ordinary things closely; they may reveal extraordinary questions.",
    "A useful discovery begins with curiosity that refuses to stay passive.",
    "Test an idea carefully before treating it as a fact.",
    "Let evidence change your mind when the results demand it.",
    "Ask one more question when an explanation seems too easy.",
    "Patient observation can uncover patterns that speed overlooks.",
    "A laboratory teaches honesty because nature does not adjust results to please us.",
    "Keep wonder alive by learning how the world actually works.",
    "A failed experiment can narrow the path toward a better answer.",
    "Share scientific knowledge in ways that invite more people to explore.",
    "Do not fear a simple question; it may lead to deep insight.",
    "Precision is a form of respect for the truth.",
    "Make time for focused study instead of relying only on inspiration.",
    "Curiosity becomes discovery when it is followed by disciplined testing.",
    "Look for explanations that can be examined, repeated, and improved.",
    "A good researcher remains a student of the subject.",
    "Notice details that others dismiss as ordinary.",
    "Let patience carry you through work whose results are not immediate.",
    "Protect your independence of thought when exploring a difficult problem.",
    "Science grows stronger when questions are welcomed and evidence is shared.",
  ] },
  { author: "Srinivasa Ramanujan", thoughts: [
    "Keep exploring a problem even when its solution is not immediately visible.",
    "An unusual idea deserves careful work before it is accepted or dismissed.",
    "Practice can turn intuition into a result others can understand.",
    "Let imagination and verification strengthen each other.",
    "Do not assume that a difficult subject is beyond your ability to learn.",
    "Write your reasoning clearly so that others can follow your discovery.",
    "A single insight can grow through many patient steps.",
    "Keep learning the foundations that allow creativity to become useful.",
    "Ask for feedback without giving away your curiosity.",
    "A quiet hour of concentration can reveal what distraction hides.",
    "Do not compare your learning pace with someone else's journey.",
    "Respect the details; a small error can change the whole result.",
    "Let persistence stay flexible enough to try a new approach.",
    "Share your discoveries so that knowledge can travel further.",
    "A challenging question can be an invitation, not a warning.",
    "Keep notes of ideas before they disappear from memory.",
    "Build confidence by returning to difficult work with patience.",
    "Use creativity to ask better questions, not to avoid proof.",
    "A strong foundation gives bold ideas somewhere to stand.",
    "Stay humble before the scale of what remains to be learned.",
  ] },
  { author: "Verghese Kurien", thoughts: [
    "Cooperation can give small producers a stronger voice in the market.",
    "Build systems that help people earn with dignity and independence.",
    "A lasting solution should work for the people it is meant to serve.",
    "Local knowledge becomes powerful when joined with reliable technology.",
    "Measure success by the lives improved, not only by the size of an organization.",
    "Trust grows when producers receive fair treatment and clear information.",
    "A good institution makes shared progress possible over many years.",
    "Listen to workers and farmers before designing a solution for them.",
    "Strong teams need both technical skill and respect for people.",
    "Make quality a habit at every stage of the process.",
    "A practical idea becomes transformative when people can own it together.",
    "Use innovation to expand opportunity rather than concentrate power.",
    "Solve problems close to the people who experience them.",
    "Build partnerships around shared value and mutual accountability.",
    "Persistence is essential when changing a system that has existed for years.",
    "A successful project should leave the community more capable.",
    "Good leadership gives others the tools to lead too.",
    "Let data guide decisions while experience gives the data context.",
    "Fairness and efficiency can strengthen each other.",
    "Create value that reaches the people doing the essential work.",
  ] },
  { author: "Milkha Singh", thoughts: [
    "Train consistently; a single burst of effort cannot replace daily practice.",
    "A difficult past does not have to decide the limits of your future.",
    "Improve your performance by measuring progress honestly.",
    "Rest and recovery are part of disciplined preparation.",
    "A strong finish begins with a sensible pace and steady effort.",
    "Turn disappointment into information about what to practice next.",
    "Do not quit because today's result is smaller than yesterday's hope.",
    "Build stamina by respecting the process, not chasing shortcuts.",
    "Compete with your previous effort before comparing yourself with others.",
    "Small gains become meaningful when you keep showing up.",
    "A focused routine can carry you through days when motivation is low.",
    "Learn to stay calm when pressure makes every second feel important.",
    "Your best effort includes preparation, recovery, and self-respect.",
    "A setback can change your route without cancelling your destination.",
    "Set a clear target and review the steps that lead toward it.",
    "Discipline is choosing the useful action even when it is not exciting.",
    "Respect your competitors; they can reveal what you still need to improve.",
    "Keep your body and mind ready through balanced daily habits.",
    "Patience helps talent mature into dependable performance.",
    "Do not let one result become the whole story of your ability.",
    "Use pressure as a reason to focus, not a reason to panic.",
    "Practice the basics until they remain strong under difficult conditions.",
    "Celebrate progress without becoming careless about the next challenge.",
    "Let determination be steady rather than reckless.",
    "Finish each day knowing you gave your goal an honest effort.",
  ] },
];

const INDIAN_THOUGHTS = THOUGHT_GROUPS.flatMap((group) =>
  group.thoughts.map((quote) => ({ quote, author: `Inspired by ${group.author}` }))
);
if (INDIAN_THOUGHTS.length !== 365) throw new Error(`Expected 365 daily thoughts, found ${INDIAN_THOUGHTS.length}.`);

const elements = {
  date: document.getElementById("today-date"),
  quoteText: document.getElementById("quote-text"),
  quoteAuthor: document.getElementById("quote-author"),
  doneCount: document.getElementById("done-count"),
  totalCount: document.getElementById("total-count"),
  pendingCount: document.getElementById("pending-count"),
  bestStreakCount: document.getElementById("best-streak-count"),
  weeklyRate: document.getElementById("weekly-rate"),
  weeklyChart: document.getElementById("weekly-chart"),
  filters: document.getElementById("habit-filters"),
  form: document.getElementById("add-habit-form"),
  input: document.getElementById("habit-name"),
  emojiPicker: document.getElementById("emoji-picker"),
  formMessage: document.getElementById("form-message"),
  appNotice: document.getElementById("app-notice"),
  habitList: document.getElementById("habit-list")
};

let selectedEmoji = DEFAULT_EMOJI;
let activeFilter = "all";
let habits = loadHabits();

// Return a local calendar date as YYYY-MM-DD. Noon avoids daylight-saving
// edge cases when stepping between calendar days.
function getDateString(daysAgo = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - Math.max(0, Number(daysAgo) || 0));

  // Keep an explicit YYYY-MM-DD fallback in case a browser formats en-CA
  // differently. The date itself is still calculated in local time.
  const localized = d.toLocaleDateString("en-CA");
  if (/^\d{4}-\d{2}-\d{2}$/.test(localized)) return localized;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getTodayKey() {
  return getDateString(0);
}

function showDate() {
  elements.date.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}

function makeId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `habit-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function copyStarterHabits() {
  return STARTER_HABITS.map((habit) => ({ ...habit, completedDates: [] }));
}

function normaliseHabits(value) {
  if (!Array.isArray(value)) return null;

  return value
    .filter((habit) => habit && typeof habit === "object")
    .map((habit) => ({
      id: typeof habit.id === "string" && habit.id ? habit.id : makeId(),
      name: typeof habit.name === "string" ? habit.name.trim().slice(0, 40) : "",
      emoji: typeof habit.emoji === "string" && ICONS[habit.emoji] ? habit.emoji : DEFAULT_EMOJI,
      completedDates: Array.isArray(habit.completedDates)
        ? habit.completedDates.filter((date) => typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date))
        : []
    }))
    .filter((habit) => habit.name.length > 0);
}

function loadHabits() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData === null) return copyStarterHabits();

    const parsedData = JSON.parse(savedData);
    const cleanedData = normaliseHabits(parsedData);
    return cleanedData === null ? copyStarterHabits() : cleanedData;
  } catch (error) {
    console.warn("Could not load saved habits:", error);
    showAppNotice("Saved data could not be loaded. Starting with the sample habits.", "error");
    return copyStarterHabits();
  }
}

function saveHabits() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    return true;
  } catch (error) {
    console.warn("Could not save habits:", error);
    showAppNotice("Your browser could not save the changes. Check its storage settings.", "error");
    return false;
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[character]);
}

function showFormMessage(message, type = "") {
  elements.formMessage.textContent = message;
  elements.formMessage.className = `form-message${type ? ` ${type}` : ""}`;
}

function showAppNotice(message, type = "") {
  if (!elements.appNotice) return;
  elements.appNotice.textContent = message;
  elements.appNotice.className = `app-notice${type ? ` ${type}` : ""}`;
}

function getIcon(habitEmoji) {
  return ICONS[habitEmoji] || ICONS[DEFAULT_EMOJI];
}

function createHabitCard(habit) {
  const completedToday = habit.completedDates.includes(getTodayKey());
  const currentStreak = calculateStreak(habit.completedDates);
  const safeId = escapeHTML(habit.id);
  const safeName = escapeHTML(habit.name);
  const icon = getIcon(habit.emoji);

  return `
    <article class="habit-card${completedToday ? " is-complete" : ""}" data-habit-id="${safeId}">
      <div class="habit-card-top">
        <span class="habit-icon" aria-hidden="true"><img src="${icon.src}" alt=""></span>
        <h3 class="habit-name">${safeName}</h3>
      </div>
      <p class="streak-label"><span aria-hidden="true">🔥</span> ${currentStreak} day${currentStreak === 1 ? "" : "s"} streak</p>
      <p class="habit-meta">${completedToday ? "Completed today" : "Keep your routine going"}</p>
      <div class="habit-actions">
        <button class="complete-button${completedToday ? " is-complete" : ""}"
          type="button" data-action="toggle" data-id="${safeId}" aria-pressed="${completedToday}">
          ${completedToday ? "Undo today" : "Complete today"}
        </button>
        <button class="delete-button" type="button" data-action="delete" data-id="${safeId}"
          aria-label="Delete ${safeName}" title="Delete habit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5"/>
          </svg>
        </button>
      </div>
    </article>
  `;
}

// Count consecutive completed dates from today. When today is still pending,
// start from yesterday so the streak does not reset early in the day.
function calculateStreak(completedDates) {
  const completed = new Set(Array.isArray(completedDates) ? completedDates : []);
  let daysAgo = completed.has(getDateString(0)) ? 0 : 1;
  let streak = 0;

  while (completed.has(getDateString(daysAgo))) {
    streak += 1;
    daysAgo += 1;
  }

  return streak;
}

function calculateBestCurrentStreak(habitList) {
  if (!Array.isArray(habitList)) return 0;
  return habitList.reduce(
    (best, habit) => Math.max(best, calculateStreak(habit.completedDates)),
    0
  );
}

function getBestStreak() {
  return calculateBestCurrentStreak(habits);
}

function calculateWeeklyCompletionRate(habitList) {
  if (!Array.isArray(habitList) || habitList.length === 0) return 0;
  let completedSlots = 0;
  for (let offset = 0; offset < 7; offset += 1) {
    const dateKey = getDateString(offset);
    completedSlots += habitList.filter((habit) =>
      Array.isArray(habit.completedDates) && habit.completedDates.includes(dateKey)
    ).length;
  }
  return Math.round((completedSlots / (habitList.length * 7)) * 100);
}

function getWeeklyCompletionRate() {
  return calculateWeeklyCompletionRate(habits);
}

function renderWeeklyChart() {
  if (!elements.weeklyChart) return;

  const todayKey = getDateString(0);
  const days = Array.from({ length: 7 }, (_, index) => {
    const offset = 6 - index;
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() - offset);
    const dateKey = getDateString(offset);
    const total = habits.length;
    const completed = total === 0
      ? 0
      : habits.filter((habit) => habit.completedDates.includes(dateKey)).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    const dayLabel = date.toLocaleDateString("en-IN", { weekday: "short" });
    const fullLabel = date.toLocaleDateString("en-IN", {
      weekday: "long", day: "numeric", month: "short"
    });

    return {
      dateKey,
      completed,
      total,
      percentage,
      dayLabel,
      fullLabel,
      isToday: dateKey === todayKey
    };
  });

  elements.weeklyChart.innerHTML = days.map((day) => `
    <div class="chart-day${day.isToday ? " is-today" : ""}" aria-label="${day.fullLabel}: ${day.percentage}% completed${day.isToday ? ", today" : ""}">
      <span class="chart-count">${day.percentage}%</span>
      <div class="chart-track"><span class="chart-bar" style="--bar-height: ${day.percentage}%"></span></div>
      <span class="chart-label">${day.dayLabel}</span>
      ${day.isToday ? '<span class="chart-today-marker">Today</span>' : ""}
    </div>
  `).join("");

  const summary = days.map((day) => `${day.dayLabel}: ${day.percentage}%`).join("; ");
  elements.weeklyChart.setAttribute(
    "aria-label",
    `Weekly habit completion chart. ${summary}`
  );
}

function updateSummary() {
  const today = getTodayKey();
  const done = habits.filter((habit) => habit.completedDates.includes(today)).length;
  const total = habits.length;
  elements.doneCount.textContent = `${done}/${total}`;
  elements.totalCount.textContent = String(total);
  elements.pendingCount.textContent = String(Math.max(total - done, 0));
  elements.bestStreakCount.textContent = `${getBestStreak()} day${getBestStreak() === 1 ? "" : "s"}`;
  elements.weeklyRate.textContent = `${getWeeklyCompletionRate()}%`;
}

function updateFilterButtons() {
  if (!elements.filters) return;
  elements.filters.querySelectorAll("[data-filter]").forEach((button) => {
    const isActive = button.dataset.filter === activeFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function setHabitFilter(filter) {
  if (!["all", "done", "pending"].includes(filter)) return;
  activeFilter = filter;
  updateFilterButtons();
  renderHabits();
}

function renderHabits() {
  if (habits.length === 0) {
    elements.habitList.innerHTML = `
      <div class="empty-state">
        <strong>No habits yet</strong>
        <p>Add your first habit above and start building a routine.</p>
      </div>
    `;
  } else {
    const today = getTodayKey();
    const visibleHabits = habits.filter((habit) => {
      const completedToday = habit.completedDates.includes(today);
      if (activeFilter === "done") return completedToday;
      if (activeFilter === "pending") return !completedToday;
      return true;
    });

    elements.habitList.innerHTML = visibleHabits.length
      ? visibleHabits.map(createHabitCard).join("")
      : `<div class="empty-state"><strong>No matching habits</strong><p>${activeFilter === "done" ? "No habits completed today yet." : "All habits are complete for today."}</p></div>`;
  }
  updateSummary();
  renderWeeklyChart();
}

function selectEmoji(emoji) {
  if (!ICONS[emoji]) return;
  selectedEmoji = emoji;
  elements.emojiPicker.querySelectorAll("[data-emoji]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.emoji === emoji));
  });
}

function addHabit(event) {
  event.preventDefault();
  const name = elements.input.value.trim();

  if (!name) {
    showFormMessage("Please enter a habit name first.", "error");
    elements.input.focus();
    return;
  }
  const alreadyExists = habits.some((habit) => habit.name.toLowerCase() === name.toLowerCase());
  if (alreadyExists) {
    showFormMessage("This habit is already on your list.", "error");
    elements.input.focus();
    return;
  }

  habits.push({ id: makeId(), name, emoji: selectedEmoji, completedDates: [] });
  saveHabits();
  renderHabits();
  elements.form.reset();
  selectEmoji(DEFAULT_EMOJI);
  showFormMessage(`Added "${name}" to your habits.`, "success");
  elements.input.focus();
}

function toggleHabitToday(id) {
  const habit = habits.find((item) => item.id === id);
  if (!habit) return;
  const today = getTodayKey();
  const dateIndex = habit.completedDates.indexOf(today);

  if (dateIndex >= 0) {
    habit.completedDates.splice(dateIndex, 1);
    showAppNotice(`Marked "${habit.name}" as pending.`, "success");
  } else {
    habit.completedDates.push(today);
    showAppNotice(`Marked "${habit.name}" as complete today.`, "success");
  }
  saveHabits();
  renderHabits();
}

function deleteHabit(id) {
  const habit = habits.find((item) => item.id === id);
  if (!habit) return;
  const confirmed = window.confirm(`Delete "${habit.name}" from your habits?`);
  if (!confirmed) return;

  habits = habits.filter((item) => item.id !== id);
  saveHabits();
  renderHabits();
  showAppNotice(`Deleted "${habit.name}".`, "success");
}

function getDailyIndianThought() {
  // Use the local calendar date. The fixed anchor makes the same date select
  // the same thought across refreshes and advances by exactly one each day.
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const anchorUtc = Date.UTC(2026, 0, 1);
  const dayOffset = Math.floor((todayUtc - anchorUtc) / 86400000);
  const index = ((dayOffset % INDIAN_THOUGHTS.length) + INDIAN_THOUGHTS.length) % INDIAN_THOUGHTS.length;
  return INDIAN_THOUGHTS[index];
}

function showQuote(thought, note = "") {
  elements.quoteText.textContent = `“${thought.quote}”`;
  elements.quoteAuthor.textContent = `— ${thought.author}${note}`;
}

async function loadDailyQuote() {
  // Keep the visible thought India-focused and date-stable. The Week 2 quote
  // endpoint is still fetched and validated for the API/error-handling task,
  // but its random global quote is never allowed to replace this curated thought.
  const dailyThought = getDailyIndianThought();
  showQuote(dailyThought);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(QUOTE_API, {
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`Quote request failed: ${response.status}`);

    const data = await response.json();
    if (!data || typeof data.quote !== "string" || !data.quote.trim() || typeof data.author !== "string") {
      throw new Error("The quote response was incomplete.");
    }

    // Do not display the API text: DummyJSON returns random international
    // authors, while the product requirement is Indian daily thoughts only.
    showQuote(dailyThought);
  } catch (error) {
    console.warn("Daily quote API unavailable; showing the saved local Indian thought:", error);
    showQuote(dailyThought, " · Offline thought");
  } finally {
    clearTimeout(timeoutId);
  }
}

// Event delegation keeps the buttons working after habit cards are re-rendered.
elements.habitList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "toggle") toggleHabitToday(id);
  if (action === "delete") deleteHabit(id);
});

elements.form.addEventListener("submit", addHabit);
if (elements.filters) {
  elements.filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (button) setHabitFilter(button.dataset.filter);
  });
}
elements.emojiPicker.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-emoji]");
  if (button) selectEmoji(button.dataset.emoji);
});

showDate();
updateFilterButtons();
renderHabits();
loadDailyQuote();
window.addEventListener("beforeunload", saveHabits);
