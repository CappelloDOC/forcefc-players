// Positional Profiles · My growth. Step 1: two goals and one thing to look for (program "Player goals").
// Then, if the player has a game to watch: tally film, rate yourself, next step (program "Film review"). Each has its own send button.
// Goals share storage with the January Check-in page, so what a player types in one shows in the other.
// Each send posts one row to the same Google Sheet as the Built in Winter journal (program "Film review").
// Tallies stay on this phone until sent, so a refresh mid-film loses nothing.
(function () {
  var LOG_URL = "https://script.google.com/macros/s/AKfycbx7aymLtAAjNrBnZyJIBQBrsrLjBBk23bp-Jw4YD2IF0BhpTI8TYGV6OuKp82hfbxuGbw/exec";
  var TEAMS = ["U13/14G Premier", "U13B ECNL RL", "U13B Elite", "U13B Premier", "U13G Elite", "U13G N1", "U14B ECNL RL", "U14B Elite", "U14B Premier", "U14G Elite", "U14G N1", "U15/16/17G Premier", "U15/16B Premier", "U15/U16B Elite", "U15B ECNL RL", "U15B N1", "U15G N1", "U16B ECNL RL", "U16B N1", "U16G N1", "U17B ECNL RL", "U17G N1", "U18/19G N1", "U19/U17 B N1", "U19B ECNL RL"];
  var STD = ["Attention", "Intensity", "Intent"];
  var MOM = ["With the ball", "We lose it", "Without the ball", "We win it"];
  var RATE = ["Emerging", "Developing", "Applying", "Consistent", "Impactful"];
  var PFX = "ffc-grow-", CK = "ffc-checkin-2027-01", DUE = "Sunday, January 17";
  var get = function (k, d) { try { var v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  var set = function (k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { } };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var today = function () { return new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };

  var post = function (body) { return fetch(LOG_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) }); };

  function mount(el, p, a) {
    if (!el || !a || !a.film) return;
    var key = "draft-" + p.id;
    var d = get(key, null) || { t: a.film.map(function () { return [0, 0]; }), r: {}, proud: "", fix: "", next: "", opp: "", date: today() };
    var save = function () { set(key, d); };
    var g = {}; try { g = JSON.parse(localStorage.getItem(CK)) || {}; } catch (e) { }
    var saveG = function () { g.pos = p.id; try { localStorage.setItem(CK, JSON.stringify(g)); } catch (e) { } };
    var five = (window.FFC_TOP5 && window.FFC_TOP5.items(p.id)) || [];
    var pick = function (id, l) { return '<div class="pick" id="' + id + '">' + l.map(function (x) { var v = x[0] + ": " + x[1]; return '<button type="button" data-v="' + esc(v) + '"><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</button>'; }).join("") + '</div>'; };
    el.innerHTML =
      '<section class="grow" aria-labelledby="growh">' +
      '<div class="gtop"><div class="num">MY GROWTH</div><h2 id="growh">Set your goals, then review your film</h2>' +
      '<p><b>Start with your goals.</b> If you have a game to watch, do your film review too. Finish by <b>' + DUE + '</b>, the end of our second week of training. Then talk it through with your coach.</p>' +
      '<ol class="gsteps"><li>Goals</li><li>Watch and tally</li><li>Rate yourself</li><li>Next step</li></ol></div>' +
      '<h3 class="gh">1 · Set your goals</h3><p class="note">Pick two abilities to work on, or write your own. Keep each one small enough to work on this month.</p>' + pick("gpick", five.map(function (x) { return [x[0], x[3]]; })) +
      '<label>Goal 1<textarea id="gg1" rows="2"></textarea></label><label>Goal 2<textarea id="gg2" rows="2"></textarea></label>' +
      '<p class="note gl">Now pick one thing to look for when you watch your games.</p>' + pick("glook", a.film.map(function (f) { return [f[1], f[2]]; })) +
      '<label>I’ll look for<textarea id="gg3" rows="2"></textarea></label>' +
      '<div class="g2"><label>First and last name<input id="gname" autocomplete="name"></label><label>Team<select id="gteam"><option value="">Pick your team</option>' + TEAMS.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join("") + '</select></label></div>' +
      '<button type="button" class="gsend" id="ggsend">Send my goals to my coach</button><p id="ggstat" class="gst" role="status"></p>' +
      '<div class="gfilm"><b>Have a game to watch?</b> Keep going. Watch one half, follow only yourself, and tap each time the moment comes up.<br><b>No game yet?</b> You’re done for now. Come back once your coach shares your indoor game.</div>' +
      '<h3 class="gh">2 · Watch and tally your film</h3><p class="note">One KPI for each moment. Your target: <b>75%</b> at U13–U16, <b>90%+</b> at U17+. Hit 90% on all four across three reviews and your coach will look at a bigger challenge for you.</p><div class="tal">' + a.film.map(function (f, i) {
        return '<div class="tk" data-i="' + i + '"><div class="tq"><small>' + esc(MOM[i] || "") + ' · ' + esc(f[0]) + '</small><b>' + esc(f[1]) + '</b><span>' + esc(f[2]) + '</span></div>' +
          '<div class="tb"><button type="button" class="yes" data-i="' + i + '" data-k="0">✓ Did it <em></em></button><button type="button" class="no" data-i="' + i + '" data-k="1">✗ Missed <em></em></button>' +
          '<span class="pct" aria-live="polite"></span><button type="button" class="und" data-i="' + i + '" aria-label="Undo last tap for ' + esc(f[1]) + '">Undo</button></div></div>';
      }).join("") + '</div>' +
      '<h3 class="gh">3 · Rate yourself</h3><p class="note">1 Emerging · 2 Developing · 3 Applying · 4 Consistent · 5 Impactful. Be honest: this is for you.</p><div class="rates">' + STD.map(function (s) {
        return '<div class="rt"><div><b>' + s + '</b><span>' + esc((p.standards || {})[s] || "") + '</span></div><div class="rb" role="group" aria-label="' + s + ' rating">' +
          [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-s="' + s + '" data-n="' + n + '" title="' + RATE[n - 1] + '">' + n + '</button>'; }).join("") + '</div></div>';
      }).join("") + '</div>' +
      '<h3 class="gh">4 · Next step</h3><div class="g2"><label>A clip I’m proud of (time)<input id="gproud" placeholder="e.g. 1st half 12:30"></label><label>A clip to fix (time)<input id="gfix" placeholder="e.g. 2nd half 31:05"></label></div>' +
      '<label>One thing I’ll work on next<textarea id="gnext" rows="2"></textarea></label>' +
      '<div class="g2"><label>Game date<input id="gdate" type="date"></label><label>Opponent (optional)<input id="gopp"></label></div>' +
      '<button type="button" class="gsend" id="gsend">Send my film review</button><p id="gstat" class="gst" role="status"></p>' +
      '<p class="note">Your coach sees your name, team, position, goals and anything you send from your film review. Your name and team stay on this phone so you don’t retype them.</p>' +
      '<div id="ghw" hidden><div class="gh small">My last reviews on this phone</div><ul class="ghist" id="ghist"></ul></div></section>';

    var q = function (s) { return el.querySelector(s); };
    var draw = function () {
      a.film.forEach(function (f, i) {
        var t = d.t[i], n = t[0] + t[1], row = el.querySelector('.tk[data-i="' + i + '"]');
        row.querySelector(".yes em").textContent = t[0]; row.querySelector(".no em").textContent = t[1];
        row.querySelector(".pct").textContent = n ? Math.round(100 * t[0] / n) + "%" : "";
      });
      el.querySelectorAll(".rb button").forEach(function (b) { b.setAttribute("aria-pressed", String(d.r[b.dataset.s] === +b.dataset.n)); });
    };
    var drawG = function () {
      el.querySelectorAll("#gpick button").forEach(function (b) { b.setAttribute("aria-pressed", String(g.g1 === b.dataset.v || g.g2 === b.dataset.v)); });
      el.querySelectorAll("#glook button").forEach(function (b) { b.setAttribute("aria-pressed", String(g.look === b.dataset.v)); });
      [["gg1", "g1"], ["gg2", "g2"], ["gg3", "look"]].forEach(function (x) { var f = q("#" + x[0]); if (f !== document.activeElement) f.value = g[x[1]] || ""; });
    };
    var hist = function () {
      var h = get("hist", []); q("#ghw").hidden = !h.length;
      q("#ghist").innerHTML = h.slice(0, 6).map(function (r) { return "<li>" + esc(r.date + " · " + r.pos + ": " + r.sum) + "</li>"; }).join("");
    };
    var log = [];
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.v) {
        var v = b.dataset.v, m = "";
        if (b.parentNode.id === "glook") g.look = g.look === v ? "" : v;
        else if (g.g1 === v) g.g1 = ""; else if (g.g2 === v) g.g2 = "";
        else if (!(g.g1 || "").trim()) g.g1 = v; else if (!(g.g2 || "").trim()) g.g2 = v;
        else m = "You have two goals. Tap one to take it off first.";
        q("#ggstat").textContent = m; saveG(); drawG(); return;
      }
      if (b.id === "ggsend") return sendGoals();
      if (b.dataset.k) { d.t[+b.dataset.i][+b.dataset.k]++; log.push([+b.dataset.i, +b.dataset.k]); }
      else if (b.classList.contains("und")) { var i = +b.dataset.i; for (var j = log.length - 1; j >= 0; j--) if (log[j][0] === i) { d.t[i][log[j][1]]--; log.splice(j, 1); break; } }
      else if (b.dataset.s) { d.r[b.dataset.s] = d.r[b.dataset.s] === +b.dataset.n ? undefined : +b.dataset.n; }
      else if (b.id === "gsend") return send();
      else return;
      save(); draw();
    });
    [["gproud", "proud"], ["gfix", "fix"], ["gnext", "next"], ["gopp", "opp"], ["gdate", "date"]].forEach(function (x) {
      var f = q("#" + x[0]); f.value = d[x[1]] || ""; f.addEventListener("input", function () { d[x[1]] = f.value; save(); });
    });
    [["gg1", "g1"], ["gg2", "g2"], ["gg3", "look"]].forEach(function (x) { var f = q("#" + x[0]); f.addEventListener("input", function () { g[x[1]] = f.value; saveG(); drawG(); }); });
    q("#gname").value = get("name", ""); q("#gteam").value = get("team", "");

    function who(st) {
      var name = q("#gname").value.trim(), team = q("#gteam").value;
      if (name.split(/\s+/).length < 2) { st.textContent = "Add your first and last name in step 1."; q("#gname").focus(); return null; }
      if (!team) { st.textContent = "Pick your team in step 1."; q("#gteam").focus(); return null; }
      set("name", name); set("team", team);
      return { name: name, team: team };
    }
    function sendGoals() {
      var st = q("#ggstat"), miss = [["gg1", "g1", "Add your first goal."], ["gg2", "g2", "Add your second goal."], ["gg3", "look", "Add one thing to look for."]].filter(function (x) { return !(g[x[1]] || "").trim(); })[0];
      if (miss) { st.textContent = miss[2]; q("#" + miss[0]).focus(); return; }
      var w = who(st); if (!w) return;
      st.textContent = "Sending…";
      post({ program: "Player goals", team: w.team, name: w.name, date: today(), workout: p.name, done: 0, total: 0, effort: "", did: "Goal 1: " + g.g1.trim() + " · Goal 2: " + g.g2.trim(), note: "Look for: " + g.look.trim() })
        .then(function () { g.sent = today(); saveG(); st.textContent = "Goals sent to your coach ✓ If you change them together, send them again."; })
        .catch(function () { st.textContent = "Couldn’t reach your coach right now. Your goals are saved on this phone: tap Send again later."; });
    }
    function send() {
      var st = q("#gstat"), date = q("#gdate").value, w = who(st); if (!w) return;
      var name = w.name, team = w.team;
      if (!date) { st.textContent = "Add the game date."; q("#gdate").focus(); return; }
      var done = 0, total = 0, parts = [];
      a.film.forEach(function (f, i) { var t = d.t[i], n = t[0] + t[1]; if (n) { done += t[0]; total += n; parts.push(f[1] + ": " + t[0] + " of " + n + " (" + Math.round(100 * t[0] / n) + "%)"); } });
      if (!parts.length) { st.textContent = "Tally at least one moment from your film first."; return; }
      var rates = STD.filter(function (s) { return d.r[s]; }).map(function (s) { return s + " " + d.r[s]; }).join(" · ");
      var note = [d.next && "Next: " + d.next.trim(), d.proud && "Proud: " + d.proud.trim(), d.fix && "Fix: " + d.fix.trim()].filter(Boolean).join(" · ");
      var body = { program: "Film review", team: team, name: name, date: date, workout: p.name + (d.opp ? " · vs " + d.opp.trim() : ""), done: done, total: total, effort: rates, did: parts.join("; "), note: note };
      st.textContent = "Sending…";
      post(body)
        .then(function () {
          st.textContent = "Sent to your coach ✓ Your tallies are cleared for the next game.";
          var h = get("hist", []); h.unshift({ date: date, pos: p.name, sum: done + " of " + total + (total ? " (" + Math.round(100 * done / total) + "%)" : "") }); set("hist", h.slice(0, 20));
          d = { t: a.film.map(function () { return [0, 0]; }), r: {}, proud: "", fix: "", next: "", opp: "", date: today() }; log = []; save();
          ["gproud", "gfix", "gnext", "gopp"].forEach(function (id) { q("#" + id).value = ""; }); q("#gdate").value = d.date;
          draw(); hist();
        })
        .catch(function () { st.textContent = "Couldn’t reach your coach right now. Your tallies are saved on this phone: tap Send again later."; });
    }
    draw(); drawG(); hist();
    if (g.sent) q("#ggstat").textContent = "Goals sent " + g.sent.slice(5).replace("-", "/") + ". If you change them, send them again.";
  }
  window.FFC_GROWTH = { mount: mount };
})();
