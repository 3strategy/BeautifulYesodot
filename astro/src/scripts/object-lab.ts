import { newAnimals, setAge, snippetOrder, expandSnippet, newPersistence, persistAction, queryAnimal, navigationMeaning, normalizeCode, validIdentifier, type SnippetKind, type SnippetValues } from '../lib/object-lab';

const $ = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector)!;
const all = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(selector));
const input = (id: string) => $<HTMLInputElement>(id);
const text = (selector: string, value: string) => { $(selector).textContent = value; };
const feedback = (selector: string | HTMLElement, message: string, good?: boolean) => {
  const el = typeof selector === 'string' ? $(selector) : selector;
  el.textContent = message;
  el.classList.toggle('success', good === true); el.classList.toggle('error', good === false);
};
document.documentElement.classList.add('js');

const progressKey = 'yesodot.object-lab.v1';
const stages = ['objects', 'gs', 'properties', 'ef', 'navigation'];
let completed = new Set<string>();
try { const saved = JSON.parse(localStorage.getItem(progressKey) || '[]'); if (Array.isArray(saved)) completed = new Set(saved.filter(v => stages.includes(v))); } catch { /* Storage is optional. */ }
const achievements = new Set<string>();
function renderProgress() {
  all('[data-stage-link]').forEach(link => {
    const done = completed.has(link.dataset.stageLink!);
    link.classList.toggle('complete', done);
    $('.stage-tick', link).hidden = !done;
  });
  text('#progress-label', `${completed.size} מתוך 5`);
  try { localStorage.setItem(progressKey, JSON.stringify([...completed])); } catch { /* Private browsing still works. */ }
}
function earned(id: string) {
  achievements.add(id);
  const requirements: Record<string, string[]> = {
    objects: ['object-get', 'object-nori', 'object-luna', 'object-alias'],
    gs: ['manual', 'gs-guided', 'gs-solo'],
    properties: ['caller', 'prop-guided', 'propfull-guided', 'validation'],
    ef: ['ef-first-save', 'ef-unsaved-rename', 'ef-second-save'],
    navigation: ['nav-unloaded', 'nav-loaded', 'nav-unassigned'],
  };
  for (const [stage, required] of Object.entries(requirements)) if (required.every(key => achievements.has(key))) completed.add(stage);
  renderProgress();
}
renderProgress();
$('#reset-progress').addEventListener('click', () => { completed.clear(); achievements.clear(); renderProgress(); text('#progress-label', 'סימוני ההתקדמות אופסו'); });
const observer = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
  if (visible) all('[data-stage-link]').forEach(link => link.setAttribute('aria-current', link.dataset.stageLink === visible.target.id ? 'step' : 'false'));
}, { rootMargin: '-10% 0px -65% 0px', threshold: 0 });
stages.forEach(id => observer.observe($(`#${id}`)));

