// ===== YOUR WHATSAPP NUMBER (country code + number, digits only, e.g. 919876543210) =====
const WHATSAPP = "919375575727";

// ===== EDIT YOUR TOOLS TICKER, SKILLS AND PROMPTS HERE =====
const TICKER = ["Playwright","JavaScript","Playwright MCP","Jenkins","Git","GitLab","Postman","JMeter","k6","PostgreSQL","JIRA","Confluence","GitHub Copilot","Cursor","Claude Code","DBeaver"];

const SKILLS = {
 "Software Testing": {
  "d": "Core testing practice across web and mobile.",
  "c": [
   "Manual Testing",
   "Functional Testing",
   "Regression Testing",
   "Smoke and Sanity Testing",
   "Exploratory Testing",
   "Integration Testing",
   "End-to-End Testing",
   "Cross-browser Testing",
   "Mobile Testing",
   "User Acceptance Testing"
  ]
 },
 "Automation": {
  "d": "Frameworks and languages for automated testing.",
  "c": [
   "Playwright",
   "JavaScript",
   "Playwright MCP",
   "Stable DOM Locators",
   "XPath and CSS Selectors",
   "Regression Suites",
   "Failure Debugging",
   "Selenium Basics"
  ]
 },
 "API Testing": {
  "d": "Validating services beyond the UI.",
  "c": [
   "Postman",
   "REST APIs",
   "Request and Response Checks",
   "Schema Validation",
   "HTTP Status Codes",
   "Positive and Negative Testing",
   "PostgreSQL Checks"
  ]
 },
 "Performance Testing": {
  "d": "Making sure the product stays fast under load.",
  "c": [
   "JMeter",
   "k6",
   "Load Testing",
   "Stress Testing",
   "Field-operation Scenarios"
  ]
 },
 "CI/CD & DevOps": {
  "d": "Getting tests into the delivery pipeline.",
  "c": [
   "Jenkins",
   "Jenkinsfile Pipelines",
   "Git",
   "GitLab",
   "Regression and Smoke Runs"
  ]
 },
 "Tools & Collaboration": {
  "d": "How work is tracked, versioned and shared.",
  "c": [
   "JIRA",
   "Confluence",
   "Bugzilla",
   "Trello",
   "Teamwork",
   "DBeaver"
  ]
 },
 "Emerging Areas": {
  "d": "Where QA is heading next.",
  "c": [
   "AI in Software Testing",
   "AI Test Case Generation",
   "Playwright MCP",
   "GitHub Copilot",
   "Cursor",
   "Claude",
   "Claude Code",
   "AI Failure Debugging",
   "Test Data Generation"
  ]
 },
 "Working with Teams": {
  "d": "Quality beyond individual test execution.",
  "c": [
   "Agile and Scrum",
   "Requirement Analysis",
   "Client UAT Sessions",
   "Root Cause Analysis",
   "Mentoring Juniors",
   "International Clients"
  ]
 }
};

