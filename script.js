// ============================================================
// EDIT THIS LIST to update your cards. Each time you finish an
// artifact, fill in its `link`, `reflection`, and set
// `status` to "Complete".
// ============================================================
const artifacts = [
  {
    number: 1,
    title: "Your Portfolio",
    status: "Complete",
    summary: "This very site: a front-end portfolio built with an AI chat assistant.",
    what:
      "A small static portfolio site (HTML, CSS, JavaScript only) with a card for each of the five course artifacts. It is also how I hand in every artifact this quarter.",
    idea: "A clean, dark, blue-accented site that grows as the quarter goes on.",
    link: "https://waleid23.github.io/portfolio/",
    reflection:
      "I used Claude to build this site by describing the look I wanted: dark background, blue accents, five clickable cards, and an about-me section. The first version worked well, but I had to edit the placeholder text myself and fix the about-me wording, which repeated itself after I filled it in. I learned that being specific about the layout and what each card should contain gets a much better first result, and that I still need to read the output closely instead of trusting it.",
  },
  {
    number: 2,
    title: "Calorie Tracker",
    status: "Complete",
    summary: "A Python command-line tool for logging foods and totaling daily calories.",
    what:
      "A small Python command-line tool, built with Claude Code, that logs the foods I eat and adds up my calories for the day. My food data stays on my computer and out of GitHub.",
    idea: "A quick way to track daily calories from the terminal without needing an app.",
    link: "https://github.com/Waleid23/calorie-tracker",
    reflection:
      "This was my first time using Claude Code instead of a web chat. It built a small Python command-line tool that logs foods and adds up my calories for the day. My first message got cut off, but Claude guessed what I meant correctly, which showed me why it's worth reading what the agent did instead of assuming. I tested it myself by adding two foods and checking that the total came out to 555. I kept my food data out of GitHub with a .gitignore file. When auto mode blocked the push, I learned the difference between git on my computer and GitHub online, and I ran git push myself. I also got confused about which terminal I was using with Claude Code, but I figured it out and fixed it.",
  },
  {
    number: 3,
    title: "Calorie Tracker + Claude Estimates",
    status: "Complete",
    summary: "My calorie tracker, extended so Claude estimates calories when I don't enter a number.",
    what:
      "An extension of my Python calorie tracker. When I log a food without a calorie number, Claude estimates it. The model only replies with a number, and my code checks that it's a whole number from 1 to 5000 before saving it.",
    idea: "Make logging faster by letting AI fill in calories I don't know, while my code still checks the answer.",
    link: "https://github.com/Waleid23/calorie-tracker",
    reflection:
      "I extended my calorie tracker so Claude estimates calories when I don't enter a number. The model only replies with a number, and my code checks it's a whole number from 1 to 5000 before saving. I tested a can of Coke and it estimated 140, which matched the label. I learned that keeping the model's job small makes it easier to tell whether a problem came from the model or my code.",
  },
  {
    number: 4,
    title: "Grade Calculator",
    status: "Complete",
    summary: "A team-built tool that shows what score you need on your next exam to reach your goal grade.",
    what:
      "A grade calculator we built for a friend. You enter how the class is graded and your scores so far, and it tells you what you need on the next exam to reach your goal grade. Team: Waleid Sami and Zakariya.",
    idea: "Help a friend know exactly what they need on their next exam instead of guessing.",
    link: "https://github.com/Waleid23/grade-calculator",
    reflection:
      "Zakariya and I built a grade calculator for a friend that shows what score they need on their next exam to reach their goal grade. I asked them how their class is graded first, and their answers decided the features, like dropping the lowest quiz and the late homework penalty. We kept their answers in the repository so both of our agents worked from the same plan, and we used branches and pull requests to combine our work. Our friend tried it and loved it.",
  },
  {
    number: 5,
    title: "Sorz",
    status: "Complete",
    summary: "A subscription tracker that splits the cost of shared plans between people.",
    what:
      "A subscription tracker web app that splits the cost of shared plans, like family or group subscriptions, between people. A solo 5-week moonshot project, with show and tell on Dec 7. Built with Next.js, Supabase, and Vercel.",
    idea: "Make shared subscriptions easy to split, so everyone on a family or group plan knows what they owe.",
    link: [
      "https://sorz-eight.vercel.app",
      "https://github.com/Waleid23/sorz",
      "https://github.com/Waleid23/sorz/blob/main/demo/sorz-demo.mp4",
    ],
    reflection:
      "I built Sorz on my own over five weeks: a phone-first app that tracks subscriptions and free trials, shows monthly and yearly spending and what renews next, and splits shared plans with friends so everyone knows what they owe. Writing the plan first (PLAN.md) kept each week focused, and when time got tight I cut reminder emails, because the point of the app is to check it yourself. Row-level security in the database means each person only ever sees their own data, and a repeatable test proves it, alongside 203 automated tests for the date and money math. Testing with a real email found a confusing confirmation message that I then fixed, and at the end I made it installable on a phone with offline support and automatic checks on GitHub. I learned that small, tested steps and real-world testing catch problems a plan can't.",
  },
  {
    // An extra project outside the five course artifacts.
    extra: true,
    title: "Hoopists",
    status: "Complete",
    summary: "An NBA trivia game: rank five real seasons by a stat, one player at a time.",
    what:
      "A basketball knowledge game and stats site. You're dealt five real NBA seasons since 1985, one at a time, and one stat like points per game, and you tap where each player ranks from 1 to 5. Knowing a player's career isn't enough; you have to know that season. It also has career stats for every NBA, ABA and BAA player since 1946-47 and side-by-side comparisons. Built with Next.js, TypeScript and Tailwind, with a Python data pipeline into SQLite, deployed on Vercel.",
    idea: "Turn an old Streamlit stats project into a real, fun game that I can demo from a link.",
    link: ["https://hoopists.vercel.app", "https://github.com/Waleid23/hoopists-app"],
    reflection:
      "I rebuilt an old Streamlit project of mine from scratch with Claude Code. The original called the NBA's stats site live, which turned out to block automated requests, so I switched to a public dataset and wrote a Python pipeline that cleans it into a database. That fixed a real bug along the way: players traded mid-season were being counted twice. The game's rounds are built and scored on the server so the answers never reach the browser, and 76 automated tests cover the data cleaning and the game rules. I went through several rounds of design mockups before picking the navy-and-gold, one-player-at-a-time layout, and changed the scoring when I noticed it didn't match what players expected to see. I learned that most of the work in a data project is getting the data right, and that testing my own app like a player catches things the code tests don't.",
  },
];