// Object tracing: mutate only on the assignment step; getters never change state.
let animals = newAnimals(), traceStep = -1, predictionCorrect = false;
const objectTarget = $<HTMLSelectElement>('#object-target'), objectAction = $<HTMLSelectElement>('#object-action');
const stepButton = $<HTMLButtonElement>('#object-step');
function objectIndex() { return objectTarget.value === '1' ? 1 : 0; }
function objectName() { return objectTarget.value === 'alias' ? 'alias' : objectIndex() === 0 ? 'nori' : 'luna'; }
function renderObjects() {
  animals.forEach((animal, i) => text(`[data-age="${i}"]`, String(animal.age)));
  $('[data-alias-label]').hidden = objectTarget.value !== 'alias';
}
function prepareCall() {
  traceStep = -1; stepButton.disabled = true;
  const isSet = objectAction.value === 'set';
  text('#object-call', `${objectName()}.${isSet ? 'SetAge(7)' : 'GetAge()'};`);
  const code = document.createElement('code');
  const lines = isSet ? ['public void SetAge(int value)', '{', '    age = value;', '}'] : ['public int GetAge()', '{', '    return age;', '}'];
  lines.forEach((line, i) => { const span = document.createElement('span'); span.textContent = line; if (i === 0 || i === 2) span.dataset.trace = String(i / 2); code.append(span); });
  $('#object-method pre').replaceChildren(code);
  all('[data-animal]').forEach(card => card.classList.remove('active'));
  renderObjects();
  feedback('#object-feedback', 'נבאו את הגיל של נורי. שימו לב לאיזו הפניה פונה הקריאה.');
}
objectTarget.addEventListener('change', prepareCall); objectAction.addEventListener('change', prepareCall);
$('#object-prediction').addEventListener('submit', event => {
  event.preventDefault();
  const expected = objectAction.value === 'set' && objectIndex() === 0 ? 7 : animals[0].age;
  predictionCorrect = Number(input('#object-answer').value) === expected;
  feedback('#object-feedback', predictionCorrect ? 'הניבוי מתאים. עכשיו עקבו אחר הביצוע.' : 'נעקוב יחד: רק קריאת setter על נורי (או alias שלו) יכולה לשנות את הגיל של נורי. נסו שוב אחרי המעקב.', predictionCorrect);
  traceStep = 0; stepButton.disabled = false;
});
stepButton.addEventListener('click', () => {
  const index = objectIndex(), isSet = objectAction.value === 'set';
  all('[data-animal]').forEach(card => card.classList.toggle('active', card.dataset.animal === String(index)));
  all('[data-trace]').forEach(line => line.classList.toggle('executing', Number(line.dataset.trace) === traceStep));
  if (traceStep === 0) {
    feedback('#object-feedback', isSet ? `נכנסנו לפעולה של ${animals[index].name}. הפרמטר value קיבל 7. השדה עדיין לא השתנה.` : `נכנסנו ל־GetAge של ${animals[index].name}. אין פרמטרים בקריאה הזאת.`);
  } else if (traceStep === 1) {
    if (isSet) { setAge(animals[index], 7, false); feedback('#object-feedback', 'בוצעה ההשמה age = value. רק השדה של העצם הנבחר עודכן.'); }
    else feedback('#object-feedback', `return מחזיר ${animals[index].age} לקוד שקרא לפעולה. השדה לא משתנה.`);
    renderObjects();
  } else {
    feedback('#object-feedback', isSet ? 'הפעולה הסתיימה. void אומר שלא מוחזר ערך מה־setter.' : `תוצאת הקריאה: ${animals[index].age}. אפשר לשמור אותה במשתנה או להדפיס אותה.`, true);
    text('#object-explanation', objectTarget.value === 'alias' ? 'alias ו־nori מגיעים לאותו עצם. לונה נשארה עצם נפרד.' : 'כל שדה שייך לעצם שלו. נסו גם getter וקריאה דרך alias.');
    if (predictionCorrect) earned(isSet ? `object-${objectName()}` : 'object-get');
    stepButton.disabled = true;
  }
  traceStep++;
});
$('#object-reset').addEventListener('click', () => {
  animals = newAnimals(); prepareCall(); input('#object-answer').value = '';
  text('#object-explanation', 'שתי קריאות new יצרו שני עצמים חדשים. נורי מתחיל בגיל 2 ולונה בגיל 4.');
  feedback('#object-feedback', 'נוצרו שני עצמים נפרדים מאותה מחלקה. נסו נורי, לונה, alias וגם GetAge.');
});

$('#manual-gs').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const value = (name: string) => normalizeCode((form.elements.namedItem(name) as HTMLInputElement).value);
  if (!['returnage;', 'returnthis.age;'].includes(value('getter'))) return feedback('#manual-feedback', 'ה־getter צריך להחזיר את age. כתבו משפט return מלא, עם נקודה־פסיק.', false);
  if (value('returnType') !== 'void') return feedback('#manual-feedback', 'SetAge משנה את המצב ואינו מחזיר ערך. איזה טיפוס החזרה מציין זאת?', false);
  if (!['age=value;', 'this.age=value;'].includes(value('setter'))) return feedback('#manual-feedback', 'משמאל להשמה צריך להיות השדה age; מימין הפרמטר value. אל תשכחו נקודה־פסיק.', false);
  earned('manual'); feedback('#manual-feedback', 'נכון: return מחזיר את השדה; void מציין שאין ערך מוחזר; ההשמה מעתיקה את הפרמטר לשדה.', true);
});

