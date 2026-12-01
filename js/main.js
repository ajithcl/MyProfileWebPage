(() => {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelectorAll(".nav a[href^='#']");
  const sections = [...document.querySelectorAll("main section[id]")];

  const setOpen = (open) => {
    nav?.classList.toggle("is-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
  };

  toggle?.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  const spy = () => {
    const fromTop = window.scrollY + 120;
    let current = sections[0]?.id;

    sections.forEach((section) => {
      if (section.offsetTop <= fromTop) current = section.id;
    });

    links.forEach((link) => {
      const active = link.getAttribute("href") === `#${current}`;
      link.classList.toggle("is-active", active);
    });
  };

  spy();
  window.addEventListener("scroll", spy, { passive: true });
  document.getElementById("year").textContent = String(new Date().getFullYear());
})();