// Prompt fields: cat, title, desc (one line), tags, text (the prompt itself)
const PROMPTS = [
 {cat:"Test design",title:"Test cases from a user story",desc:"Turn a story and its acceptance criteria into a full test case table.",tags:["test design","requirement analysis"],text:"Act as a senior QA engineer. From the user story and acceptance criteria below, write test cases in a table with ID, title, preconditions, steps, expected result and priority. Include positive, negative, boundary and permission cases.\n\nUser story:\n[paste here]"},
 {cat:"Test design",title:"Edge cases and risks",desc:"Find the boundary, data and failure cases testers often miss.",tags:["edge cases","risk"],text:"List edge cases, data boundaries, concurrency issues and failure scenarios a tester often misses for this feature. Group them by risk level and say why each matters.\n\nFeature:\n[paste here]"},
 {cat:"Requirement analysis",title:"Review a requirement for gaps",desc:"Check a ticket for unclear rules and open questions before testing starts.",tags:["requirement analysis","jira"],text:"Act as a senior QA engineer. Review the requirement below for ambiguity, missing acceptance criteria, unstated rules, dependencies and risky assumptions. List the open questions I should ask the product owner.\n\nRequirement:\n[paste here]"},
 {cat:"Bug reports",title:"Clear bug report",desc:"Turn rough notes into a factual, reproducible bug report.",tags:["bug report","defects"],text:"Turn these rough notes into a bug report with title, environment, steps to reproduce, expected result, actual result, severity and priority. Keep it factual.\n\nNotes:\n[paste here]"},
 {cat:"Bug reports",title:"Root cause analysis",desc:"Get likely causes and the first thing to check from logs and steps.",tags:["root cause","debugging"],text:"Here are the logs, steps and a failing response. Suggest the three most likely root causes, how to confirm each one, and what to check first.\n\nDetails:\n[paste here]"},
 {cat:"Automation",title:"Playwright test from steps",desc:"Convert a scenario into a maintainable Playwright test with a page object.",tags:["playwright","javascript"],text:"Write a Playwright test in JavaScript for these steps. Use role-based and test-id locators, web-first assertions, and no fixed waits. Put page actions in a page object.\n\nSteps:\n[paste here]"},
 {cat:"Automation",title:"Fix a flaky test",desc:"Review an unstable test for timing, locator and data problems.",tags:["flaky tests","playwright"],text:"This Playwright test fails intermittently. Review it for timing, locator and data problems, then give a corrected version and explain each change.\n\nTest code and error:\n[paste here]"},
 {cat:"Automation",title:"Decide what to automate",desc:"Pick which manual test cases are worth automating, and in what order.",tags:["automation strategy","test planning"],text:"You are an automation strategist. Evaluate the manual test cases below and decide which should be automated. Rank them by value and effort, and explain why the rest should stay manual.\n\nManual test cases:\n[paste here]"},
 {cat:"API testing",title:"API test checklist",desc:"Cover status codes, schema, auth and errors for any endpoint.",tags:["api testing","postman"],text:"Create an API test checklist for this endpoint covering status codes, schema, validation, auth, rate limits, idempotency and error messages. Add sample Postman assertions.\n\nEndpoint and sample response:\n[paste here]"},
 {cat:"API testing",title:"Review API response validation",desc:"Check whether your current assertions are strong enough.",tags:["api testing","assertions"],text:"Act as a senior API tester. Review how this API response is validated. List weak or missing assertions on status, schema, data types, business rules and error handling, and write stronger Postman tests.\n\nResponse and current tests:\n[paste here]"},
 {cat:"Performance",title:"Load test scenario",desc:"Design a k6 load test with stages, thresholds and metrics.",tags:["k6","performance"],text:"Design a k6 load test for this flow. Give the user journey, ramp-up stages, thresholds for response time and error rate, and the metrics to report.\n\nFlow and expected traffic:\n[paste here]"},
 {cat:"CI/CD",title:"Jenkins pipeline for Playwright",desc:"Generate a Jenkinsfile that runs tests and publishes the report.",tags:["jenkins","ci/cd"],text:"Act as a CI/CD engineer. Write a declarative Jenkinsfile that checks out the repo, installs dependencies, runs Playwright tests in parallel, archives the HTML report and sends a summary on failure. Explain each stage.\n\nProject details:\n[paste here]"}
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $ = id => document.getElementById(id);

const ticker = $("ticker");
if (ticker) ticker.innerHTML = '<div class="track">' + [...TICKER, ...TICKER].map(t => `<span>${esc(t)}</span>`).join("") + "</div>";

const tabs = $("tabs");
if (tabs) {
  const names = Object.keys(SKILLS), panel = $("panel");
  const show = n => {
    tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.n === n));
    panel.innerHTML = `<h3>${esc(n)}</h3><p class="lead" style="margin:6px 0 0;font-size:1rem">${esc(SKILLS[n].d)}</p><div class="chips">${SKILLS[n].c.map(s => `<span>${esc(s)}</span>`).join("")}</div>`;
  };
  tabs.innerHTML = names.map(n => `<button data-n="${esc(n)}">${esc(n)}<em>${String(SKILLS[n].c.length).padStart(2, "0")}</em></button>`).join("");
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(b.dataset.n); });
  show(names[0]);
}