// A bounded snippet editor, not a C# compiler. No global key handlers or focus traps.
all('[data-snippet]').forEach(trainer => {
  const kind = trainer.dataset.snippet as SnippetKind, independent = trainer.dataset.independent === 'true';
  const template = trainer.dataset.template!, order = snippetOrder[kind];
  const editor = $<HTMLInputElement>('.snippet-input', trainer), output = $('[data-snippet-code]', trainer), status = $('[data-snippet-status]', trainer);
  const label = $('[data-slot-label]', trainer);
  const defaults = () => kind === 'gs' ? { type: 'int', field: 'guy1', name: 'Guy1' } : { type: 'int', field: 'myVar', name: 'MyProperty' };
  let values: SnippetValues = defaults(), slot = -1, tabs = 0, finished = false, capture = true, didExpand = false;
  function draw() {
    const nodes: Node[] = [];
    for (const part of template.split(/(\$(?:type|field|name)\$)/g)) {
      const key = part.match(/^\$(type|field|name)\$$/)?.[1] as keyof SnippetValues | undefined;
      if (!key) { nodes.push(document.createTextNode(part)); continue; }
      const span = document.createElement('span'); span.textContent = values[key]; span.className = `token-${key}`;
      if (order[slot] === key && !finished) span.classList.add('active-token'); nodes.push(span);
    }
    output.replaceChildren(...nodes);
  }
  function selectSlot() {
    const labels = { type: 'טיפוס · משתנה בכל ההופעות המקושרות', field: 'שם השדה · אות קטנה בהתחלה', name: kind === 'gs' ? 'סיומת שם הפעולות · אות גדולה בהתחלה' : 'שם התכונה · אות גדולה בהתחלה' };
    label.textContent = independent ? 'השלימו את המקום המסומן' : labels[order[slot]];
    editor.value = values[order[slot]]; editor.focus(); editor.select(); draw();
  }
  function sync() { if (slot >= 0 && !finished) { values[order[slot]] = editor.value; draw(); } }
  function keypress(key: string) {
    if (key === 'Escape') { capture = false; editor.blur(); feedback(status, 'המקלדת שוחררה. לחצו בשדה כדי להמשיך, או התחילו מחדש.'); return; }
    if (finished) return;
    capture = true;
    if (slot < 0) {
      if (editor.value.trim() !== kind) { feedback(status, `הקלידו ${kind} לפני שתי לחיצות Tab.`, false); return; }
      if (key !== 'Tab') { feedback(status, 'פותחים את הקיצור עם Tab פעמיים.'); return; }
      tabs++;
      if (tabs === 1) { feedback(status, 'Tab ראשון: הקיצור נבחר. לחצו Tab שוב להרחבה.'); editor.focus(); return; }
      didExpand = true; slot = 0; selectSlot(); feedback(status, independent ? 'הקוד הורחב. השלימו את השדות.' : 'הקוד הורחב. מתחילים בטיפוס; Tab יעביר לשדה הבא.'); return;
    }
    sync();
    if (key === 'Enter') {
      finished = true; capture = false; editor.blur(); draw(); label.textContent = 'העריכה הסתיימה';
      feedback(status, 'סיימתם את עריכת השדות. הפעילו בדיקת ביצוע; אפשר להעתיק את הקוד.'); return;
    }
    if (key === 'Tab') { slot = (slot + 1) % order.length; selectSlot(); }
  }
  editor.addEventListener('focus', () => { capture = !finished; });
  editor.addEventListener('input', () => { if (slot < 0) tabs = 0; sync(); });
  editor.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); keypress(event.key); return; }
    if (capture && !event.shiftKey && ['Tab', 'Enter'].includes(event.key)) { event.preventDefault(); keypress(event.key); }
  });
  all('[data-snippet-key]', trainer).forEach(button => button.addEventListener('click', () => keypress(button.dataset.snippetKey!)));
  $('[data-snippet-reset]', trainer).addEventListener('click', () => {
    values = defaults(); slot = -1; tabs = 0; finished = false; capture = true; didExpand = false; editor.value = ''; label.textContent = 'הקלידו את הקיצור'; draw(); editor.focus(); feedback(status, 'מתחילים מחדש. הקלידו את הקיצור.');
  });
  $('[data-snippet-check]', trainer).addEventListener('click', () => {
    sync();
    if (!didExpand || !finished) return feedback(status, 'השלימו את רצף הקיצור וסיימו ב־Enter לפני הבדיקה.', false);
    if (!['int', 'string'].includes(values.type) || !validIdentifier(values.name) || (kind !== 'prop' && !validIdentifier(values.field))) return feedback(status, 'בדקו את הטיפוס ואת השמות. באימון הזה משתמשים ב־int או string ובשמות באנגלית, ללא רווחים.', false);
    const expected = independent ? { type: 'int', field: 'energy', name: 'Energy' } : { type: 'int', field: 'age', name: 'Age' };
    if (values.type !== expected.type || values.name !== expected.name || (kind !== 'prop' && values.field !== expected.field)) return feedback(status, `הקוד אינו תואם עדיין למשימה. בדקו בנפרד את הטיפוס, ${kind === 'prop' ? 'ושם התכונה' : 'שם השדה ושם הפעולות/התכונה'}. אות גדולה וקטנה אינן זהות. התחילו מחדש ונסו שוב.`, false);
    earned(`${kind}-${independent ? 'solo' : 'guided'}`); feedback(status, 'הצלחתם: הקיצור, ההרחבה, השמות והטיפוס תואמים למשימה.', true);
    if (kind === 'gs') $('#gs-trivia').hidden = false;
  });
  $('[data-copy-snippet]', trainer).addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(expandSnippet(template, values)); feedback(status, 'הקוד הועתק. הדביקו אותו בתוך מחלקה, מחוץ לפעולות.'); }
    catch { feedback(status, 'הדפדפן לא אפשר העתקה אוטומטית. סמנו והעתיקו את הקוד שבחלון.'); }
  });
});

