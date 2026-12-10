import { labs, questions, tests, evaluate } from './labs.js';

const main = document.querySelector('#main');
const storageKey = 'cowork-workshop-v1';
const emptyState = () => ({ answers: {}, fit: [], completed: [] });
const completionId = (labId, chapterId) => labId === 'evaluate' ? chapterId : `${labId}/${chapterId}`;
let state = emptyState();

function storageWarning(message) {
  const warning = document.querySelector('#storage-warning');
  warning.textContent = message;
  warning.hidden = false;
}

try {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed.answers !== 'object' || !parsed.answers ||
        Array.isArray(parsed.answers) || !Array.isArray(parsed.fit) || !Array.isArray(parsed.completed)) {
      throw new Error('Invalid saved workshop data');
    }
    state.answers = Object.fromEntries(Object.entries(parsed.answers).filter(([, value]) => typeof value === 'string'));
    state.fit = parsed.fit.slice(0, 3).map(value => ['yes', 'no'].includes(value) ? value : null);
    state.completed = [...new Set(parsed.completed.filter(id => Object.entries(labs).some(([labId, lab]) =>
      lab.chapters.some(chapter => completionId(labId, chapter.id) === id))))];
  }
} catch (error) {
  console.error('Unable to load workshop answers:', error);
  storageWarning('Saved answers could not be loaded. You can still work in this tab and download your answers.');
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (error) {
    console.error('Unable to save workshop answers:', error);
    storageWarning('Your browser could not save these answers. Keep this tab open and download your answers before leaving.');
  }
}

function home() {
  main.className = 'home';
  main.innerHTML = `
    <section class="hero"><div class="hero-copy"><span class="eyebrow"><span class="tiny-star" aria-hidden="true">&#10022;</span> ERP / FINANCE AND OPERATIONS</span><h1>Getting Started with<br><span>Cowork &amp; ERP Use Cases.</span></h1><p>Turn “what if” into a useful next step for finance and operations. Explore a real ERP use case, test the fit, and discover where Cowork can help in Dynamics 365.</p><div class="hero-meta"><span><span aria-hidden="true">&#9673;</span> 2 guided labs</span></div></div>
    <div class="hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><span class="art-spark spark-one">&#10022;</span><span class="art-spark spark-two">+</span><div class="floating-note note-back"><span class="note-dots"><i></i><i></i><i></i></span><span class="skeleton long"></span><span class="skeleton"></span><span class="skeleton short"></span></div><div class="floating-note note-front"><span class="art-check">&#10003;</span><span class="note-title">A useful idea.</span><span class="note-caption">A practical next step.</span><span class="mini-tags"><span>Your work</span><span>+ Cowork</span></span></div><span class="art-pill"><span class="status-dot"></span> Small steps. Real possibilities.</span></div></section>
    <section class="activities" aria-labelledby="activities-heading"><div class="section-heading"><div><span class="eyebrow">YOUR LEARNING PATH</span><h2 id="activities-heading">Let’s put ideas into practice.</h2></div></div><div class="activity-grid">
      <a class="activity-card available" href="#evaluate/overview"><div class="card-top"><span class="tile-icon" aria-hidden="true">&#9678;</span><span class="tag">GUIDED LAB</span></div><span class="card-kicker">FIND THE ERP OPPORTUNITY</span><h3>Activity 1: Evaluating a Use Case</h3><p>Find a finance or operations process, bring your idea into focus, and decide whether an agent is the right fit.</p><div class="card-details"><span>12 minutes</span><span>3 practical steps</span><span>All experience levels</span></div><div class="card-bottom"><span>${labs.evaluate.chapters.some(chapter => state.completed.includes(completionId('evaluate', chapter.id))) ? 'Continue exploring' : 'Start this activity'}</span><span class="arrow-circle" aria-hidden="true">&#8599;</span></div></a>
      <a class="activity-card available" href="#cowork/overview"><div class="card-top"><span class="tile-icon lavender" aria-hidden="true">&#10023;</span><span class="tag">GUIDED LAB</span></div><span class="card-kicker">TAKE THE NEXT STEP</span><h3>Get Started Inside Cowork</h3><p>Connect Finance & Operations, try a test prompt, then explore the ERP scenario you shaped in Activity 1.</p><div class="card-details"><span>18 minutes</span><span>4 practical steps</span><span>Cowork & F&O access</span></div><div class="card-bottom"><span>${labs.cowork.chapters.some(chapter => state.completed.includes(completionId('cowork', chapter.id))) ? 'Continue exploring' : 'Start this activity'}</span><span class="arrow-circle" aria-hidden="true">&#8599;</span></div></a>
    </div></section><aside class="home-tip"><span class="tip-icon" aria-hidden="true">&#10022;</span><div><strong>You don’t need a fully formed idea to begin.</strong><p>Bring a finance or operations process from your ERP work, or start with supplier onboarding or vendor invoice drafts in the first lab.</p></div></aside>`;
}