// ----- prompt cards (home preview and library page) -----
const COPY_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
const pcard = p => `<article class="card pc"><span class="tag">${esc(p.cat)}</span><h3>${esc(p.title)}</h3><p class="desc">${esc(p.desc)}</p>
<div class="tmini"><div class="dots"><i></i><i></i><i></i></div><pre>${esc(p.text)}</pre></div>
<div class="hashes">${p.tags.map(t => `<span>#${esc(t)}</span>`).join("")}</div>
<div class="actions"><button class="btn sm copy" data-act="copy" data-i="${p.i}">${COPY_SVG}Copy prompt</button><button class="lk" data-act="more" aria-expanded="false">View details ↗</button></div></article>`;

const promptClicks = e => {
  const b = e.target.closest("button[data-act]");
  if (!b) return;
  if (b.dataset.act === "copy") {
    navigator.clipboard.writeText(PROMPTS[b.dataset.i].text).then(() => {
      b.lastChild.textContent = "Copied";
      setTimeout(() => b.lastChild.textContent = "Copy prompt", 1500);
    });
  } else {
    const card = b.closest(".pc"), open = card.classList.toggle("open");
    b.setAttribute("aria-expanded", open);
    b.textContent = open ? "Hide details" : "View details ↗";
  }
};

const prev = $("promptPreview");
if (prev) {
  prev.innerHTML = [0, 3, 5].map(i => pcard({...PROMPTS[i], i})).join("");
  prev.addEventListener("click", promptClicks);
}

const box = $("prompts");
if (box) {
  const q = $("q"), cat = $("cat"), tagBox = $("tags"), count = $("count");
  const cats = [...new Set(PROMPTS.map(p => p.cat))];
  const tags = [...new Set(PROMPTS.flatMap(p => p.tags))].sort();
  let tag = "";
  cat.innerHTML = `<option value="">All categories (${cats.length})</option>` + cats.map(c => `<option>${esc(c)}</option>`).join("");
  const render = () => {
    const term = q.value.toLowerCase();
    const list = PROMPTS.map((p, i) => ({...p, i})).filter(p =>
      (!cat.value || p.cat === cat.value) && (!tag || p.tags.includes(tag)) &&
      (p.title + p.desc + p.text + p.tags.join(" ")).toLowerCase().includes(term));
    count.textContent = `Showing ${list.length} of ${PROMPTS.length} prompts`;
    tagBox.innerHTML = '<span class="hint">Tags:</span>' + tags.map(t => `<button data-t="${esc(t)}" aria-pressed="${t === tag}">#${esc(t)}</button>`).join("");
    box.innerHTML = list.length ? list.map(pcard).join("") : '<p class="lead">No prompts match. Clear the search or pick another tag.</p>';
  };
  q.addEventListener("input", render);
  cat.addEventListener("change", render);
  tagBox.addEventListener("click", e => { const b = e.target.closest("button[data-t]"); if (b) { tag = tag === b.dataset.t ? "" : b.dataset.t; render(); } });
  box.addEventListener("click", promptClicks);
  render();
}

document.querySelectorAll("a.wa").forEach(a => {
  if (/^\d{10,15}$/.test(WHATSAPP)) {
    a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hi Hemanshu, I found your portfolio and would like to connect.");
    a.hidden = false;
  }
});

const cf = $("cform");
if (cf) cf.addEventListener("submit", async e => {
  e.preventDefault();
  const status = $("cstatus"), btn = cf.querySelector("button");
  btn.disabled = true;
  status.textContent = "Sending...";
  try {
    const r = await fetch(cf.action, {method: "POST", body: new FormData(cf), headers: {Accept: "application/json"}});
    if (!r.ok) throw new Error("failed");
    cf.reset();
    status.textContent = "Thank you. Your message has been sent, and I will get back to you soon.";
  } catch (err) {
    status.textContent = "Sorry, the message could not be sent. Please email hemanshuvala@gmail.com directly.";
  }
  btn.disabled = false;
});