$('#caller-task').addEventListener('submit', event => {
  event.preventDefault();
  const correct = normalizeCode(input('#caller-set').value) === 'animal.Name="נורי";' && normalizeCode(input('#caller-get').value) === 'Console.WriteLine(animal.Name);';
  feedback('#caller-feedback', correct ? 'נכון: ההשמה מפעילה set והקריאה בתוך WriteLine מפעילה get. אין סוגריים אחרי Name.' : 'כתבו animal.Name = "נורי"; ובשורה השנייה הדפיסו את animal.Name ללא סוגריים אחרי שם התכונה.', correct);
  if (correct) earned('caller');
});
const guarded = { name: 'בדיקה', age: 2 }, automatic = { name: 'אוטומטי', age: 2 };
$('#validation-task').addEventListener('submit', event => {
  event.preventDefault(); const value = Number(input('#validation-value').value), prediction = Number(input('#validation-answer').value);
  if (!Number.isInteger(value) || value < -2147483648 || value > 2147483647) return feedback('#validation-feedback', 'הקלידו ערך שלם בטווח int.', false);
  setAge(guarded, value, true); setAge(automatic, value, false);
  text('#guarded-age', String(guarded.age)); text('#auto-age', String(automatic.age));
  const correct = prediction === guarded.age;
  feedback('#validation-feedback', `${correct ? 'הניבוי נכון.' : 'בדקו שוב את התנאי.'} ${value < 0 ? `הגיל השלילי נדחה במימוש המלא: נשאר ${guarded.age}. ה־prop הפשוט קיבל ${value}, ולכן ההתנהגות שונה.` : 'שני המימושים קיבלו את הערך. עכשיו נסו מספר שלילי.'}`, correct);
  if (value < 0 && correct) earned('validation');
});

