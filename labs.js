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
        <div class="agenda">
          <div><span class="step-badge">01</span><div><h3>Pick a use case</h3><p>Bring your own process or start with an example.</p></div><span>2 min</span></div>
          <div><span class="step-badge">02</span><div><h3>Describe it</h3><p>Answer six questions to make your idea concrete.</p></div><span>6 min</span></div>
          <div><span class="step-badge">03</span><div><h3>Test the fit</h3><p>Find out whether it suits an agent, or what to do first.</p></div><span>4 min</span></div>
        </div><aside class="notice"><strong>Bring curiosity, not a perfect answer.</strong> Unknowns are useful. They show you what to find out next.</aside>` },
      { id: 'pick', title: 'Pick a use case', time: '2 minutes', eyebrow: 'STEP 01 / EXPLORE', heading: 'Start with something real.', intro: 'Choose a finance or operations use case from these three options. Keep it focused on a single ERP process, not an entire department.', html: `
        <fieldset class="option-list"><legend class="sr-only">Choose your use case</legend>
          <label class="option-card"><input type="radio" name="use-case" value="own"><span><span class="option-label">OPTION A</span><strong>Your own use case</strong><span>Pick a real process from your work.</span></span></label>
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
        <p class="muted">Up next: <a class="text-button" href="#cowork/overview">Get Started Inside Cowork &#8594;</a> Try prompts for this use case in Activity 2. A separate scoring exercise is not included in this workshop yet.</p>` },
    ],
  },
  cowork: {
    title: 'Get Started Inside Cowork',
    label: 'Activity 2',
    chapters: [
      { id: 'overview', title: 'Before you begin', time: '1 min read', eyebrow: 'ERP / FINANCE AND OPERATIONS', heading: 'Put your ERP idea to work.', intro: 'Connect Cowork to Finance & Operations, try a simple lookup, then explore the scenario you shaped in Activity 1.', html: `
        <div class="outcome-card"><span class="small-icon" aria-hidden="true">&#10003;</span><div><h2>Your outcome</h2><p>A working ERP connection, prompts for your use case, and a reusable skill tested in a new chat.</p></div></div>
        <h2>Five short steps</h2>
        <div class="agenda">
          <div><span class="step-badge">01</span><div><h3>Open Cowork</h3><p>Use the web or desktop app and the right account.</p></div></div>
          <div><span class="step-badge">02</span><div><h3>Connect F&O</h3><p>Enable the ERP plugin and choose your environment.</p></div></div>
          <div><span class="step-badge">03</span><div><h3>Try a test prompt</h3><p>Look up open purchase orders.</p></div></div>
          <div><span class="step-badge">04</span><div><h3>Explore your scenario</h3><p>Build and refine prompts from Activity 1.</p></div></div>
          <div><span class="step-badge">05</span><div><h3>Create and test a skill</h3><p>Turn your process into a reusable skill, then test it in a new chat.</p></div></div>
        </div>
        <aside class="notice"><strong>Before you start</strong> You need Cowork access, a qualifying Dynamics 365 license, and access to a supported F&O environment with the right security roles. Your administrator must have enabled the ERP plugin and configured billing and Copilot Credits. Use workshop or approved test data.</aside>
        <p class="muted">Based on <a class="text-button" href="https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/copilot/use-copilot-cowork-erp" target="_blank" rel="noopener noreferrer">Microsoft Learn: Use Copilot Cowork with Dynamics 365 ERP &#8599;</a></p>` },
      { id: 'open', title: 'Open Cowork', time: '2 minutes', eyebrow: 'STEP 01 / GET READY', heading: 'Open Cowork with the right account.', intro: 'Use your own enabled environment, or follow the optional workshop setup below first.', html: `
        <ol>
          <li>Go to <a class="text-button" href="https://aka.ms/cowork" target="_blank" rel="noopener noreferrer">aka.ms/cowork &#8599;</a> or open the Copilot Cowork desktop app. If the web landing page appears, select <strong>Try Cowork</strong>.</li>
          <li>Sign in with the account that has access to the F&O environment you will use.</li>
        </ol>
        <details class="notice"><summary><strong>Optional: connect to the workshop tenant</strong></summary>
          <ol>
            <li>Open <a class="text-button" href="https://aka.ms/ppac" target="_blank" rel="noopener noreferrer">aka.ms/ppac &#8599;</a> in an incognito or private browser window and sign in with the workshop account provided by your facilitator.</li>
            <li>Follow the sign-in prompts to set up multifactor authentication (MFA), if required, and complete sign-in.</li>
            <li>In the Power Platform admin center, check the environments you can access. Confirm which F&O environment is assigned to your user against the facilitator's assignment list; note its name or URL. If the assignment is unclear or you cannot see it, ask your facilitator.</li>
            <li>In the same incognito or InPrivate browser window, open <a class="text-button" href="https://aka.ms/cowork" target="_blank" rel="noopener noreferrer">aka.ms/cowork &#8599;</a> and open Copilot. Continue to the plugin connection step.</li>
          </ol>
        </details>
        <aside class="notice"><strong>Using your own environment?</strong> Skip the workshop tenant setup. Use your own account, environment, vendor number, and legal entity throughout this lab.</aside>` },
      { id: 'connect', title: 'Connect the F&O plugin', time: '3 minutes', eyebrow: 'STEP 02 / CONNECT', heading: 'Give Cowork access to your ERP.', intro: 'The Dynamics 365 ERP apps plugin connects Cowork to your Finance & Operations environment.', html: `
        <ol>
          <li>Open <strong>Plugins</strong> in Cowork and toggle on <strong>Dynamics 365 ERP apps</strong>. Confirm you are in the <strong>Cowork plugin setup</strong>, not the chat.<img class="lab-screenshot" src="./assets/cowork-erp-plugin.png" alt="Dynamics 365 ERP apps plugin with a red arrow pointing to the toggle in the top-right corner." width="1189" height="367"></li>
          <li>Go back to <strong>Plugins</strong>. On the <strong>Cowork</strong> tab, select <strong>Manage all</strong>, search for <strong>ERP</strong>, and select the <strong>Configure environment</strong> cog next to <strong>Dynamics 365 ERP apps</strong>.<img class="lab-screenshot" src="./assets/cowork-erp-plugin-configure.png" alt="Plugins filtered on ERP, showing the Configure environment cog wheel next to Dynamics 365 ERP apps." width="1224" height="307"></li>
          <li>Choose your assigned F&O environment from the dropdown, then select <strong>Done</strong>. For the workshop, use the environment you confirmed in the Power Platform admin center.<img class="lab-screenshot" src="./assets/cowork-erp-environment.png" alt="Dynamics 365 ERP apps dialog with an environment dropdown and a Done button." width="501" height="253"></li>
        </ol>
        <h2>Can't find the plugin or environment?</h2><p>Check your account and tenant first. Ask your facilitator or administrator to confirm plugin availability, environment support, and your access. Cowork can only use data and actions your F&O security roles allow.</p>
        <a class="text-button" href="https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/copilot/enable-copilot-cowork-erp" target="_blank" rel="noopener noreferrer">Prerequisites: Enable the Dynamics 365 ERP apps plugin for Copilot Cowork (Microsoft Learn) &#8599;</a>` },
      { id: 'try', title: 'Try a test prompt', time: '3 minutes', eyebrow: 'STEP 03 / FIRST TASK', heading: 'Start with a simple lookup.', intro: 'Select New and make sure Cowork, not Chat, is selected below the prompt box. With the ERP plugin enabled, send this prompt.', html: `
        <blockquote class="notice">Show me all open purchase orders for vendor 1001 in USMF.</blockquote>
        <p><strong>Using your own environment?</strong> Replace <strong>1001</strong> with your vendor number and <strong>USMF</strong> with your legal entity.</p>
        <h2>Check the result</h2><p>Confirm the vendor, company, and open purchase orders against F&O. No results can be valid: check the vendor and company and whether any open orders exist. For a connection or permission error, return to the previous step or ask your facilitator.</p>
        <h2>Prompt best practices</h2>
        <ul>
          <li><strong>Name the company and records.</strong> Include the legal entity, vendor or document number, and relevant filters.</li>
          <li><strong>Use business terms.</strong> Say "purchase order" or "vendor invoice," as you would in F&O.</li>
          <li><strong>Work in small steps.</strong> Start with a lookup, then ask for analysis or a draft. Specify the output you want.</li>
          <li><strong>Review before approving.</strong> Check proposed changes carefully. Cancel incorrect actions; do not use <strong>Always allow</strong> for this lab.</li>
        </ul>
        <aside class="notice"><strong>Keep this first task read-only.</strong> Verify the answer before moving on. An answer alone is not proof that the data or interpretation is correct.</aside>` },
      { id: 'scenario', title: 'Explore your scenario', time: '10 minutes', eyebrow: 'STEP 04 / MAKE IT YOURS', heading: 'Turn your idea into useful prompts.', intro: 'Use your scenario from Activity 1. Start a new task to keep it separate from the test lookup.', html: `
        <p><a class="text-button" href="#evaluate/describe">Revisit your Activity 1 answers &#8594;</a> Use your outcome, evidence, and intended action to shape a small first task. If you found a gap in Activity 1, use Cowork to investigate that gap rather than automate it.</p>
        <ol>
          <li><strong>Look up:</strong> ask for the ERP records or information needed for your scenario. Name the legal entity and record IDs.</li>
          <li><strong>Reason:</strong> ask Cowork to check for gaps, compare information, or recommend a next step. Review its evidence.</li>
          <li><strong>Draft:</strong> ask for a proposed output. Keep any ERP changes or sending actions subject to your review.</li>
        </ol>
        <h2>A starting pattern</h2>
        <blockquote class="notice">In [legal entity], look up [records] for [your scenario]. Use [approved sources] to check [rules or gaps]. Return [a table, summary, or draft] to help [your intended outcome]. Flag missing information. Do not change records or send anything.</blockquote>
        <p>For invoice drafts, begin by checking an invoice against its purchase order and receipt. For supplier onboarding, begin by checking required information and possible duplicates. Add email or documents only if those sources are available and approved for your task.</p>
        <label class="field-label" for="cowork-prompt">Your scenario prompt</label><textarea id="cowork-prompt" data-answer="cowork-prompt" rows="5" placeholder="In [company], look up..."></textarea>
        <label class="field-label" for="cowork-learning">What worked, and what will you refine?</label><textarea id="cowork-learning" data-answer="cowork-learning" rows="3" placeholder="What did you verify? What needs more context, access, or a smaller step?"></textarea>
        <aside class="notice"><strong>Try, check, refine.</strong> Run your prompt in Cowork, compare the result with your intended outcome, and improve one thing. Stay within approved test data and review every proposed write operation.</aside>
        <p><strong>Keep this Cowork conversation open.</strong> After recording your prompts and notes here, continue to the next chapter. You will turn this existing session into a skill, not start the scenario again.</p>` },
      { id: 'skill', title: 'Create and test a skill', time: '5 minutes', eyebrow: 'STEP 05 / MAKE IT REUSABLE', heading: 'Turn this session into a reusable skill.', intro: '', html: `
        <p>Once you have recorded your scenario prompts and notes in the previous chapter, return to that still-open Cowork conversation. Add this follow-up prompt so Cowork can use the steps and refinements already in the session:</p>
        <blockquote class="notice">Convert the steps that we've worked on into a reusable skill.</blockquote>
        <p>Read Cowork's response. Check that the skill captures your process, required inputs, expected output, and review steps. Follow any instructions to save or enable the skill before testing it.</p>
        <h2>Only after creating the skill: test it in a new chat</h2>
        <ol>
          <li>With the skill saved and available, start a new chat or task inside the already-open Cowork client to test reuse without the original conversation history.</li>
          <li>Send the same <strong>scenario prompt</strong> you used in the previous step, not the prompt that creates the skill. <a class="text-button" href="#cowork/scenario">Revisit your scenario prompt &#8594;</a></li>
          <li>Inspect the response and any skill-use details Cowork shows. Does it use your new skill and follow the process you captured? Compare the result with your expected output and verify ERP facts against F&O.</li>
        </ol>
        <aside class="notice"><strong>A similar answer is not proof of skill use.</strong> If skill use is unclear, ask Cowork which skill it used and inspect any available skill-use details. If it did not use the skill, check that it was saved and enabled, refine its description, and retry in another new chat. Keep using approved test data and review proposed changes before approving them.</aside>
        <div class="export-card"><h2>Take your prompts with you.</h2><p>Download your Activity 1 answers and Activity 2 notes together.</p>
        <p>The lab environment won’t be available after the workshop. Before you leave, take notes or screenshots of any results you want to keep.</p>
        <button class="button button-dark" data-export>Download my answers &#8595;</button></div>` },
    ],
  },
};
