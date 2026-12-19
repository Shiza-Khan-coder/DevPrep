const T = [
  ["JavaScript", "JS", "Frontend", "#ffd24d", 2],
  ["React", "Rx", "Frontend", "#5ee0ff", 2],
  ["Next.js", "Nx", "Frontend", "#e7ecf5", 3],
  ["HTML", "<>", "Frontend", "#ff8a5c", 1],
  ["CSS", "{}", "Frontend", "#8b7bff", 2],
  ["Node.js", "No", "Backend", "#43d9a0", 2],
  ["Express", "Ex", "Backend", "#9aa7bd", 2],
  ["REST APIs", "⇄", "Backend", "#5ee0ff", 2],
  ["Authentication", "🔑", "Backend", "#ffb454", 3],
  ["MongoDB", "Mg", "Database", "#43d9a0", 2],
  ["Mongoose", "Ms", "Database", "#ff6b7d", 2],
  ["SQL", "Sq", "Database", "#5ee0ff", 2],
  ["DSA", "Ds", "Core", "#8b7bff", 3],
  ["OOP", "Oo", "Core", "#ffb454", 2],
  ["Fundamentals", "Fn", "Core", "#9aa7bd", 1],
  ["Git", "Gt", "Tools", "#ff8a5c", 1],
  ["GitHub", "Gh", "Tools", "#e7ecf5", 1],
];
const B = {
  JavaScript: [
    [
      "What does `typeof null` return?",
      ['"null"', '"object"', '"undefined"', '"number"'],
      1,
      "A long-standing quirk: null was tagged as an object in the first JS engine and the behaviour was kept for compatibility.",
    ],
    [
      "Which statement about `let` and `var` is correct?",
      [
        "`let` is function-scoped",
        "`var` is block-scoped",
        "`let` is block-scoped and sits in the temporal dead zone before declaration",
        "They behave identically in loops",
      ],
      2,
      "`let` is block-scoped and cannot be accessed before its declaration line runs (TDZ). `var` is function-scoped and hoisted as undefined.",
    ],
    [
      "What is a closure?",
      [
        "A function bundled with its lexical environment",
        "A way to hide the DOM",
        "A private class field",
        "A function that returns nothing",
      ],
      0,
      "A closure lets a function keep access to variables from the scope where it was created, even after that scope has finished.",
    ],
    [
      "In what order do these log? `setTimeout(()=>log(1));Promise.resolve().then(()=>log(2));log(3)`",
      ["1,2,3", "3,1,2", "2,3,1", "3,2,1"],
      3,
      "Sync code first (3), then microtasks such as promise callbacks (2), then macrotasks such as timers (1).",
    ],
  ],
  React: [
    [
      "Why must hooks be called at the top level of a component?",
      [
        "For performance only",
        "React relies on call order to match state to hooks between renders",
        "Hooks cannot be used in loops by convention only",
        "They would be garbage collected",
      ],
      1,
      "React stores hook state in an ordered list per component, so the order of calls must be identical on every render.",
    ],
    [
      "What does the dependency array of `useEffect` control?",
      [
        "The render order",
        "When the effect re-runs",
        "Which props are required",
        "Memory allocation",
      ],
      1,
      "The effect re-runs only when a value in the array changes between renders. An empty array runs it once after mount.",
    ],
    [
      "Which is the best use of `useMemo`?",
      [
        "Fetching data",
        "Caching an expensive computed value between renders",
        "Storing mutable refs",
        "Replacing useState",
      ],
      1,
      "useMemo skips recomputation when dependencies are unchanged. It is a performance hint, not a semantic guarantee.",
    ],
    [
      "What is the purpose of the `key` prop in lists?",
      [
        "Styling items",
        "Let React identify items across re-renders",
        "Encrypt data",
        "Sort the list",
      ],
      1,
      "Stable keys let React reorder, add and remove items without remounting or mixing up state.",
    ],
  ],
  "Node.js": [
    [
      "What makes Node.js suited to I/O-heavy workloads?",
      [
        "Multi-threaded JS execution by default",
        "Non-blocking I/O driven by an event loop",
        "Compiled native code",
        "Synchronous file access",
      ],
      1,
      "Node offloads I/O to the system and libuv, and the single JS thread handles callbacks when work completes.",
    ],
    [
      "Which blocks the event loop the most?",
      [
        "await fetch()",
        "fs.readFile (async)",
        "A synchronous CPU-heavy loop",
        "setTimeout",
      ],
      2,
      "Long synchronous computation occupies the only JS thread, so no other callbacks can run until it finishes.",
    ],
    [
      "What does `process.nextTick` do?",
      [
        "Runs after all timers",
        "Queues a callback before the event loop continues to the next phase",
        "Spawns a thread",
        "Exits the process",
      ],
      1,
      "nextTick callbacks run right after the current operation, ahead of promise microtasks and I/O callbacks.",
    ],
  ],
  CSS: [
    [
      "Which has the highest specificity?",
      ["`.card p`", "`#card`", "`div p`", "`p:first-child`"],
      1,
      "An ID selector outweighs classes, attributes and pseudo-classes, which outweigh element selectors.",
    ],
    [
      "What does `display:grid` with `gap` give you?",
      [
        "Floating columns",
        "Two-dimensional layout with spacing between tracks",
        "Absolute positioning",
        "Inline-block flow",
      ],
      1,
      "Grid lays out rows and columns together; gap sets gutters between tracks without margin hacks.",
    ],
    [
      "What is the box-sizing: border-box effect?",
      [
        "Width excludes padding",
        "Width includes padding and border",
        "Removes margins",
        "Enables flexbox",
      ],
      1,
      "With border-box, the declared width includes padding and border, which makes sizing far more predictable.",
    ],
  ],
  MongoDB: [
    [
      "What does an index on a field primarily improve?",
      [
        "Write speed",
        "Query speed on that field",
        "Document size",
        "Backup time",
      ],
      1,
      "Indexes let MongoDB avoid a full collection scan, at the cost of extra storage and slightly slower writes.",
    ],
    [
      "Which operator selects documents where age is at least 18?",
      ["$gte", "$eq", "$in", "$exists"],
      0,
      "{ age: { $gte: 18 } } matches values greater than or equal to 18.",
    ],
    [
      "When should you embed rather than reference related data?",
      [
        "When it is large and unbounded",
        "When it is read together and bounded in size",
        "Never",
        "When it changes constantly and is shared widely",
      ],
      1,
      "Embedding suits data accessed together with a bounded size; reference when it grows without limit or is shared.",
    ],
  ],
  Git: [
    [
      "What does `git rebase main` do on a feature branch?",
      [
        "Deletes main",
        "Replays your commits on top of main",
        "Merges with a merge commit",
        "Resets the working tree",
      ],
      1,
      "Rebase rewrites your branch commits onto the new base, producing a linear history. Avoid it on shared branches.",
    ],
    [
      "Which command undoes the last commit but keeps changes staged?",
      [
        "git reset --hard HEAD~1",
        "git reset --soft HEAD~1",
        "git revert -n",
        "git stash",
      ],
      1,
      "--soft moves HEAD back and leaves the changes in the index; --hard would discard them.",
    ],
    [
      "What does `git stash` do?",
      [
        "Deletes untracked files",
        "Temporarily shelves uncommitted changes",
        "Pushes to remote",
        "Squashes commits",
      ],
      1,
      "Stash saves your working changes on a stack so you can switch context and reapply them later.",
    ],
  ],
};
const ALL = Object.entries(B).flatMap(([t, a]) =>
  a.map((q, i) => ({ t, i, q })),
);
const $ = (s) => document.querySelector(s);
let S = {
  v: "home",
  topic: "JavaScript",
  diff: "Intermediate",
  n: 10,
  run: null,
  fc: { i: 0, flip: 0, t: "JavaScript", st: {} },
  fav: { t: ["JavaScript", "React"], q: [] },
  hist: [
    { t: "React", d: "Intermediate", s: 3, n: 4, when: "2 days ago" },
    { t: "JavaScript", d: "Advanced", s: 2, n: 4, when: "3 days ago" },
    { t: "Node.js", d: "Intermediate", s: 3, n: 3, when: "5 days ago" },
    { t: "Git", d: "Beginner", s: 3, n: 3, when: "6 days ago" },
  ],
  streak: 4,
};
try {
  const x = JSON.parse(localStorage.getItem("devprep") || "null");
  if (x) {
    S.fav = x.fav;
    S.hist = x.hist;
    S.streak = x.streak;
  }
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(
      "devprep",
      JSON.stringify({ fav: S.fav, hist: S.hist, streak: S.streak }),
    );
  } catch (e) {}
};
const NAV = [
  ["home", "⌂", "Home"],
  ["practice", "▶", "Practice"],
  ["topics", "▦", "Topics"],
  ["cards", "◧", "Flashcards"],
  ["progress", "◔", "Progress"],
  ["favs", "★", "Favorites"],
  ["history", "↺", "History"],
];
function pool(t) {
  const p = ALL.filter((x) => x.t === t);
  return p.length ? p : ALL;
}
function toast(m) {
  const e = document.createElement("div");
  e.className = "toast";
  e.textContent = m;
  document.body.append(e);
  setTimeout(() => e.remove(), 1600);
}
function go(v) {
  S.v = v;
  render();
  scrollTo({ top: 0 });
}
function stats() {
  const q = S.hist.reduce((a, h) => a + h.n, 0),
    c = S.hist.reduce((a, h) => a + h.s, 0);
  const best = Math.max(0, ...S.hist.map((h) => Math.round((h.s / h.n) * 100)));
  const by = {};
  S.hist.forEach((h) => {
    by[h.t] = by[h.t] || [0, 0];
    by[h.t][0] += h.s;
    by[h.t][1] += h.n;
  });
  return {
    q,
    c,
    acc: q ? Math.round((c / q) * 100) : 0,
    best,
    by,
    tops: Object.keys(by).length,
  };
}
const star = (t) =>
  `<button class="star ${S.fav.t.includes(t) ? "on" : ""}" data-a="favt" data-t="${t}" aria-label="Favorite ${t}">${S.fav.t.includes(t) ? "★" : "☆"}</button>`;
