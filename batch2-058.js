/* Student edition. Keep all bookings in the dedicated offline calendar. */
document.addEventListener(
  "click",
  (event) => {
    const item = event.target;
    if (item.closest('[data-product-panel="booking"]')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      location.href = "booking.html";
      return;
    }
    const link = item.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (href === "booking.html" || href === "/booking.html") {
      location.href = "booking.html";
      return;
    }
    if (href === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = new URL(href, "https://cal.com/");
    if (target.protocol === "https:")
      window.open(target.href, "_blank", "noopener,noreferrer");
  },
  true,
);
document.addEventListener(
  "keydown",
  (e) => {
    if (e.key === "Enter" && e.target.matches('[data-product-panel="booking"]'))
      location.href = "booking.html";
  },
  true,
);
function enhance() {
  document.title = "Cal.com · Front-end study";
  const panel = document.querySelector('[data-product-panel="booking"]');
  if (panel) {
    panel.setAttribute("tabindex", "0");
    panel.setAttribute("aria-label", "Open local booking demo");
    panel.style.cursor = "pointer";
    panel.style.pointerEvents = "auto";
  }
}
window.addEventListener("load", () => {
  enhance();
  setTimeout(enhance, 2000);
});

// Only the public page runs locally. Keep questions and searches on device.
const fetchStatic = window.fetch.bind(window);
const json = (data) =>
  new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" },
  });
function localAnswer(question) {
  const answers = [
    [
      /cost|pric|free|paid|plan|giá|phí/i,
      "Individuals can start for free. See [Pricing](https://cal.com/pricing) for current team and organization plans.",
    ],
    [
      /cancel|reschedul|change|hủy|đổi lịch/i,
      "Open My bookings in the [local calendar](booking.html). Select Reschedule to change the time, or Cancel to remove a booking.",
    ],
    [
      /team|sales|enterprise|nhóm/i,
      "Teams can use routing and round robin to assign a host. Contact the [official team](https://cal.com/talk-to-sales) for a live demo.",
    ],
    [
      /google|outlook|zoom|sync|integrat|apple/i,
      "The official [app directory](https://cal.com/apps) lists calendar and video integrations. This study does not sync accounts.",
    ],
    [
      /book|schedul|calendar|meeting|cal.com|lịch/i,
      "Choose a date, duration and available time in the [local calendar](booking.html). Confirm to save the booking in this browser. No invitation is sent.",
    ],
  ];
  return (
    "**Student demo · Local FAQ**\n\n" +
    (answers.find(([pattern]) => pattern.test(question))?.[1] ??
      "I can answer questions about scheduling, cancellations, plans, teams and integrations. For more information see [Cal.com Help](https://cal.com/help).")
  );
}
window.fetch = async function (request, options = {}) {
  const u = new URL(request.url || request, location.href);
  if (u.origin !== location.origin) return new Response(null, { status: 403 });
  if (u.pathname === "/api/links") {
    const pages = new Map();
    for (const a of document.querySelectorAll('a[href^="/"]')) {
      const title = a.textContent.trim();
      const href = a.getAttribute("href");
      if (title && title.length < 75 && href !== "/")
        pages.set(href, { title, href });
    }
    return json([...pages.values()]);
  }
  if (u.pathname === "/api/testimonials") return json([]);
  if (u.pathname === "/api/faq" && options.method === "POST") {
    const question = String(JSON.parse(options.body || "{}").question || "");
    const chunks = localAnswer(question).match(/[\s\S]{1,12}/g);
    return new Response(
      new ReadableStream({
        async pull(controller) {
          if (options.signal?.aborted || !chunks.length) {
            controller.close();
            return;
          }
          await new Promise((resolve) => setTimeout(resolve, 28));
          controller.enqueue(new TextEncoder().encode(chunks.shift()));
        },
      }),
      { headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
  }
  if (
    (options.method || request.method || "GET") !== "GET" ||
    (u.pathname.startsWith("/api/") && !u.pathname.startsWith("/api/avatar/"))
  )
    return new Response(null, { status: 404 });
  return fetchStatic(request, options);
};
