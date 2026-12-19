// How We Play: position picker and film-review log.
// "Send to my coach" posts one row to the same Google Sheet as the Built in Winter journal
// (program "Film review"): name, team, game date, position and opponent, total done of total chances,
// each question's numbers, and what the player will work on next. Nothing else leaves the phone.
const LOG_URL = "https://script.google.com/macros/s/AKfycbx7aymLtAAjNrBnZyJIBQBrsrLjBBk23bp-Jw4YD2IF0BhpTI8TYGV6OuKp82hfbxuGbw/exec";
const PFX = "ffc-hwp-";
const store = {
  get(k, d) { try { const v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { } }
};
const $ = id => document.getElementById(id);
const D = window.HWP || {};
const ids = Object.keys(D);

function showPos(id) {
  if (!D[id]) id = ids[0];
  document.querySelectorAll(".pos").forEach(el => { el.hidden = el.dataset.pos !== id; });
  document.querySelectorAll("[data-pick]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.pick === id)));
  $("pos").value = id;
  drawKpis(id);
  store.set("pos", id);
}

function drawKpis(id) {
  const box = $("kpis"); box.textContent = "";
  D[id].k.forEach((name, i) => {
    const row = document.createElement("div"); row.className = "kpirow";
    const lab = document.createElement("div"); lab.textContent = name; lab.id = "kl" + i;
    const n = document.createElement("div"); n.className = "n";
    const a = document.createElement("input"); a.type = "number"; a.min = "0"; a.inputMode = "numeric"; a.id = "kd" + i; a.setAttribute("aria-label", name + ": times you did it");
    const of = document.createElement("span"); of.textContent = "of";
    const b = document.createElement("input"); b.type = "number"; b.min = "0"; b.inputMode = "numeric"; b.id = "kt" + i; b.setAttribute("aria-label", name + ": times it came up");
    n.append(a, of, b); row.append(lab, n); box.append(row);
  });
}

function drawHist() {
  const h = store.get("hist", []);
  $("histwrap").hidden = !h.length;
  const ul = $("hist"); ul.textContent = "";
  h.slice(0, 6).forEach(r => { const li = document.createElement("li"); li.textContent = `${r.date} · ${r.pos}: ${r.sum}`; ul.append(li); });
}

const sel = $("pos");
ids.forEach(id => { const o = document.createElement("option"); o.value = id; o.textContent = D[id].name; sel.append(o); });
sel.addEventListener("change", () => showPos(sel.value));
document.querySelectorAll("[data-pick]").forEach(b => b.addEventListener("click", () => showPos(b.dataset.pick)));

$("name").value = store.get("name", "");
$("team").value = store.get("team", "");
$("date").value = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
showPos(store.get("pos", ids[0]));
drawHist();

$("fr").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("name").value.trim(), team = $("team").value, date = $("date").value, pos = $("pos").value;
  if (name.split(/\s+/).length < 2) { $("status").textContent = "Add your first and last name."; $("name").focus(); return; }
  if (!team) { $("status").textContent = "Pick your team."; $("team").focus(); return; }
  if (!date) { $("status").textContent = "Add the game date."; $("date").focus(); return; }
  let done = 0, total = 0; const parts = [];
  D[pos].k.forEach((k, i) => {
    const a = parseInt($("kd" + i).value, 10), b = parseInt($("kt" + i).value, 10);
    if (!isNaN(b) && b > 0) { const x = isNaN(a) ? 0 : Math.min(a, b); done += x; total += b; parts.push(`${k}: ${x} of ${b}`); }
  });
  if (!parts.length) { $("status").textContent = "Fill in at least one count (how many times it came up)."; $("kd0").focus(); return; }
  store.set("name", name); store.set("team", team);
  const opp = $("opp").value.trim();
  const body = { program: "Film review", team, name, date, workout: D[pos].name + (opp ? " · vs " + opp : ""), done, total, effort: "", did: parts.join("; "), note: $("next").value.trim() };
  const h = store.get("hist", []); h.unshift({ date, pos: D[pos].name, sum: parts.join("; ") }); store.set("hist", h.slice(0, 20)); drawHist();
  $("status").textContent = "Sending…";
  fetch(LOG_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) })
    .then(() => { $("status").textContent = "Sent to your coach ✓"; })
    .catch(() => { $("status").textContent = "Saved on this phone, but couldn't reach your coach right now. Tap Send again later."; });
});
