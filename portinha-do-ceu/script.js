
/*logo pequena ao rolar a página*/
const logo = document.querySelector(".logo");

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    logo.classList.add("logo-pequena");
  } else {
    logo.classList.remove("logo-pequena");
  }
});

/*logo mobile scrola pro topo*/
document.addEventListener("DOMContentLoaded", () => {

  const logoMobile = document.querySelector(".logo-mobile");

  if (logoMobile) {
    logoMobile.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

});

/* Esconder submenu ao rolar a página */
const submenu = document.querySelector("#submenu-topo");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    submenu.classList.add("escondido");
  } else {
    submenu.classList.remove("escondido");
  }
});

/* Scroll suave ao clicar no logo */
const logoTopo = document.getElementById("logo-topo");

logoTopo.addEventListener("click", (e) => {
  e.preventDefault(); // impede qualquer comportamento padrão
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* Modal de produto */
const modal = document.getElementById("modal");
const fecharModal = document.getElementById("modal-fechar");

/* controle único de scroll */
function travarScroll() {
  document.documentElement.style.overflow = "hidden";
}

function liberarScroll() {
  document.documentElement.style.overflow = "";
}

/* abrir modal */
document.querySelectorAll(".produto-card").forEach(produto => {
  produto.addEventListener("click", () => {
    modal.classList.add("ativo");
    travarScroll();
  });
});

/* fechar no botão */
if (fecharModal) {
  fecharModal.addEventListener("click", () => {
    modal.classList.remove("ativo");
    liberarScroll();
  });
}

/* fechar clicando no overlay */
modal.addEventListener("click", e => {
  if (e.target === modal) {
    modal.classList.remove("ativo");
    liberarScroll();
  }
});


/* Menu Mobile */
const btnMenuMobile = document.getElementById("btn-menu-mobile");
const overlayMenuMobile = document.getElementById("overlay-menu-mobile");
const html = document.documentElement;

if (btnMenuMobile && overlayMenuMobile) {

  // ABRIR / FECHAR PELO BOTÃO
  btnMenuMobile.addEventListener("click", () => {
    const aberto = overlayMenuMobile.classList.toggle("ativo");
    html.style.overflow = aberto ? "hidden" : "";
  });

  // FECHAR CLICANDO NO OVERLAY (fora do menu)
  overlayMenuMobile.addEventListener("click", (e) => {
    if (e.target === overlayMenuMobile) {
      fecharMenuMobile();
    }
  });

  // FECHAR AO CLICAR EM QUALQUER LINK DO MENU
  overlayMenuMobile.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      fecharMenuMobile();
    });
  });
}

function fecharMenuMobile() {
  overlayMenuMobile.classList.remove("ativo");
  html.style.overflow = "";
}

/* Banner Slider Desktop */
if (window.innerWidth > 768) {

  /* Banner Slider */
  const banners = document.querySelectorAll(".banner");
  const btnLeft = document.querySelector(".banner-btn.left");
  const btnRight = document.querySelector(".banner-btn.right");

  let atual = 0;

  function mostrarBanner(i) {
    banners.forEach(b => b.classList.remove("ativo"));
    banners[i].classList.add("ativo");
  }

  /* Setinhas */
  btnRight.addEventListener("click", () => {
    atual = (atual + 1) % banners.length;
    mostrarBanner(atual);
  });

  btnLeft.addEventListener("click", () => {
    atual = (atual - 1 + banners.length) % banners.length;
    mostrarBanner(atual);
  });
}

/* Banner Slider Mobile */
if (window.innerWidth <= 768) {

  const track = document.querySelector(".banner-track");
  const banners = document.querySelectorAll(".banner");
  const dots = document.querySelectorAll(".banner-dots .dot");

  let index = 0;
  let startX = 0;

  track.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (diff > 50 && index < banners.length - 1) index++;
    if (diff < -50 && index > 0) index--;

    track.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(dot => dot.classList.remove("ativo"));
    if (dots[index]) dots[index].classList.add("ativo");
  });
}

/* Dots do banner Mobile */
const slides = document.querySelector(".banner-track");
const dots = document.querySelectorAll(".banner-dots .dot");

if (slides && dots.length > 0) {
  slides.addEventListener("scroll", () => {
    const index = Math.round(slides.scrollLeft / window.innerWidth);

    dots.forEach(dot => dot.classList.remove("ativo"));
    if (dots[index]) dots[index].classList.add("ativo");
  });
}
