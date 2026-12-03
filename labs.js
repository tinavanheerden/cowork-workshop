export const questions = [
  ['outcome', 'Outcome', 'What business result would the agent improve?'],
  ['stakeholders', 'Stakeholders', 'Who sponsors or cares about the outcome?'],
  ['audience', 'Audience', 'Who would use it or be affected by it?'],
  ['moment', 'Moment', 'When should help appear or be requested?'],
  ['evidence', 'Evidence', 'What information would ground it (from Dynamics 365 Finance and Operations, your ERP, or M365)?'],
  ['action', 'Action', 'What could the agent answer, suggest, draft or do?'],
];

export const tests = [
  { question: 'Is it repetitive and high-volume?', next: "Augment, don't automate: use Copilot assist for occasional work." },
  { question: 'Are the steps clear and rule-based?', next: 'Define the process first: map and document the steps, then revisit.' },
  { question: 'Does it sift lots of data or systems?', next: 'A workflow or rules may be enough before an agent.' },
];

export function evaluate(answers) {
  for (let index = 0; index < tests.length; index++) {
    if (answers[index] === 'no') return { kind: 'revisit', index, text: tests[index].next };
    if (answers[index] !== 'yes') return { kind: 'incomplete', index };
  }
  return { kind: 'candidate', text: 'Your use case is a good candidate for an agent.' };
}