// ---------- Render cards ----------
const grid = document.getElementById("card-grid");

artifacts.forEach((a, i) => {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.innerHTML = `
    <span class="num">${a.extra ? "EXTRA ARTIFACT" : `ARTIFACT ${String(a.number).padStart(2, "0")}`}</span>
    <h3></h3>
    <span class="status ${a.status === "Complete" ? "done" : ""}"></span>
    <p></p>
    <span class="more">View details &rarr;</span>
  `;
  card.querySelector("h3").textContent = a.title;
  card.querySelector(".status").textContent = a.status;
  card.querySelector("p").textContent = a.summary;
  card.addEventListener("click", () => openModal(i));
  grid.appendChild(card);
});

// ---------- Modal ----------
const modal = document.getElementById("modal");

function setText(id, text, emptyMsg) {
  const el = document.getElementById(id);
  el.textContent = text || emptyMsg;
  el.classList.toggle("empty", !text);
}

function openModal(i) {
  const a = artifacts[i];
  document.getElementById("modal-num").textContent = a.extra ? "Extra artifact" : `Artifact ${a.number}`;
  document.getElementById("modal-title").textContent = a.title;
  const status = document.getElementById("modal-status");
  status.textContent = a.status;
  status.className = "status " + (a.status === "Complete" ? "done" : "");

  setText("modal-what", a.what, "Description coming soon.");
  setText("modal-idea", a.idea, "No idea yet.");
  // In-progress artifacts show a progress note in place of the reflection
  const showProgress = !a.reflection && a.progress;
  document.getElementById("modal-reflection-heading").textContent = showProgress ? "Progress so far" : "Reflection";
  setText("modal-reflection", showProgress ? a.progress : a.reflection, "I'll write this once the artifact is finished.");

  const linkEl = document.getElementById("modal-link");
  linkEl.textContent = "";
  linkEl.classList.remove("empty");
  // `link` can be one URL or a list of URLs (e.g. live site + repo)
  const links = [].concat(a.link || []);
  if (links.length) {
    links.forEach((url, j) => {
      if (j > 0) linkEl.appendChild(document.createElement("br"));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.target = "_blank";
      anchor.rel = "noopener";
      anchor.textContent = url;
      linkEl.appendChild(anchor);
    });
  } else {
    linkEl.textContent = "Not available yet.";
    linkEl.classList.add("empty");
  }

  modal.showModal();
}

