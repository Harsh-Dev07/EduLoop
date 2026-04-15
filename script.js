// script.js
(function () {
  const themes = ["dark", "glass", "light"];

  function setTheme(theme) {
    const safeTheme = themes.includes(theme) ? theme : "dark";
    document.documentElement.setAttribute("data-theme", safeTheme);
    localStorage.setItem("eduloop-theme", safeTheme);
    updateThemeButtons(safeTheme);
  }

  function updateThemeButtons(theme) {
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const label = btn.querySelector(".pill-text");
      if (label) label.textContent = theme.charAt(0).toUpperCase() + theme.slice(1);
    });
  }

  function cycleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = themes[(themes.indexOf(current) + 1) % themes.length];
    setTheme(next);
  }

  function applySavedTheme() {
    const saved = localStorage.getItem("eduloop-theme");
    setTheme(saved || document.documentElement.getAttribute("data-theme") || "dark");
  }

  function markActiveNav() {
    const page = document.body.dataset.page;
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.nav === page);
    });
  }

  function wireInteractions() {
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", cycleTheme);
    });

    // AI Notes Logic
    const btnGenerate = document.getElementById("btn-generate-ai");
    if (btnGenerate) {
      btnGenerate.addEventListener("click", handleGenerateAI);
    }

    const btnCopy = document.getElementById("btn-copy-ai");
    if (btnCopy) {
      btnCopy.addEventListener("click", () => {
        const text = document.getElementById("ai-result-content").innerText;
        navigator.clipboard.writeText(text).then(() => {
          const original = btnCopy.textContent;
          btnCopy.textContent = "Copied!";
          setTimeout(() => btnCopy.textContent = original, 2000);
        });
      });
    }

    const btnSave = document.getElementById("btn-save-ai");
    if (btnSave) {
      btnSave.addEventListener("click", () => {
        const original = btnSave.textContent;
        btnSave.textContent = "Saved ✓";
        btnSave.classList.add("ghost-btn");
        btnSave.classList.remove("cta-btn");
        setTimeout(() => {
          btnSave.textContent = original;
          btnSave.classList.remove("ghost-btn");
          btnSave.classList.add("cta-btn");
        }, 2000);
      });
    }

    // AI Teacher Logic
    const btnGenerateTeacher = document.getElementById("btn-generate-ai-teacher");
    if (btnGenerateTeacher) {
      btnGenerateTeacher.addEventListener("click", handleGenerateAITeacher);
    }
  }

  function handleGenerateAI() {
    const input = document.getElementById("ai-prompt").value.trim();
    if (!input) return;

    const btn = document.getElementById("btn-generate-ai");
    const loadingSection = document.getElementById("ai-loading");
    const resultSection = document.getElementById("ai-result-section");
    const resultContent = document.getElementById("ai-result-content");

    // Disable button, show loading
    btn.disabled = true;
    btn.textContent = "Generating...";
    resultSection.style.display = "none";
    loadingSection.style.display = "block";

    // Simulate API Call latency (2 seconds)
    setTimeout(() => {
      loadingSection.style.display = "none";
      
      // Formatting the mock result
      resultContent.innerHTML = `
        <h2>Notes on: ${input}</h2>
        <p>Here is a structured overview based on your prompt.</p>
        
        <h3>Key Points</h3>
        <ul>
          <li><strong>Definition:</strong> Understand the core concept underlying standard models.</li>
          <li><strong>Context:</strong> It often appears in scenarios involving analysis or historical review.</li>
          <li><strong>Impact:</strong> Applying these principles results in more efficient problem solving.</li>
        </ul>

        <h3>Explanation</h3>
        <p>The concept implies a structured approach. When we look at standard examples, it's clear that variables need to be controlled to observe real changes. This forms the foundation of the theory.</p>

        <h3>Example</h3>
        <p><em>Consider a scenario where you apply this rule daily. The compound effect significantly simplifies complex tasks over time.</em></p>

        <hr style="border: none; border-top: 1px solid var(--line); margin: 24px 0;">
        <h3>Recommended & Suggestions</h3>
        <p style="margin-bottom:12px; color:var(--muted); font-size:13px;">Based on your note, here are some related resources from our marketplace:</p>
        <div class="stack-list">
          <article class="note-card" style="background: rgba(0,0,0,0.1); box-shadow: none;">
            <div class="note-icon n1" style="width:36px; height:36px; font-size:14px; border-radius:10px;">∞</div>
            <div class="note-main">
              <h3 style="margin:0; font-size:14px;">Advanced Core Concepts</h3>
              <div class="note-sub" style="font-size:11px;">12 pages · Extension Material</div>
            </div>
            <div class="note-side">
              <a href="Notes.html" class="cta-btn tiny">Open</a>
            </div>
          </article>

          <article class="note-card" style="background: rgba(0,0,0,0.1); box-shadow: none;">
            <div class="note-icon n2" style="width:36px; height:36px; font-size:14px; border-radius:10px;">✦</div>
            <div class="note-main">
              <h3 style="margin:0; font-size:14px;">Practice Problems Set</h3>
              <div class="note-sub" style="font-size:11px;">8 pages · Essential Practice</div>
            </div>
            <div class="note-side">
              <div class="badge paid" style="font-size:10px; padding:4px 6px;">₹40</div>
              <a href="Notes.html" class="cta-btn tiny">Buy</a>
            </div>
          </article>
        </div>
      `;

      resultSection.style.display = "block";
      
      btn.disabled = false;
      btn.textContent = "✨ Generate Notes";
    }, 2000);
  }

  function handleGenerateAITeacher() {
    const input = document.getElementById("ai-teacher-prompt").value.trim();
    if (!input) return;

    const btn = document.getElementById("btn-generate-ai-teacher");
    const loadingSection = document.getElementById("ai-teacher-loading");
    const resultSection = document.getElementById("ai-teacher-result-section");

    btn.disabled = true;
    btn.textContent = "Finding Teachers...";
    resultSection.style.display = "none";
    loadingSection.style.display = ""; // falls back to stylesheet display

    setTimeout(() => {
      loadingSection.style.display = "none";
      
      let topic = input.split(' ')[0] || 'your topic';
      if(topic.length < 3) topic = 'the subject';

      const teacher1 = `
        <article class="teacher-card">
          <div class="teacher-top">
            <div class="avatar big" style="background: linear-gradient(135deg,#35c7ff,#39d0ff)">JD</div>
            <div class="teacher-main">
              <h3>John Doe</h3>
              <div class="teacher-sub">Expert in ${topic}</div>
            </div>
            <div class="rating">5.0 ★</div>
          </div>
          <div class="teacher-meta">Experience: Expert · ₹450 / hour · Top Rated</div>
          <p style="font-size:12px; color:var(--muted); margin: 10px 0 0;">An incredibly patient mentor specialized in teaching complex topics to beginners with real-world examples.</p>
          <div class="teacher-bottom">
            <div class="price">From ₹450</div>
            <button class="cta-btn small">View Profile</button>
          </div>
        </article>
      `;

      const teacher2 = `
        <article class="teacher-card">
          <div class="teacher-top">
            <div class="avatar big" style="background: linear-gradient(135deg,#ff7cb2,#ff9b5f)">SR</div>
            <div class="teacher-main">
              <h3>Sarah R.</h3>
              <div class="teacher-sub">Senior Mentor</div>
            </div>
            <div class="rating">4.8 ★</div>
          </div>
          <div class="teacher-meta">Experience: Intermediate · ₹300 / hour · Great for basics</div>
          <p style="font-size:12px; color:var(--muted); margin: 10px 0 0;">Loves making interactive sessions for students to grasp theoretical concepts practically.</p>
          <div class="teacher-bottom">
            <div class="price">From ₹300</div>
            <button class="cta-btn small">View Profile</button>
          </div>
        </article>
      `;

      resultSection.innerHTML = teacher1 + teacher2;
      resultSection.style.display = ""; // fallback to .stack-list (flex/grid)
      
      btn.disabled = false;
      btn.textContent = "✨ Find Teachers";
    }, 2000);
  }

  document.addEventListener("DOMContentLoaded", () => {
    applySavedTheme();
    markActiveNav();
    wireInteractions();
  });
})();