let persistence = newPersistence();
function renderPersistence() {
  text('#ef-memory-name', persistence.animal.name); text('#ef-tracking', persistence.tracked ? 'במעקב של DbContext' : 'ללא מעקב');
  text('#ef-schema', persistence.schema ? 'הטבלה קיימת' : persistence.migration ? 'יש מיגרציה, אין טבלה' : 'אין טבלה');
  $('#ef-no-table').hidden = persistence.schema; $('#ef-table-wrap').hidden = !persistence.schema; $('#ef-empty').hidden = persistence.rows.length > 0;
  $('#ef-rows').replaceChildren(...persistence.rows.map(row => { const tr = document.createElement('tr'); for (const value of [row.id, row.name]) { const td = document.createElement('td'); td.textContent = String(value); tr.append(td); } return tr; }));
}
$('#ef-task').addEventListener('submit', event => {
  event.preventDefault();
  const action = input('#ef-action').value as Parameters<typeof persistAction>[1];
  const wasSaved = persistence.saved, oldName = persistence.rows[0]?.name;
  const message = persistAction(persistence, action), correct = Number(input('#ef-prediction').value) === persistence.rows.length;
  renderPersistence(); feedback('#ef-feedback', `${correct ? 'מספר הרשומות תואם לניבוי.' : `שימו לב: יש ${persistence.rows.length} רשומות.`} ${message}`, correct);
  if (action === 'save' && persistence.schema && persistence.tracked) {
    const bridge = $('#save-bridge'); bridge.classList.remove('saving'); void bridge.offsetWidth; bridge.classList.add('saving');
    if (correct) { if (!wasSaved) earned('ef-first-save'); else if (oldName !== persistence.animal.name && achievements.has('ef-unsaved-rename')) earned('ef-second-save'); }
  }
  if (action === 'rename' && wasSaved && oldName !== persistence.animal.name && correct) earned('ef-unsaved-rename');
});
$('#ef-reset').addEventListener('click', () => { persistence = newPersistence(); renderPersistence(); feedback('#ef-feedback', 'הניסוי אופס: אובייקט בזיכרון, ללא טבלה.'); });

let displayedKeeperKey: number | null = 1;
function drawRelationships() {
  const svg = document.querySelector<SVGSVGElement>('.relationship-wire svg')!;
  const bounds = svg.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  svg.setAttribute('viewBox', `0 0 120 ${bounds.height}`);
  const rowCenter = (selector: string) => {
    const row = $(selector).getBoundingClientRect();
    return row.y + row.height / 2 - bounds.y;
  };
  const line = (id: string, from: string, keeper: number | null) => {
    const path = document.querySelector<SVGPathElement>(id)!;
    path.style.display = keeper === null ? 'none' : '';
    if (keeper === null) return;
    const start = rowCenter(from), end = rowCenter(`[data-keeper="${keeper}"]`);
    path.setAttribute('d', `M0 ${start} C60 ${start} 60 ${end} 120 ${end}`);
  };
  line('#relation-nori', '#nav-nori-row', displayedKeeperKey);
  line('#relation-luna', '#nav-luna-row', 1);
}
new ResizeObserver(drawRelationships).observe($('.relationship-tables'));
drawRelationships();
$('#navigation-task').addEventListener('submit', event => {
  event.preventDefault();
  const rawKey = input('#nav-key').value, key = rawKey === 'null' ? null : Number(rawKey), include = input('#nav-include').checked;
  const prediction = input('#nav-prediction').value;
  if (!prediction) return feedback('#nav-feedback', 'בחרו ניבוי לפני הטעינה.', false);
  const state = queryAnimal(key, include), expected = state.keeper ? String(state.keeper.id) : 'null', correct = prediction === expected;
  text('#nav-fk', key === null ? 'null' : String(key));
  text('#nav-object', `KeeperId = ${key ?? 'null'}\nKeeper = ${state.keeper ? `Keeper { Id = ${state.keeper.id}, Name = "${state.keeper.name}" }` : 'null'}`);
  all('[data-keeper]').forEach(row => row.classList.toggle('matched', Number(row.dataset.keeper) === key));
  $('.relationship-wire').classList.toggle('connected', key !== null);
  displayedKeeperKey = key;
  drawRelationships();
  feedback('#nav-feedback', `${correct ? 'הניבוי נכון.' : 'השוו את הניבוי לתוצאה.'} ${navigationMeaning(state)}`, correct);
  if (correct) earned(key === null ? 'nav-unassigned' : include ? 'nav-loaded' : 'nav-unloaded');
});