document.getElementById("modal-close").addEventListener("click", () => modal.close());
// Click on the dark backdrop closes it too
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Tools ----------
// `mono: true` logos are one color and follow the light/dark theme.
const DEVICON = "https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/";
const SIMPLE = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/";
const tools = [
  { name: "HTML", icon: DEVICON + "html5/html5-original.svg" },
  { name: "CSS", icon: DEVICON + "css3/css3-original.svg" },
  { name: "JavaScript", icon: DEVICON + "javascript/javascript-original.svg" },
  { name: "Python", icon: DEVICON + "python/python-original.svg" },
  { name: "Next.js", icon: SIMPLE + "nextdotjs.svg", mono: true },
  { name: "Supabase", icon: DEVICON + "supabase/supabase-original.svg" },
  { name: "Vercel", icon: SIMPLE + "vercel.svg", mono: true },
  { name: "Git", icon: DEVICON + "git/git-original.svg" },
  { name: "GitHub", icon: SIMPLE + "github.svg", mono: true },
  { name: "Claude Code", icon: SIMPLE + "claude.svg", mono: true, color: "#D97757" },
];

const toolList = document.getElementById("tools");
tools.forEach((t) => {
  const li = document.createElement("li");
  let icon;
  if (t.mono) {
    icon = document.createElement("span");
    icon.style.setProperty("--icon", `url("${t.icon}")`);
    if (t.color) icon.style.setProperty("--icon-color", t.color);
    icon.className = "tool-icon mono";
    icon.setAttribute("aria-hidden", "true");
  } else {
    icon = document.createElement("img");
    icon.src = t.icon;
    icon.alt = "";
    icon.className = "tool-icon";
    icon.loading = "lazy";
  }
  li.append(icon, t.name);
  toolList.appendChild(li);
});

// ---------- Theme toggle ----------
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

function syncThemeIcon() {
  const light = root.dataset.theme === "light";
  themeBtn.innerHTML = light ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
  themeBtn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  if (next === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  try { localStorage.setItem("theme", next); } catch (e) {}
  syncThemeIcon();
});
syncThemeIcon();

// ---------- Highlight the nav link for the section on screen ----------
const navLinks = document.querySelectorAll(".nav-links a");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) =>
        link.classList.toggle("active", link.dataset.section === entry.target.id)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section").forEach((s) => sectionObserver.observe(s));

// ---------- Fade sections in as you scroll ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("visible");
        revealObserver.unobserve(el);
        // Once a card has faded in, give it back its normal hover transitions
        if (el.classList.contains("card")) {
          setTimeout(() => {
            el.classList.remove("reveal", "visible");
            el.style.transitionDelay = "";
          }, 1100);
        }
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal, .card").forEach((el, i) => {
  if (el.classList.contains("card")) {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
  }
  revealObserver.observe(el);
});
