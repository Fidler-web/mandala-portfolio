/* =========================================================
   SHARED FILE FOR EVERY PAGE
   - Edit `pages` to change the menu on all pages at once.
   - Edit `projects` and `learningLog` to update the Projects page.
   - `area` is the colour group: support, data, office or web.
   ========================================================= */

const pages = [
  { file: "index.html", label: "Home" },
  { file: "about.html", label: "About" },
  { file: "experience.html", label: "Experience" },
  { file: "projects.html", label: "Projects" },
  { file: "ai-builder.html", label: "AI builder" },
  { file: "services.html", label: "Services" },
  { file: "contact.html", label: "Contact" }
];

const projects = [
  {
    title: "Fitness guidance system", area: "web", status: "In progress",
    text: "My final-year project. It guides beginners and experienced gym-goers through workouts they can do at home or in the gym.",
    tags: ["Final-year project", "Web system"], link: ""
  },
  {
    title: "LockIn", area: "web", status: "In progress",
    text: "A flashcard trainer that shows a card again just before you would forget it. Plain HTML, CSS and JavaScript, built with AI help. There is also a simpler version made in Jotform.",
    tags: ["Vibe coding", "JavaScript"], link: ""
  },
  {
    title: "Interactive web page", area: "web", status: "Live",
    text: "A one-page site with an envelope that opens, a days counter and animated sections. Edited in VS Code and published on GitHub Pages.",
    tags: ["Vibe coding", "GitHub Pages"], link: ""
  },
  {
    title: "Nia, the campus assistant", area: "data", status: "Built",
    text: "An AI agent in Jotform that answers questions about campus. I wrote its instructions and tested it with real questions.",
    tags: ["Prompt writing", "AI agent"], link: ""
  },
  {
    title: "Bike rental and sales system", area: "support", status: "Proposal",
    text: "I spent three visits over two weeks at a bike business near JKUAT and interviewed the owner, the attendants and four customers. Money was being lost through forgotten M-Pesa payments and repair jobs nobody wrote down, not through theft or prices. My proposal starts with a simple payment log.",
    tags: ["Fieldwork", "Process mapping"], link: ""
  },
  {
    title: "Generative AI in higher education", area: "data", status: "Proposal",
    text: "A research proposal on what makes lecturers and students at JKUAT adopt or avoid generative AI in their learning systems.",
    tags: ["Research", "AI"], link: ""
  }
];

const learningLog = [
  { date: "2026-11-27", text: "Picked LockIn as my first small system and planned how cards are stored and scheduled." },
  { date: "2026-11-28", text: "Made a simpler LockIn in Jotform and started practising usability testing." },
  { date: "2026-12-04", text: "Built an interactive web page, previewed it with Live Server and published it on GitHub Pages." },
  { date: "2026-12-04", text: "Built Nia, a Jotform AI agent that answers campus questions." },
  { date: "2026-12-06", text: "Rebuilt this portfolio as separate pages with shared HTML, CSS and JavaScript files." }
];

/* ---------------- shared header and footer ---------------- */

const current = location.pathname.split("/").pop() || "index.html";

const header = document.getElementById("site-header");
if (header) {
  header.className = "site-header";
  const links = pages.map(function (p) {
    const here = p.file === current ? ' aria-current="page"' : "";
    return '<a href="' + p.file + '"' + here + ">" + p.label + "</a>";
  }).join("");
  header.innerHTML =
    '<div class="wrap header-inner"><a class="brand" href="index.html">Fidler Mandala</a>' +
    '<nav aria-label="Main">' + links + "</nav></div>";
}

const footer = document.getElementById("site-footer");
if (footer) {
  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="wrap"><p>&copy; ' + new Date().getFullYear() +
    ' Fidler Macsabwa Mandala. Email: <a href="mailto:fmacsabwa@gmail.com">fmacsabwa@gmail.com</a></p></div>';
}

/* ---------------- projects page ---------------- */

const statusClass = { "Live": "live", "Built": "live", "In progress": "progress", "Proposal": "proposal" };
const projectGrid = document.getElementById("project-grid");

if (projectGrid) {
  projects.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "project " + p.area;

    const top = document.createElement("div");
    top.className = "project-top";
    const title = document.createElement("h3");
    title.textContent = p.title;
    const chip = document.createElement("span");
    chip.className = "chip " + (statusClass[p.status] || "proposal");
    chip.textContent = p.status;
    top.append(title, chip);

    const text = document.createElement("p");
    text.textContent = p.text;

    const tags = document.createElement("ul");
    tags.className = "tags";
    p.tags.forEach(function (t) {
      const li = document.createElement("li");
      li.textContent = t;
      tags.appendChild(li);
    });

    card.append(top, text, tags);

    if (p.link) {
      const a = document.createElement("a");
      a.href = p.link;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "View project";
      card.appendChild(a);
    }
    projectGrid.appendChild(card);
  });
}

/* ---------------- learning log (newest first) ---------------- */

const logList = document.getElementById("log-list");

if (logList) {
  learningLog.slice()
    .sort(function (a, b) { return b.date.localeCompare(a.date); })
    .forEach(function (entry) {
      const li = document.createElement("li");
      const time = document.createElement("time");
      time.dateTime = entry.date;
      time.textContent = new Date(entry.date + "T00:00:00").toLocaleDateString("en-GB", {
        day: "numeric", month: "short", year: "numeric"
      });
      const p = document.createElement("p");
      p.textContent = entry.text;
      li.append(time, p);
      logList.appendChild(li);
    });
}