function renderFit() {
  const result = evaluate(state.fit);
  main.querySelectorAll('[data-test]').forEach((fieldset, index) => {
    const enabled = result.kind === 'candidate' || index <= result.index;
    fieldset.disabled = !enabled;
    fieldset.querySelectorAll('input').forEach(input => { input.checked = state.fit[index] === input.value; });
  });
  const target = main.querySelector('#fit-result');
  if (result.kind === 'incomplete') {
    target.className = 'notice';
    target.textContent = 'Answer the questions above to see your suggested next step.';
  } else {
    target.className = `result-card ${result.kind}`;
    const heading = document.createElement('h2');
    heading.textContent = result.kind === 'candidate' ? 'A promising fit for an agent.' : 'A better first move.';
    const body = document.createElement('p');
    body.textContent = result.text;
    const note = document.createElement('p');
    note.textContent = result.kind === 'candidate' ? 'Keep your answers for a deeper scoring exercise.' : 'This is not the right first agent yet. Close the gap, then test it again.';
    target.replaceChildren(heading, body, note);
  }
}

function labPage(labId, chapterId) {
  const lab = labs[labId];
  const index = lab.chapters.findIndex(chapter => chapter.id === chapterId);
  const chapter = lab.chapters[index];
  const completedCount = lab.chapters.filter(item => state.completed.includes(completionId(labId, item.id))).length;
  const currentCompletionId = completionId(labId, chapterId);
  main.className = 'lab-layout';
  main.innerHTML = `
    <aside class="lab-sidebar"><a class="back-link" href="#home"><span aria-hidden="true">&#8592;</span> All activities</a><span class="eyebrow">${lab.label} / GUIDED LAB</span><h2>${lab.title}</h2>
    <div class="progress-label"><span>Your progress</span><span>${completedCount} of ${lab.chapters.length}</span></div><progress value="${completedCount}" max="${lab.chapters.length}" aria-label="Completed chapters"></progress>
    <details class="chapter-menu" open><summary>Chapters</summary><nav aria-label="Lab chapters">${lab.chapters.map((item, position) => `<a href="#${labId}/${item.id}" class="chapter-link ${position === index ? 'active' : ''}" ${position === index ? 'aria-current="step"' : ''}><span class="chapter-number">${state.completed.includes(completionId(labId, item.id)) ? '<span aria-label="Completed">&#10003;</span>' : String(position + 1).padStart(2, '0')}</span><span>${item.title}</span></a>`).join('')}</nav></details>
    <div class="sidebar-note"><strong>Make it your own.</strong><p>Answers and prompts are saved in this browser on this device. Downloads and reset cover both activities. Avoid sensitive information, especially on a shared device.</p><button class="text-button" data-export>Download answers &#8595;</button><button class="text-button reset-button" id="reset-answers">Reset answers & progress</button><div id="reset-confirm" hidden><p>Delete all your saved answers and progress? This cannot be undone.</p><button class="button button-small" id="confirm-reset">Delete my answers</button> <button class="text-button" id="cancel-reset">Cancel</button></div></div>
    </aside>
    <article class="lab-content"><div class="lab-breadcrumb"><a href="#home">Workshop</a><span>/</span><span>${lab.label}</span></div><div class="chapter-meta"><span class="eyebrow">${chapter.eyebrow}</span><span class="time-label">${chapter.time}</span></div><h1>${chapter.heading}</h1><p class="chapter-intro">${chapter.intro}</p><div class="chapter-body">${chapter.html}</div>
    <nav class="chapter-footer" aria-label="Chapter navigation">${index > 0 ? `<a class="previous-link" href="#${labId}/${lab.chapters[index - 1].id}">&#8592; Previous</a>` : '<a class="previous-link" href="#home">&#8592; All activities</a>'}
    <button class="button button-dark" id="complete-chapter">${state.completed.includes(currentCompletionId) ? (index === lab.chapters.length - 1 ? 'Back to activities' : 'Next chapter') : (index === lab.chapters.length - 1 ? 'Finish activity' : 'Complete & continue')} <span aria-hidden="true">&#8594;</span></button></nav></article>`;

  main.querySelectorAll('[data-answer]').forEach(field => {
    field.value = state.answers[field.dataset.answer] || '';
    field.addEventListener('input', () => { state.answers[field.dataset.answer] = field.value; save(); });
  });
  main.querySelectorAll('input[name="use-case"]').forEach(input => {
    input.checked = state.answers.option === input.value;
    input.addEventListener('change', () => { state.answers.option = input.value; save(); });
  });
  if (chapterId === 'test' && labId === 'evaluate') {
    renderFit();
    main.querySelectorAll('#fit-questions input').forEach(input => input.addEventListener('change', () => {
      const position = Number(input.name.split('-')[1]);
      state.fit[position] = input.value;
      state.fit = state.fit.slice(0, position + 1);
      save();
      renderFit();
    }));
  }
  main.querySelectorAll('[data-export]').forEach(button => button.addEventListener('click', download));
  main.querySelector('#complete-chapter')?.addEventListener('click', () => {
    if (!state.completed.includes(currentCompletionId)) state.completed.push(currentCompletionId);
    save();
    location.hash = index === lab.chapters.length - 1 ? 'home' : `${labId}/${lab.chapters[index + 1].id}`;
  });
  main.querySelector('#reset-answers')?.addEventListener('click', () => {
    main.querySelector('#reset-confirm').hidden = false;
    main.querySelector('#confirm-reset').focus();
  });
  main.querySelector('#cancel-reset')?.addEventListener('click', () => {
    main.querySelector('#reset-confirm').hidden = true;
    main.querySelector('#reset-answers').focus();
  });
  main.querySelector('#confirm-reset')?.addEventListener('click', () => {
    state = emptyState();
    save();
    render();
  });
}

