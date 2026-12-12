// ===== EDIT YOUR ARTICLES HERE =====
// Format: {title:"...", date:"Dec 2026", summary:"...", url:"https://..."},
const ARTICLES = [
];

// ===== EDIT YOUR PROMPT LIBRARY HERE =====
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

const artBox = document.getElementById("articles");
if (artBox) {
  artBox.innerHTML = ARTICLES.length ? ARTICLES.map(a =>
    `<article class="item"><h3><a href="${esc(a.url)}">${esc(a.title)}</a></h3><p class="tags">${esc(a.date)}</p><p>${esc(a.summary)}</p></article>`
  ).join("") : "<p>No articles yet. Add your first one in the ARTICLES list in app.js.</p>";
}

const box = document.getElementById("prompts");
if (box) {
  const q = document.getElementById("q"), cat = document.getElementById("cat");
  [...new Set(PROMPTS.map(p => p.cat))].forEach(c => cat.add(new Option(c, c)));
  const render = () => {
    const term = q.value.toLowerCase();
    const list = PROMPTS.map((p, i) => ({...p, i})).filter(p =>
      (!cat.value || p.cat === cat.value) && (p.title + p.text).toLowerCase().includes(term));
    box.innerHTML = list.length ? list.map(p =>
      `<article class="item"><h3>${esc(p.title)}</h3><span class="tags">${esc(p.cat)}</span><pre class="prompt">${esc(p.text)}</pre><button class="btn small" data-i="${p.i}">Copy prompt</button></article>`
    ).join("") : "<p>No prompts match. Clear the search or pick another category.</p>";
  };
  q.addEventListener("input", render);
  cat.addEventListener("change", render);
  box.addEventListener("click", e => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    navigator.clipboard.writeText(PROMPTS[b.dataset.i].text).then(() => {
      b.textContent = "Copied";
      setTimeout(() => b.textContent = "Copy prompt", 1500);
    });
  });
  render();
}
