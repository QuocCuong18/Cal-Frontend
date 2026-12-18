const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const dialog = $("dialog");
function modal(title, html) {
  $("#title").textContent = title;
  $("#content").innerHTML = html;
  if (!dialog.open) dialog.showModal();
}
$(".close").onclick = () => dialog.close();
// Store only the start timestamp and duration. No account or contact fields.
const key = "study.bookings.v1";
function load() {
  try {
    const rows = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(rows))
      return rows.filter(
        (r) =>
          r &&
          Number.isFinite(r.start) &&
          r.start > Date.now() &&
          r.start < 8640000000000000 &&
          [15, 30, 45, 60].includes(r.length),
      );
  } catch {}
  return [];
}
let booked = load(),
  editing = null;
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(booked));
    return true;
  } catch {
    return false;
  }
}
const dayMs = 86400000;
let today = Math.floor(Date.now() / dayMs) * dayMs,
  day = today + dayMs;
const first = (t) => new Date(t).setUTCDate(1);
let month = first(day),
  lengthMin = 15,
  format24 = false,
  zone = 0;
const zones = ["Europe/London", "Asia/Ho_Chi_Minh", "Asia/Tokyo"];
function display(t, options) {
  return new Date(t).toLocaleString("en-US", { timeZone: "UTC", ...options });
}
const clock = (t) =>
  new Date(t)
    .toLocaleTimeString("en-US", {
      timeZone: zones[zone],
      hour: format24 ? "2-digit" : "numeric",
      minute: "2-digit",
      hour12: !format24,
    })
    .toLowerCase()
    .replace(" ", "");
function conflict(start, len) {
  return booked.some(
    (b) =>
      b.start !== editing &&
      start < b.start + b.length * 60000 &&
      start + len * 60000 > b.start,
  );
}
function segment(selector, labels, selected, change) {
  const el = $(selector);
  el.innerHTML = labels
    .map(
      (l, i) =>
        `<button aria-pressed="${i === selected}" class="${i === selected ? "active" : ""}">${l}</button>`,
    )
    .join("");
  [...el.children].forEach((b, i) => (b.onclick = () => change(i)));
}
function render() {
  $("#month").textContent = display(month, { month: "long", year: "numeric" });
  $("#date").textContent =
    display(day, { weekday: "short" }) + " " + new Date(day).getUTCDate();
  $("#prev").disabled = month <= first(today + dayMs);
  $("#tz").textContent = "◎　" + zones[zone].replaceAll("_", " ") + " ﹀";
  segment("#duration", ["15m", "30m", "45m", "1h"], lengthMin / 15 - 1, (i) => {
    lengthMin = 15 * (i + 1);
    render();
  });
  segment("#format", ["12h", "24h"], +format24, (i) => {
    format24 = !!i;
    render();
  });
  const grid = $("#grid");
  grid.innerHTML =
    "SUN MON TUE WED THU FRI SAT"
      .split(" ")
      .map((d) => "<span>" + d + "</span>")
      .join("") + "<i></i>".repeat(new Date(month).getUTCDay());
  for (let t = month; first(t) === month; t += dayMs) {
    const b = document.createElement("button");
    b.textContent = new Date(t).getUTCDate();
    b.disabled = t <= today;
    b.ariaLabel = display(t, { dateStyle: "long" });
    if (t === day) b.className = "selected";
    b.onclick = () => {
      day = t;
      render();
      $("#grid .selected").focus({ preventScroll: true });
    };
    grid.append(b);
  }
  $("#hours").replaceChildren();
  for (let mins of [540, 555, 570, 600, 615]) {
    const start = day + mins * 60000;
    const b = document.createElement("button");
    b.textContent = clock(start);
    b.disabled = conflict(start, lengthMin) || start <= Date.now();
    b.onclick = () => confirmTime(start);
    $("#hours").append(b);
  }
  if (editing !== null)
    $("#hours").insertAdjacentHTML(
      "beforeend",
      '<button id="stop">Stop editing</button>',
    );
  if ($("#stop"))
    $("#stop").onclick = () => {
      editing = null;
      render();
    };
}
function moveMonth(step) {
  const d = new Date(month);
  month = d.setUTCMonth(d.getUTCMonth() + step);
  day = Math.max(month, today + dayMs);
  if (first(day) !== month) {
    month = first(day);
  }
  render();
}
$("#prev").onclick = () => moveMonth(-1);
$("#next").onclick = () => moveMonth(1);
$("#tz").onclick = () => {
  zone = (zone + 1) % zones.length;
  render();
};
function summary(b) {
  return (
    display(b.start, { dateStyle: "medium" }) +
    " · " +
    clock(b.start) +
    " · " +
    b.length +
    " min · " +
    zones[zone]
  );
}
function confirmTime(start) {
  modal(
    editing === null ? "Get Rickrolled" : "Reschedule",
    `<p>${summary({ start, length: lengthMin })}</p><p>Demo only. No invitations will be sent.</p><button class="black" id="confirm">Confirm</button><button id="back">Back</button>`,
  );
  $("#back").onclick = () => dialog.close();
  $("#confirm").onclick = () => {
    if (conflict(start, lengthMin) || start <= Date.now())
      return modal("Unavailable", "<p>Select a different time.</p>");
    booked = booked.filter((b) => b.start !== editing);
    booked.push({ start, length: lengthMin });
    editing = null;
    const saved = save();
    render();
    manage(saved ? "Meeting scheduled" : "Saved for this session only");
  };
}
function manage(title = "My bookings") {
  modal(
    title,
    booked.length
      ? ""
      : '<p>No demo bookings yet.</p><a href="#book">Pick a time</a>',
  );
  for (const b of booked) {
    const box = document.createElement("div");
    box.innerHTML = `<p>${summary(b)}</p><button class="black">Reschedule</button><button>Cancel</button>`;
    box.querySelector("button").onclick = () => {
      editing = b.start;
      day = Math.floor(b.start / dayMs) * dayMs;
      month = first(day);
      lengthMin = b.length;
      dialog.close();
      render();
      $("#book").scrollIntoView();
    };
    box.lastChild.onclick = () => {
      modal(
        "Cancel meeting?",
        `<p>${summary(b)}</p><button class="black" id="remove">Confirm cancellation</button><button id="keep">Keep</button>`,
      );
      $("#keep").onclick = () => manage();
      $("#remove").onclick = () => {
        booked = booked.filter((row) => row !== b);
        editing = null;
        save();
        render();
        manage("Meeting cancelled");
      };
    };
    $("#content").append(box);
  }
}
window.addEventListener("storage", (e) => {
  if (e.key === key) {
    booked = load();
    editing = null;
    render();
    dialog.close();
  }
});
render();
$("#mybook").onclick = () => manage();
dialog.addEventListener("click", (e) => {
  if (e.target.closest("a")) dialog.close();
});
