// ===== YOUR WHATSAPP NUMBER (country code + number, digits only, e.g. 919876543210) =====
const WHATSAPP = "919375575727";

// ===== EDIT YOUR ARTICLES HERE =====
// Format: {title:"...", date:"Dec 2026", summary:"...", url:"https://..."},
const ARTICLES = [
];

// ===== EDIT YOUR TOOLS TICKER, SKILLS AND PROMPTS HERE =====
const TICKER = ["Playwright","JavaScript","Playwright MCP","Jenkins","Git","GitLab","Postman","JMeter","k6","PostgreSQL","JIRA","Confluence","GitHub Copilot","Cursor","Claude Code","DBeaver"];

const SKILLS = {
 "Testing types":["Functional","Regression","Smoke and sanity","Integration","End-to-end","Exploratory","API","Mobile (Android, iOS)","Cross-browser","UAT","Performance","Security control checks"],
 "Automation":["Playwright","JavaScript","Playwright MCP","Stable DOM-based locators","Regression suites","Failure debugging"],
 "API and data":["Postman","JMeter","k6","PostgreSQL","DBeaver","Load test scripts"],
 "CI/CD":["Jenkins","Jenkinsfile pipelines","Git","GitLab","Regression and smoke runs"],
 "AI-assisted QA":["GitHub Copilot","Cursor","Claude","Claude Code","MCP connectors","Test case generation","Edge case discovery","Bug report drafting","Test data generation"],
 "Tools":["JIRA","Confluence","Bugzilla","Trello","Teamwork"],
 "Collaboration":["Agile and Scrum","Client UAT sessions","Root cause analysis","Mentoring juniors","International clients"]
};

const PROMPTS = [
 {cat:"Test design",title:"Test cases from a user story",text:"Act as a senior QA engineer. From the user story and acceptance criteria below, write test cases in a table with ID, title, preconditions, steps, expected result and priority. Include positive, negative, boundary and permission cases.\n\nUser story:\n[paste here]"},
 {cat:"Test design",title:"Edge cases and risks",text:"List edge cases, data boundaries, concurrency issues and failure scenarios a tester often misses for this feature. Group them by risk level and say why each matters.\n\nFeature:\n[paste here]"},
 {cat:"Bug reports",title:"Clear bug report",text:"Turn these rough notes into a bug report with title, environment, steps to reproduce, expected result, actual result, severity and priority. Keep it factual.\n\nNotes:\n[paste here]"},
 {cat:"Bug reports",title:"Root cause analysis",text:"Here are the logs, steps and a failing response. Suggest the three most likely root causes, how to confirm each one, and what to check first.\n\nDetails:\n[paste here]"},
 {cat:"Automation",title:"Playwright test from steps",text:"Write a Playwright test in JavaScript for these steps. Use role-based and test-id locators, web-first assertions, and no fixed waits. Put page actions in a page object.\n\nSteps:\n[paste here]"},
 {cat:"Automation",title:"Fix a flaky test",text:"This Playwright test fails intermittently. Review it for timing, locator and data problems, then give a corrected version and explain each change.\n\nTest code and error:\n[paste here]"},
 {cat:"API testing",title:"API test checklist",text:"Create an API test checklist for this endpoint covering status codes, schema, validation, auth, rate limits, idempotency and error messages. Add sample Postman assertions.\n\nEndpoint and sample response:\n[paste here]"},
 {cat:"Performance",title:"Load test scenario",text:"Design a k6 load test for this flow. Give the user journey, ramp-up stages, thresholds for response time and error rate, and the metrics to report.\n\nFlow and expected traffic:\n[paste here]"},
 {cat:"Test data",title:"Realistic test data",text:"Generate 20 rows of realistic test data as CSV for these fields. Include valid values, boundary values and a few invalid ones, and mark which rows are invalid.\n\nFields:\n[paste here]"}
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
    panel.innerHTML = `<h3>${esc(n)}</h3><div class="chips">${SKILLS[n].map(s => `<span>${esc(s)}</span>`).join("")}</div>`;
  };
  tabs.innerHTML = names.map(n => `<button data-n="${esc(n)}">${esc(n)}<em>${String(SKILLS[n].length).padStart(2, "0")}</em></button>`).join("");
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(b.dataset.n); });
  show(names[0]);
}

const artBox = $("articles");
if (artBox) {
  artBox.innerHTML = ARTICLES.length ? ARTICLES.map(a =>
    `<article class="card pcard"><span class="tag">${esc(a.date)}</span><h3><a href="${esc(a.url)}">${esc(a.title)}</a></h3><p>${esc(a.summary)}</p></article>`
  ).join("") : '<p class="lead">No articles yet. Add your first one to the ARTICLES list in app.js.</p>';
}

const card = (p, full) => `<article class="card pcard${full ? " full" : ""}"><span class="tag">${esc(p.cat)}</span><h3>${esc(p.title)}</h3><pre>${esc(p.text)}</pre><button class="btn ghost sm" data-i="${p.i}">Copy prompt</button></article>`;
const copyHandler = e => {
  const b = e.target.closest("button[data-i]");
  if (!b) return;
  navigator.clipboard.writeText(PROMPTS[b.dataset.i].text).then(() => {
    b.textContent = "Copied";
    setTimeout(() => b.textContent = "Copy prompt", 1500);
  });
};

const prev = $("promptPreview");
if (prev) {
  prev.innerHTML = [0, 2, 4].map(i => card({...PROMPTS[i], i}, false)).join("");
  prev.addEventListener("click", copyHandler);
}

const box = $("prompts");
if (box) {
  const q = $("q"), cat = $("cat");
  [...new Set(PROMPTS.map(p => p.cat))].forEach(c => cat.add(new Option(c, c)));
  const render = () => {
    const term = q.value.toLowerCase();
    const list = PROMPTS.map((p, i) => ({...p, i})).filter(p =>
      (!cat.value || p.cat === cat.value) && (p.title + p.text).toLowerCase().includes(term));
    box.innerHTML = list.length ? list.map(p => card(p, true)).join("") : '<p class="lead">No prompts match. Clear the search or pick another category.</p>';
  };
  q.addEventListener("input", render);
  cat.addEventListener("change", render);
  box.addEventListener("click", copyHandler);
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