function download() {
  const result = evaluate(state.fit);
  const options = { own: 'Your own use case', supplier: 'Supplier onboarding agent', invoice: 'Cowork vendor invoice drafts' };
  const text = [
    'Getting Started with Cowork & ERP Use Cases', 'ERP / Finance and operations', 'Activity 1: Evaluating a Use Case', '',
    `Selected option: ${options[state.answers.option] || 'Not selected'}`,
    `My use case: ${state.answers.idea || '(Not answered)'}`, '',
    ...questions.map(([id, label, question]) => `${label} - ${question}\n${state.answers[id] || '(Not answered)'}\n`),
    'Agent suitability check',
    ...tests.map((test, index) => `${index + 1}. ${test.question} ${state.fit[index] || '(Not answered)'}`),
    '', `Result: ${result.text || 'Not yet completed'}`, '',
    `My next step: ${state.answers['next-step'] || '(Not answered)'}`,
    '', 'Activity 2: Get Started Inside Cowork',
    `My scenario prompt: ${state.answers['cowork-prompt'] || '(Not answered)'}`, '',
    `What worked and what to refine: ${state.answers['cowork-learning'] || '(Not answered)'}`,
  ].join('\n');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'my-cowork-use-case.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function render() {
  const [labId, chapterId = 'overview', extra] = location.hash.slice(1).split('/');
  if (Object.hasOwn(labs, labId) && !extra && labs[labId].chapters.some(chapter => chapter.id === chapterId)) {
    labPage(labId, chapterId);
    document.title = `${labs[labId].chapters.find(chapter => chapter.id === chapterId).title} | Cowork workshop`;
  } else if (!labId || labId === 'home') {
    home();
    document.title = 'Cowork and Dynamics 365 Finance and operations';
  } else {
    main.className = 'not-found';
    main.innerHTML = '<span class="eyebrow">PAGE NOT FOUND</span><h1>Let’s get you back on track.</h1><p>This chapter doesn’t exist. Head back to the activities to pick up a lab.</p><a href="#home" class="button button-dark">Back to activities &#8594;</a>';
    document.title = 'Page not found | Cowork workshop';
  }
  main.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', render);
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});
render();
