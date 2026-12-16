// ===== 44Games: skrypty strony =====

// Dane kontaktowe. Uzupełnij wybrane pola; puste zostaną ukryte.
const CONTACT = {
  email: "",     // np. "kontakt@twojadomena.pl"
  itch: "",      // np. "https://44games.itch.io"
  discord: "",   // np. "https://discord.gg/..."
  github: "",    // np. "https://github.com/44games"
};

const LABELS = { email: "E-mail", itch: "itch.io", discord: "Discord", github: "GitHub" };

function renderContact() {
  const list = document.getElementById("contact-list");
  const empty = document.getElementById("contact-empty");
  if (!list) return;
  const entries = Object.entries(CONTACT).filter(([, v]) => v);
  empty.hidden = entries.length > 0;
  for (const [key, value] of entries) {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = LABELS[key] || key;
    let value_el;
    if (key === "email") {
      value_el = document.createElement("b");   // adres jako zwykły tekst, link mailto bywa zawodny
      value_el.textContent = value;
    } else {
      value_el = document.createElement("a");
      value_el.href = value;
      value_el.target = "_blank";
      value_el.rel = "noopener";
      value_el.textContent = value.replace(/^https?:\/\//, "");
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy";
    btn.textContent = "Kopiuj";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Skopiowano";
      } catch {
        btn.textContent = "Zaznacz ręcznie";
      }
      setTimeout(() => (btn.textContent = "Kopiuj"), 1500);
    });
    li.append(label, value_el, btn);
    list.append(li);
  }
}

// Podświetlanie aktywnej sekcji w menu.
function watchSections() {
  const links = [...document.querySelectorAll("nav a")];
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const obs = new IntersectionObserver((items) => {
    for (const it of items) {
      if (it.isIntersecting) {
        links.forEach((a) => a.classList.remove("active"));
        map.get(it.target.id)?.classList.add("active");
      }
    }
  }, { rootMargin: "-40% 0px -55% 0px" });
  for (const id of map.keys()) {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  }
}

// Napis nad hasłem: pisze się i kasuje w pętli.
function typeLoop() {
  const el = document.querySelector(".typed");
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const text = el.dataset.text;
  let i = text.length, dir = -1;
  function tick() {
    i += dir;
    el.textContent = text.slice(0, i);
    let wait = dir > 0 ? 80 : 40;
    if (i === text.length) { dir = -1; wait = 2000; }
    else if (i === 0) { dir = 1; wait = 500; }
    setTimeout(tick, wait);
  }
  setTimeout(tick, 2000);
}

renderContact();
watchSections();
typeLoop();