const lv = (n, c) =>
  `<div class="dots" style="--c:${c}">${[1, 2, 3].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}<span style="margin-left:4px">${["", "Beginner", "Intermediate", "Advanced"][n]}</span></div>`;
const tcard = (x) =>
  `<div class="glass topic lift" data-a="pick" data-t="${x[0]}">${star(x[0])}<div class="ic" style="color:${x[3]};background:${x[3]}18">${x[1]}</div><h3>${x[0]}</h3>${lv(x[4], x[3])}</div>`;
const sel = (id, l, o, v) =>
  `<div class="f"><label>${l}</label><select id="${id}">${o.map((x) => `<option ${x == v ? "selected" : ""}>${x}</option>`).join("")}</select></div>`;
function launcher() {
  return `<div class="launch">${sel(
    "lt",
    "Topic",
    T.map((x) => x[0]),
    S.topic,
  )}${sel("ld", "Difficulty", ["Beginner", "Intermediate", "Advanced"], S.diff)}${sel("ln", "Questions", [5, 10], S.n)}<button class="btn" data-a="start">Start Interview →</button></div>`;
}
function home() {
  const s = stats();
  return `<div class="glass hero"><span class="tag">// interview preparation studio</span><h1>Prepare smarter.<br><em>Answer confidently.</em></h1><p>Topic-based mock interviews, instant explanations and flashcards, tuned to how real technical rounds are asked.</p>${launcher()}</div>
<div class="grid g4" style="margin-top:14px">${[
    [s.q, "Questions answered"],
    [s.acc + "%", "Accuracy"],
    [S.streak + " days", "Current streak"],
    [s.best + "%", "Best score"],
  ]
    .map(
      (x) =>
        `<div class="glass stat"><b>${x[0]}</b><small>${x[1]}</small></div>`,
    )
    .join("")}</div>
<h2>Jump back in</h2><div class="grid g4">${
    S.fav.t
      .map((t) => T.find((x) => x[0] == t))
      .filter(Boolean)
      .slice(0, 4)
      .map(tcard)
      .join("") || '<p class="mu">Star topics to pin them here.</p>'
  }</div>`;
}
function topics() {
  return (
    `<span class="tag">// explorer</span><h1 style="font-size:34px">Topics</h1>` +
    ["Frontend", "Backend", "Database", "Core", "Tools"]
      .map(
        (c) =>
          `<div class="cat">${c}</div><div class="grid g4">${T.filter(
            (x) => x[2] == c,
          )
            .map(tcard)
            .join("")}</div>`,
      )
      .join("")
  );
}
function practice() {
  const r = S.run;
  if (!r)
    return `<span class="tag">// practice</span><h1 style="font-size:34px">Start an interview</h1><div class="glass hero">${launcher()}</div><h2>Pick a topic</h2><div class="grid g4">${T.slice(0, 8).map(tcard).join("")}</div>`;
  if (r.done) return done(r);
  const q = r.qs[r.i],
    p = Math.round(((r.i + (r.ans != null ? 1 : 0)) / r.qs.length) * 100),
    fq = S.fav.q.includes(q.t + q.i);
  return `<div class="qwrap"><div class="qtop"><span class="tag">QUESTION ${String(r.i + 1).padStart(2, "0")} / ${String(r.qs.length).padStart(2, "0")}</span><span class="chip">${q.t} · ${S.diff}</span></div><div class="bar"><i style="width:${p}%"></i></div>
<div class="glass qcard" id="qc"><h3>${q.q[0].replace(/`([^`]+)`/g, '<code class="mono" style="color:var(--a)">$1</code>')}</h3>${q.q[1]
    .map((o, i) => {
      let c = "";
      if (r.ans != null) {
        if (i == q.q[2]) c = "ok";
        else if (i == r.ans) c = "no";
      } else if (r.pre == i) c = "sel";
      return `<button class="opt ${c}" data-a="opt" data-i="${i}"><b>${"ABCD"[i]}</b><span>${o.replace(/`([^`]+)`/g, '<code class="mono">$1</code>')}</span></button>`;
    })
    .join("")}
${r.ans != null ? `<div class="expl ${r.ans == q.q[2] ? "" : "no"}"><b>${r.ans == q.q[2] ? "✓ Correct" : "✕ Incorrect"}</b><div class="mu" style="margin:4px 0">Correct answer: <span style="color:var(--tx)">${"ABCD"[q.q[2]]}. ${q.q[1][q.q[2]].replace(/`/g, "")}</span></div><div>${q.q[3].replace(/`([^`]+)`/g, '<code class="mono">$1</code>')}</div></div>` : ""}
<div class="row" style="justify-content:space-between;margin-top:18px"><button class="btn g" data-a="favq">${fq ? "★ Saved" : "☆ Save question"}</button>${r.ans == null ? `<button class="btn" data-a="submit" ${r.pre == null ? "disabled" : ""}>Submit answer</button>` : `<button class="btn" data-a="next">${r.i + 1 == r.qs.length ? "Finish" : "Next Question →"}</button>`}</div></div></div>`;
}
function done(r) {
  const n = r.qs.length,
    pc = Math.round((r.score / n) * 100),
    by = {};
  r.qs.forEach((q, i) => {
    by[q.t] = by[q.t] || [0, 0];
    by[q.t][1]++;
    if (r.log[i]) by[q.t][0]++;
  });
  const st = Object.keys(by).filter((k) => by[k][0] / by[k][1] >= 0.67),
    wk = Object.keys(by).filter((k) => by[k][0] / by[k][1] < 0.67);
  return `<div class="qwrap"><span class="tag">// session summary</span><h1 style="font-size:34px">Interview Complete</h1><div class="glass qcard"><div class="ring" id="rg"><b>${pc}%</b></div><p style="text-align:center;font-size:20px;margin:16px 0 4px"><b>${r.score} / ${n}</b></p><p class="mu" style="text-align:center;margin:0 0 18px">${pc >= 80 ? "Interview-ready. Keep the streak." : pc >= 50 ? "Solid base. Tighten the gaps below." : "Good start. Review and retry."}</p>
<div class="chips" style="justify-content:center"><span class="chip ok">${r.score} correct</span><span class="chip no">${n - r.score} incorrect</span></div>
<div class="grid g2" style="margin-top:20px"><div><div class="cat" style="margin:0 0 8px">Strong areas</div><div class="chips">${st.map((x) => `<span class="chip ok">${x}</span>`).join("") || '<span class="mu">None yet</span>'}</div></div><div><div class="cat" style="margin:0 0 8px">Topics to practice</div><div class="chips">${wk.map((x) => `<span class="chip no">${x}</span>`).join("") || '<span class="mu">None. Nice.</span>'}</div></div></div>
<div class="row" style="margin-top:24px"><button class="btn" data-a="start">Retry Interview</button><button class="btn g" data-a="go" data-v="progress">View progress</button></div></div></div>`;
}
function cards() {
  const p = pool(S.fc.t);
  const c = p[S.fc.i % p.length],
    k = c.t + c.i,
    st = S.fc.st[k];
  return `<span class="tag">// flashcards</span><h1 style="font-size:34px">Flashcards</h1><div style="max-width:300px">${sel("ft", "Deck", ["JavaScript", "React", "Node.js", "CSS", "MongoDB", "Git"], S.fc.t)}</div>
<div class="fc ${S.fc.flip ? "flip" : ""}" data-a="flip"><div class="fci"><div class="face"><span class="tag">QUESTION · ${(S.fc.i % p.length) + 1}/${p.length}</span><h3>${c.q[0].replace(/`/g, "")}</h3><span class="mu" style="font-size:13px">Tap to reveal</span></div><div class="face back"><span class="tag" style="color:var(--am)">ANSWER</span><h3>${c.q[1][c.q[2]].replace(/`/g, "")}</h3><p class="mu" style="margin:0">${c.q[3].replace(/`/g, "")}</p></div></div></div>
<div class="row"><button class="btn g" data-a="prev">← Prev</button><button class="btn g" data-a="known" style="${st == "k" ? "border-color:var(--ok);color:var(--ok)" : ""}">✓ Known</button><button class="btn g" data-a="rev" style="${st == "r" ? "border-color:var(--am);color:var(--am)" : ""}">⚑ Review</button><button class="btn" data-a="nextc">Next →</button></div>
<p class="mu" style="text-align:center;font-size:13px">${Object.values(S.fc.st).filter((x) => x == "k").length} known · ${Object.values(S.fc.st).filter((x) => x == "r").length} marked for review</p>`;
}
function progress() {
  const s = stats();

  const days = [
    ["M", 3],
    ["T", 5],
    ["W", 2],
    ["T", 8],
    ["F", 4],
    ["S", 0],
    ["S", 6],
  ];

  const maxActivity = Math.max(...days.map((x) => x[1]), 1);

  const bt = Object.entries(s.by)
    .map(([t, [c, n]]) => [t, Math.round((c / n) * 100)])
    .sort((a, b) => b[1] - a[1]);

  return `<span class="tag">// analytics</span><h1 style="font-size:34px">Progress</h1><div class="grid g4">${[
    [s.q, "Questions answered"],
    [s.acc + "%", "Accuracy"],
    [s.best + "%", "Best score"],
    [S.streak + " days", "Current streak"],
    [s.tops + "/" + T.length, "Topics completed"],
  ]
    .map(
      (x) =>
        `<div class="glass stat"><b>${x[0]}</b><small>${x[1]}</small></div>`,
    )
    .join("")}</div>

<div class="grid g2" style="margin-top:14px">

<div class="glass stat">
  <b style="font-size:16px;margin-bottom:12px">Accuracy by topic</b>

  ${bt
    .map(
      (x) =>
        `<div style="margin:10px 0">
          <div style="display:flex;justify-content:space-between;font-size:13px">
            <span>${x[0]}</span>
            <span class="mono mu">${x[1]}%</span>
          </div>
          <div class="bar">
            <i data-w="${x[1]}" style="width:0"></i>
          </div>
        </div>`,
    )
    .join("")}
</div>

<div class="glass stat">

  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
    <b style="font-size:16px">Weekly activity</b>
    <span class="mu" style="font-size:12px">Questions</span>
  </div>

  <div class="cols" style="height:180px;align-items:end;padding-top:18px">

    ${days
      .map(([day, count]) => {
        const height =
          count === 0
            ? 4
            : Math.max(12, Math.round((count / maxActivity) * 125));

        return `
          <div style="
            height:150px;
            display:flex;
            flex-direction:column;
            align-items:center;
            justify-content:flex-end;
            gap:6px;
          ">

            <span style="
              font-size:12px;
              color:var(--tx);
              font-family:'JetBrains Mono',monospace;
              min-height:16px;
            ">${count}</span>

            <i style="
              display:block;
              width:22px;
              height:${height}px;
              border-radius:7px 7px 3px 3px;
              background:linear-gradient(180deg,var(--a),var(--p));
              box-shadow:0 0 14px rgba(94,224,255,.16);
            "></i>

            <span style="
              font-size:12px;
              color:var(--mu);
              height:18px;
            ">${day}</span>

          </div>
        `;
      })
      .join("")}

  </div>

  <div class="cat" style="margin:18px 0 8px">Weak areas</div>

  <div class="chips">
    ${
      bt
        .filter((x) => x[1] < 75)
        .map(
          (x) =>
            `<span class="chip no">${x[0]} ${x[1]}%</span>`,
        )
        .join("") || '<span class="mu">None yet</span>'
    }
  </div>

</div>
</div>

<h2>Recent sessions</h2>${hist(S.hist.slice(0, 4))}`;
}
const hist = (a) =>
  a
    .map((h) => {
      const p = Math.round((h.s / h.n) * 100);
      return `<div class="glass hrow lift"><div><b>${h.t}</b><div class="mu" style="font-size:13px">${h.d} · ${h.when}</div></div><span class="chip ${p >= 70 ? "ok" : "no"}">${h.s}/${h.n} · ${p}%</span></div>`;
    })
    .join("") || '<p class="mu">Nothing yet.</p>';
function favs() {
  const fq = S.fav.q
    .map((k) => ALL.find((x) => x.t + x.i == k))
    .filter(Boolean);
  return `<span class="tag">// saved</span><h1 style="font-size:34px">Favorites</h1><div class="cat">Topics</div><div class="grid g4">${
    S.fav.t
      .map((t) => T.find((x) => x[0] == t))
      .filter(Boolean)
      .map(tcard)
      .join("") || '<p class="mu">Star a topic to save it.</p>'
  }</div><div class="cat">Saved questions</div>${fq.map((x) => `<div class="glass hrow"><div><span class="tag">${x.t}</span><div>${x.q[0].replace(/`/g, "")}</div><div class="mu" style="font-size:13px;margin-top:4px">→ ${x.q[1][x.q[2]].replace(/`/g, "")}</div></div></div>`).join("") || '<p class="mu">Save questions during practice.</p>'}`;
}
function view() {
  return {
    home,
    topics,
    practice,
    cards,
    progress,
    favs,
    history: () =>
      `<span class="tag">// log</span><h1 style="font-size:34px">History</h1>${hist(S.hist)}`,
  }[S.v]();
}
function render() {
  $("#nav").innerHTML =
    `<div class="logo"><i>&gt;_</i>DevPrep</div>` +
    NAV.map(
      (n) =>
        `<button class="nb ${S.v == n[0] ? "on" : ""}" data-a="go" data-v="${n[0]}"><span>${n[1]}</span>${n[2]}</button>`,
    ).join("") +
    `<div class="side-foot"><b style="color:var(--am)">🔥 ${S.streak}-day streak</b><br>Keep it alive today.</div>`;
  $("#main").innerHTML = `<div class="view">${view()}</div>`;
  requestAnimationFrame(() => {
    document
      .querySelectorAll("[data-w]")
      .forEach((e) => (e.style.width = e.dataset.w + "%"));
    document
      .querySelectorAll("[data-h]")
      .forEach((e) => (e.style.height = e.dataset.h + "%"));
    const r = $("#rg");
    if (r) {
      let p = 0,
        t = (S.run.score / S.run.qs.length) * 100;
      const id = setInterval(() => {
        p = Math.min(t, p + 3);
        r.style.setProperty("--p", p);
        if (p >= t) clearInterval(id);
      }, 16);
    }
  });
}
function start() {
  const t = ($("#lt") || {}).value || S.topic;
  S.topic = t;
  S.diff = ($("#ld") || { value: S.diff }).value;
  S.n = +($("#ln") || { value: S.n }).value;
  const p = [...pool(t)].sort(() => Math.random() - 0.5).slice(0, S.n);
  S.run = { qs: p, i: 0, pre: null, ans: null, score: 0, log: [] };
  S.v = "practice";
  render();
  scrollTo({ top: 0 });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const a = b.dataset.a,
    r = S.run;
  if (a == "go") go(b.dataset.v);
  else if (a == "start") {
    e.stopPropagation();
    start();
  } else if (a == "pick") {
    S.topic = b.dataset.t;
    S.fc.t = B[b.dataset.t] ? b.dataset.t : S.fc.t;
    S.run = null;
    go("practice");
  } else if (a == "favt") {
    e.stopPropagation();
    const t = b.dataset.t,
      i = S.fav.t.indexOf(t);
    i < 0 ? S.fav.t.push(t) : S.fav.t.splice(i, 1);
    save();
    toast(i < 0 ? "Added to favorites" : "Removed");
    render();
  } else if (a == "opt" && r.ans == null) {
    r.pre = +b.dataset.i;
    render();
  } else if (a == "submit") {
    const q = r.qs[r.i];
    r.ans = r.pre;
    const ok = r.ans == q.q[2];
    r.log[r.i] = ok;
    if (ok) r.score++;
    render();
  } else if (a == "next") {
    if (r.i + 1 == r.qs.length) {
      r.done = 1;
      S.hist.unshift({
        t: r.qs.every((x) => x.t == r.qs[0].t) ? r.qs[0].t : "Mixed",
        d: S.diff,
        s: r.score,
        n: r.qs.length,
        when: "Just now",
      });
      S.streak = Math.max(S.streak, 1);
      save();
    } else {
      r.i++;
      r.pre = r.ans = null;
    }
    render();
  } else if (a == "favq") {
    const q = r.qs[r.i],
      k = q.t + q.i,
      i = S.fav.q.indexOf(k);
    i < 0 ? S.fav.q.push(k) : S.fav.q.splice(i, 1);
    save();
    render();
  } else if (a == "flip") {
    S.fc.flip = !S.fc.flip;
    render();
  } else if (a == "nextc" || a == "prev") {
    const n = pool(S.fc.t).length;
    S.fc.i = (S.fc.i + (a == "nextc" ? 1 : n - 1)) % n;
    S.fc.flip = 0;
    render();
  } else if (a == "known" || a == "rev") {
    const p = pool(S.fc.t),
      c = p[S.fc.i % p.length];
    S.fc.st[c.t + c.i] = a == "known" ? "k" : "r";
    toast(a == "known" ? "Marked as known" : "Marked for review");
    render();
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id == "ft") {
    S.fc.t = e.target.value;
    S.fc.i = 0;
    S.fc.flip = 0;
    render();
  } else if (e.target.id == "lt") S.topic = e.target.value;
});
render();
