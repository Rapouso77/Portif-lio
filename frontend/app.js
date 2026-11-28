const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const navLinks = [...document.querySelectorAll(".main-nav a")];
const sections = [...document.querySelectorAll("main section[id]")];

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  navigation.classList.toggle("open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
    navigation.classList.remove("open");
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" },
);

sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const facts = [
  "“O primeiro bug de computador real foi uma mariposa encontrada em 1947.”",
  "“O primeiro site da história ainda está online e foi publicado em 1991.”",
  "“O nome JavaScript foi escolhido por marketing; a linguagem quase se chamou Mocha.”",
  "“Mais de 700 linguagens de programação já foram criadas ao longo da história.”",
  "“O código do programa Apollo 11 tinha menos memória que uma calculadora moderna.”",
];

let factIndex = 0;
const factElement = document.querySelector("#devFact");
document.querySelector("#newFact").addEventListener("click", () => {
  factIndex = (factIndex + 1) % facts.length;
  factElement.animate(
    [
      { opacity: 0, transform: "translateY(5px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: 280 },
  );
  factElement.textContent = facts[factIndex];
});

document.querySelector("#showCertificates").addEventListener("click", (event) => {
  event.currentTarget.firstChild.textContent = "Adicione seus outros certificados ";
});

const copyButton = document.querySelector("#copyEmail");
const copyLabel = document.querySelector("#copyLabel");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    copyLabel.textContent = "E-mail copiado!";
    window.setTimeout(() => {
      copyLabel.textContent = copyButton.dataset.email;
    }, 1800);
  } catch {
    copyLabel.textContent = "Selecione o e-mail acima";
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
