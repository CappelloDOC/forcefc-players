// Positional Profiles · My growth: tally your film, rate yourself, set your next step, send it to your coach.
// "Send to my coach" posts one row to the same Google Sheet as the Built in Winter journal (program "Film review").
// Tallies stay on this phone until sent, so a refresh mid-film loses nothing.
(function () {
  var LOG_URL = "https://script.google.com/macros/s/AKfycbx7aymLtAAjNrBnZyJIBQBrsrLjBBk23bp-Jw4YD2IF0BhpTI8TYGV6OuKp82hfbxuGbw/exec";
  var TEAMS = ["U13/14G Premier", "U13B ECNL RL", "U13B Elite", "U13B Premier", "U13G Elite", "U13G N1", "U14B ECNL RL", "U14B Elite", "U14B Premier", "U14G Elite", "U14G N1", "U15/16/17G Premier", "U15/16B Premier", "U15/U16B Elite", "U15B ECNL RL", "U15B N1", "U15G N1", "U16B ECNL RL", "U16B N1", "U16G N1", "U17B ECNL RL", "U17G N1", "U18/19G N1", "U19/U17 B N1", "U19B ECNL RL"];
  var STD = ["Attention", "Intensity", "Intent"];
  var MOM = ["With the ball", "We lose it", "Without the ball", "We win it"];
  var RATE = ["Emerging", "Developing", "Applying", "Consistent", "Impactful"];
  var PFX = "ffc-grow-";
  var get = function (k, d) { try { var v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  var set = function (k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { } };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var today = function () { return new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };

  function mount(el, p, a) {
    if (!el || !a || !a.film) return;
    var key = "draft-" + p.id;
    var d = get(key, null) || { t: a.film.map(function () { return [0, 0]; }), r: {}, proud: "", fix: "", next: "", opp: "", date: today() };
    var save = function () { set(key, d); };
    el.innerHTML =
      '<section class="grow" aria-labelledby="growh">' +
      '<div class="gtop"><div class="num">MY GROWTH</div><h2 id="growh">Review and reflect</h2>' +
      '<p>Watch one half of a game and follow only yourself. Tap each time the moment comes up. Then rate yourself, pick your next step and send it to your coach. Do it before you meet with your coach in January, then every two weeks this winter.</p>' +
      '<ol class="gsteps"><li>Watch</li><li>Tally</li><li>Rate yourself</li><li>Next step</li><li>Send</li></ol></div>' +
      '<h3 class="gh">1 · Tally your film</h3><p class="note">One KPI for each moment. Your target: <b>75%</b> at U13–U16, <b>90%+</b> at U17+. Hit 90% on all four across three reviews and your coach will look at a bigger challenge for you.</p><div class="tal">' + a.film.map(function (f, i) {
        return '<div class="tk" data-i="' + i + '"><div class="tq"><small>' + esc(MOM[i] || "") + ' · ' + esc(f[0]) + '</small><b>' + esc(f[1]) + '</b><span>' + esc(f[2]) + '</span></div>' +
          '<div class="tb"><button type="button" class="yes" data-i="' + i + '" data-k="0">✓ Did it <em></em></button><button type="button" class="no" data-i="' + i + '" data-k="1">✗ Missed <em></em></button>' +
          '<span class="pct" aria-live="polite"></span><button type="button" class="und" data-i="' + i + '" aria-label="Undo last tap for ' + esc(f[1]) + '">Undo</button></div></div>';
      }).join("") + '</div>' +
      '<h3 class="gh">2 · Rate yourself</h3><p class="note">1 Emerging · 2 Developing · 3 Applying · 4 Consistent · 5 Impactful. Be honest: this is for you.</p><div class="rates">' + STD.map(function (s) {
        return '<div class="rt"><div><b>' + s + '</b><span>' + esc((p.standards || {})[s] || "") + '</span></div><div class="rb" role="group" aria-label="' + s + ' rating">' +
          [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-s="' + s + '" data-n="' + n + '" title="' + RATE[n - 1] + '">' + n + '</button>'; }).join("") + '</div></div>';
      }).join("") + '</div>' +
      '<h3 class="gh">3 · Next step</h3><div class="g2"><label>A clip I’m proud of (time)<input id="gproud" placeholder="e.g. 1st half 12:30"></label><label>A clip to fix (time)<input id="gfix" placeholder="e.g. 2nd half 31:05"></label></div>' +
      '<label>One thing I’ll work on next<textarea id="gnext" rows="2"></textarea></label>' +
      '<h3 class="gh">4 · Send to your coach</h3><div class="g2"><label>First and last name<input id="gname" autocomplete="name"></label><label>Team<select id="gteam"><option value="">Pick your team</option>' + TEAMS.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join("") + '</select></label></div>' +
      '<div class="g2"><label>Game date<input id="gdate" type="date"></label><label>Opponent (optional)<input id="gopp"></label></div>' +
      '<button type="button" class="gsend" id="gsend">Send to my coach</button><p id="gstat" role="status"></p>' +
      '<p class="note">Your coach sees your name, team, game date, position, your tallies, your ratings and your next step. Your name and team stay on this phone so you don’t retype them.</p>' +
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
    var hist = function () {
      var h = get("hist", []); q("#ghw").hidden = !h.length;
      q("#ghist").innerHTML = h.slice(0, 6).map(function (r) { return "<li>" + esc(r.date + " · " + r.pos + ": " + r.sum) + "</li>"; }).join("");
    };
    var log = [];
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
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
    q("#gname").value = get("name", ""); q("#gteam").value = get("team", "");

    function send() {
      var st = q("#gstat"), name = q("#gname").value.trim(), team = q("#gteam").value, date = q("#gdate").value;
      if (name.split(/\s+/).length < 2) { st.textContent = "Add your first and last name."; q("#gname").focus(); return; }
      if (!team) { st.textContent = "Pick your team."; q("#gteam").focus(); return; }
      if (!date) { st.textContent = "Add the game date."; q("#gdate").focus(); return; }
      var done = 0, total = 0, parts = [];
      a.film.forEach(function (f, i) { var t = d.t[i], n = t[0] + t[1]; if (n) { done += t[0]; total += n; parts.push(f[1] + ": " + t[0] + " of " + n + " (" + Math.round(100 * t[0] / n) + "%)"); } });
      if (!parts.length) { st.textContent = "Tally at least one moment from your film first."; return; }
      set("name", name); set("team", team);
      var rates = STD.filter(function (s) { return d.r[s]; }).map(function (s) { return s + " " + d.r[s]; }).join(" · ");
      var note = [d.next && "Next: " + d.next.trim(), d.proud && "Proud: " + d.proud.trim(), d.fix && "Fix: " + d.fix.trim()].filter(Boolean).join(" · ");
      var body = { program: "Film review", team: team, name: name, date: date, workout: p.name + (d.opp ? " · vs " + d.opp.trim() : ""), done: done, total: total, effort: rates, did: parts.join("; "), note: note };
      st.textContent = "Sending…";
      fetch(LOG_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) })
        .then(function () {
          st.textContent = "Sent to your coach ✓ Your tallies are cleared for the next game.";
          var h = get("hist", []); h.unshift({ date: date, pos: p.name, sum: done + " of " + total + (total ? " (" + Math.round(100 * done / total) + "%)" : "") }); set("hist", h.slice(0, 20));
          d = { t: a.film.map(function () { return [0, 0]; }), r: {}, proud: "", fix: "", next: "", opp: "", date: today() }; log = []; save();
          ["gproud", "gfix", "gnext", "gopp"].forEach(function (id) { q("#" + id).value = ""; }); q("#gdate").value = d.date;
          draw(); hist();
        })
        .catch(function () { st.textContent = "Couldn’t reach your coach right now. Your tallies are saved on this phone: tap Send again later."; });
    }
    draw(); hist();
  }
  window.FFC_GROWTH = { mount: mount };
})();