export const labs = {
  evaluate: {
    title: 'Evaluating a Use Case',
    label: 'Activity 1',
    chapters: [
      { id: 'overview', title: 'Before you begin', time: '1 min read', eyebrow: 'ERP / FINANCE AND OPERATIONS', heading: 'A great agent starts with a useful idea.', intro: 'Find a real finance or operations process worth improving in your ERP, describe it clearly, and check whether an agent is the right fit.', html: `
        <div class="outcome-card"><span class="small-icon" aria-hidden="true">&#10003;</span><div><h2>Your outcome</h2><p>A clearly described use case and a practical next step. No technical background needed.</p></div></div>
        <h2>One idea. Three simple steps.</h2>
        <div class="agenda">
          <div><span class="step-badge">01</span><div><h3>Pick a use case</h3><p>Bring your own process or start with an example.</p></div><span>2 min</span></div>
          <div><span class="step-badge">02</span><div><h3>Describe it</h3><p>Answer six questions to make your idea concrete.</p></div><span>6 min</span></div>
          <div><span class="step-badge">03</span><div><h3>Test the fit</h3><p>Find out whether it suits an agent, or what to do first.</p></div><span>4 min</span></div>
        </div><aside class="notice"><strong>Bring curiosity, not a perfect answer.</strong> Unknowns are useful. They show you what to find out next.</aside>` },
      { id: 'pick', title: 'Pick a use case', time: '2 minutes', eyebrow: 'STEP 01 / EXPLORE', heading: 'Start with something real.', intro: 'Choose a finance or operations use case from these three options. Keep it focused on a single ERP process, not an entire department.', html: `
        <fieldset class="option-list"><legend class="sr-only">Choose your use case</legend>
          <label class="option-card"><input type="radio" name="use-case" value="own"><span><span class="option-label">OPTION A</span><strong>Your own use case</strong><span>Pick a real process from your work. Use this prompt to get started:</span><em>"Every [when], [who] spends time [doing what] in [which system]."</em></span></label>
          <label class="option-card"><input type="radio" name="use-case" value="supplier"><span><span class="option-label">OPTION B</span><strong>A supplier onboarding agent</strong><span>New suppliers send registration forms, bank letters, tax numbers and insurance certificates by email. A vendor master data specialist checks the documents, searches Dynamics 365 for duplicate vendors, creates the vendor record and emails the supplier about anything missing. Activating a new vendor needs approval from a second person.</span><em>Starter assumptions: 30 to 50 new suppliers a month, 45 to 60 minutes per supplier, plus several rounds of email to chase missing documents.</em></span></label>
          <label class="option-card"><input type="radio" name="use-case" value="invoice"><span><span class="option-label">OPTION C</span><strong>Cowork creates vendor invoices as drafts</strong><span>An accounts payable clerk asks Copilot Cowork to read supplier invoices from the AP mailbox, match each one to its purchase order and product receipt in Dynamics 365, and create a pending vendor invoice for each. Cowork never posts. The clerk reviews every draft and posts it.</span><em>Starter assumptions: 800 supplier invoices a month, 6 to 10 minutes each to key in by hand, most linked to a purchase order.</em></span></label>
        </fieldset><p class="muted">These assumptions are illustrative. Change them if your experience differs.</p>
        <label class="field-label" for="idea">Your use case in one sentence</label><textarea id="idea" data-answer="idea" rows="3" placeholder="Every week, our team spends time..."></textarea>` },
      { id: 'describe', title: 'Describe your idea', time: '6 minutes', eyebrow: 'STEP 02 / MAKE IT CONCRETE', heading: 'Give your idea a little shape.', intro: 'Answer each question in one sentence. If you don’t know an answer, write “unknown” and move on.', html: `
        <div class="question-list">${questions.map(([id, label, question], index) => `<div class="question-field"><label for="${id}"><span class="question-number">0${index + 1}</span><span><strong>${label}</strong><span>${question}</span></span></label><textarea id="${id}" data-answer="${id}" rows="2" placeholder="Write a short answer..."></textarea></div>`).join('')}</div>
        <aside class="notice"><strong>A quick audience check</strong> Can you name the person who will type the prompt or act on the result? If not, make your Audience answer more specific.</aside>` },
      { id: 'test', title: 'Test the fit', time: '4 minutes', eyebrow: 'STEP 03 / REALITY CHECK', heading: 'Is an agent the right fit?', intro: 'Answer yes or no, in order. Stop at the first no: it points you toward a better first move.', html: `
        <div id="fit-questions">${tests.map((test, index) => `<fieldset class="fit-question" data-test="${index}"><legend><span class="step-badge">0${index + 1}</span>${test.question}</legend><div class="choice-buttons"><label><input type="radio" name="test-${index}" value="yes"><span>Yes</span></label><label><input type="radio" name="test-${index}" value="no"><span>No</span></label></div></fieldset>`).join('')}</div>
        <div id="fit-result" aria-live="polite"></div>
        <label class="field-label" for="next-step">Your next step</label><textarea id="next-step" data-answer="next-step" rows="3" placeholder="What will you validate, explore, or improve next?"></textarea>` },
      { id: 'hints', title: 'Example hints & wrap-up', time: 'Take it with you', eyebrow: 'REFLECT / YOUR NEXT STEP', heading: 'Compare, reflect, take it forward.', intro: 'Compare these examples with your own answers once you are done. There is value in finding a gap, too.', html: `
        <section class="example-card"><span class="option-label">OPTION B</span><h2>Supplier onboarding agent</h2><h3>Describe</h3><p>The Moment is usually an incoming email, so this suits an agent that runs on its own rather than one a person prompts.</p><h3>Test</h3><p>The steps are mostly rule-based, and the agent checks several documents plus the vendor master for duplicates. Question 1 depends on how many new suppliers arrive each month.</p></section>
        <section class="example-card"><span class="option-label">OPTION C</span><h2>Cowork vendor invoice drafts</h2><h3>Describe</h3><p>The clerk prompts it, and the Evidence spans the mailbox and Dynamics 365, which is where Cowork fits. Cowork runs as the user, so the clerk must already be able to create vendor invoices in Dynamics 365.</p><h3>Test</h3><p>Usually three yes answers: high volume, clear matching rules, and data across mail and Dynamics 365.</p></section>
        <aside class="notice"><strong>All three yes?</strong> Your use case is a good candidate for an agent. Keep your answers for a deeper scoring exercise. <strong>Any no?</strong> Write down the better first move, close the gap, then test it again.</aside>
        <div class="export-card"><div><h2>Your thinking, ready to take away.</h2><p>Download your answers and next step as a text file.</p></div><button class="button button-dark" data-export>Download my answers <span aria-hidden="true">&#8595;</span></button></div>
        <p class="muted">Up next: Get Started Inside Cowork. This second guided lab is coming soon; a separate scoring exercise is not included in this workshop yet.</p>` },
    ],
  },
  cowork: {
    title: 'Get Started Inside Cowork',
    label: 'Activity 2',
    chapters: [
      { id: 'overview', title: 'Lab overview', time: 'Coming soon', eyebrow: 'ERP / FINANCE AND OPERATIONS', heading: 'From a useful idea to hands-on Cowork.', intro: 'This guided lab is on its way. It will focus on getting started inside Cowork with ERP use cases for finance and operations.', html: `
        <div class="placeholder-art" aria-hidden="true"><span>+</span><span>&#10022;</span><span>+</span></div>
        <div class="notice"><strong>A space for what comes next.</strong> The lab content has not been added yet. There are no setup tasks to complete on this page.</div>
        <h2>In the meantime</h2><p>Work through Evaluating a Use Case to identify a process worth exploring. Bring your answers and your questions to the next part of the workshop.</p><a class="button button-dark" href="#evaluate/overview">Explore Activity 1 <span aria-hidden="true">&#8594;</span></a>` },
    ],
  },
};
