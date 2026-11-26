const emri = document.getElementById("emri");
const titulli = document.getElementById("titulli");
const kartela = document.getElementById("kartela");
const mesazhi = document.getElementById("mesazhi");
const perditeso = document.getElementById("perditeso");
const transformo = document.getElementById("transformo");
const animo = document.getElementById("animo");
const rikthe = document.getElementById("rikthe");

perditeso.addEventListener("click", () => {
  const emriAktivitetit = emri.value.trim();

  if (!emriAktivitetit) {
    mesazhi.textContent = "Shkruaj emrin e aktivitetit.";
    return;
  }

  titulli.textContent = emriAktivitetit;
  mesazhi.textContent = "Titulli u përditësua.";
});

transformo.addEventListener("click", () => {
  const aktive = kartela.classList.toggle("aktive");
  transformo.setAttribute("aria-pressed", String(aktive));
  mesazhi.textContent = aktive ? "Klasa aktive u shtua." : "Klasa aktive u hoq.";
});

animo.addEventListener("click", () => {
  animo.disabled = true;
  kartela.classList.add("animuar");
  mesazhi.textContent = "Animacioni po luhet.";
});

kartela.addEventListener("animationend", (event) => {
  if (event.target !== kartela || event.animationName !== "shfaqje" || !kartela.classList.contains("animuar")) {
    return;
  }

  kartela.classList.remove("animuar");
  animo.disabled = false;
  mesazhi.textContent = "Animacioni përfundoi; mund ta provosh përsëri.";
});

rikthe.addEventListener("click", () => {
  emri.value = "Klubi i fotografisë";
  titulli.textContent = "Klubi i fotografisë";
  kartela.classList.remove("aktive", "animuar");
  transformo.setAttribute("aria-pressed", "false");
  animo.disabled = false;
  mesazhi.textContent = "U rikthye gjendja fillestare.";
});
