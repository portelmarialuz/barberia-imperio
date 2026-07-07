/* =============================================================== */
/* LOADER */
/* =============================================================== */

const loader = document.getElementById("loader");

if (loader) {

    document.body.classList.add("bloqueado");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.classList.add("oculto");
            document.body.classList.remove("bloqueado");

        }, 700);

    });

}


/* =============================================================== */
/* ELEMENTOS GENERALES */
/* =============================================================== */

const header = document.getElementById("header");
const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");
const backToTop = document.getElementById("backToTop");
const heroImg = document.querySelector(".hero-img");


/* =============================================================== */
/* SCROLL GENERAL */
/* =============================================================== */

window.addEventListener("scroll", () => {

    /* Header */

    if (header) {

        if (window.scrollY > 80) {

            header.classList.add("scroll");

        } else {

            header.classList.remove("scroll");

        }

    }

    /* Botón volver arriba */

    if (backToTop) {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

});


/* =============================================================== */
/* BOTÓN VOLVER ARRIBA */
/* =============================================================== */

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}


/* =============================================================== */
/* MENÚ HAMBURGUESA */
/* =============================================================== */

if (menuButton && navbar) {

    menuButton.addEventListener("click", () => {

        navbar.classList.toggle("active");

    });

}


/* =============================================================== */
/* CERRAR MENÚ AL TOCAR UN LINK */
/* =============================================================== */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navbar?.classList.remove("active");

    });

});


/* =============================================================== */
/* REVEAL AL HACER SCROLL */
/* =============================================================== */

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, {

    threshold: 0.15

});

reveals.forEach(section => revealObserver.observe(section));


/* =============================================================== */
/* IMÁGENES CON FADE */
/* =============================================================== */

const imagenesFade = document.querySelectorAll(

    ".logo img, .hero-img, .nosotros-imagen img, .opinion-card img"

);

imagenesFade.forEach(img => {

    if (img.complete) {

        img.classList.add("cargada");

    } else {

        img.addEventListener("load", () => {

            img.classList.add("cargada");

        });

    }

});


/* =============================================================== */
/* NAVBAR ACTIVA */
/* =============================================================== */

const navLinks = document.querySelectorAll(".nav-links a");

const secciones = Array.from(navLinks)

    .map(link => document.getElementById(link.getAttribute("href").replace("#", "")))

    .filter(Boolean);

const navObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => link.classList.remove("active"));

            const activo = document.querySelector(

                `.nav-links a[href="#${entry.target.id}"]`

            );

            activo?.classList.add("active");

        }

    });

}, {

    rootMargin: "-40% 0px -55% 0px",
    threshold: 0

});

secciones.forEach(section => navObserver.observe(section));


/* =============================================================== */
/* PARALLAX HERO */
/* =============================================================== */

if (heroImg) {

    let ultimoScroll = 0;

    window.addEventListener("scroll", () => {

        ultimoScroll = window.scrollY;

        requestAnimationFrame(() => {

            heroImg.style.transform =
                `translateY(${ultimoScroll * 0.35}px)`;

        });

    });

}


/* =============================================================== */
/* LIGHTBOX */
/* =============================================================== */

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const cerrar = document.querySelector(".cerrar");

if (lightbox && lightboxImg && cerrar) {

    document.querySelectorAll(".galeria img").forEach(img => {

        img.addEventListener("click", () => {

            lightbox.classList.add("active");

            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;

        });

    });

    cerrar.addEventListener("click", () => {

        lightbox.classList.remove("active");

    });

    lightbox.addEventListener("click", e => {

        if (e.target === lightbox) {

            lightbox.classList.remove("active");

        }

    });

    document.addEventListener("keydown", e => {

        if (e.key === "Escape") {

            lightbox.classList.remove("active");

        }

    });

}


/* =============================================================== */
/* CONTADORES */
/* =============================================================== */

const contadores = document.querySelectorAll(".contador");

const contadorObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const contador = entry.target;
        const objetivo = +contador.dataset.target;

        let numero = 0;

        const incremento = Math.max(1, Math.ceil(objetivo / 120));

        const actualizar = () => {

            numero += incremento;

            if (numero >= objetivo) {

                contador.textContent = objetivo;

                return;

            }

            contador.textContent = numero;

            requestAnimationFrame(actualizar);

        };

        actualizar();

        contadorObserver.unobserve(contador);

    });

}, {

    threshold: 0.6

});

contadores.forEach(contador => contadorObserver.observe(contador));


/* =============================================================== */
/* CARRUSEL DE OPINIONES */
/* =============================================================== */

const carousel = document.querySelector(".opiniones-carousel");

if (carousel) {

    const track = carousel.querySelector(".carousel-track");
    const slides = Array.from(track.children);
    const dotsContainer = document.querySelector(".carousel-dots");

    const total = slides.length;

    const clon = slides[0].cloneNode(true);

    track.appendChild(clon);

    let index = 0;
    let intervalo;

    slides.forEach((_, i) => {

        const dot = document.createElement("button");

        dot.classList.add("carousel-dot");

        if (i === 0) dot.classList.add("active");

        dot.onclick = () => {

            mover(i);

            reiniciar();

        };

        dotsContainer.appendChild(dot);

    });

    const dots = dotsContainer.querySelectorAll(".carousel-dot");

    function actualizarDots() {

        dots.forEach(dot => dot.classList.remove("active"));

        dots[index % total].classList.add("active");

    }

    function mover(i) {

        index = i;

        track.style.transition = ".7s";

        track.style.transform = `translateX(-${index * 100}%)`;

        actualizarDots();

    }

    function siguiente() {

        index++;

        track.style.transition = ".7s";

        track.style.transform = `translateX(-${index * 100}%)`;

        actualizarDots();

    }

    track.addEventListener("transitionend", () => {

        if (index === total) {

            track.style.transition = "none";

            index = 0;

            track.style.transform = "translateX(0)";

        }

    });

    function autoplay() {

        intervalo = setInterval(siguiente, 4500);

    }

    function reiniciar() {

        clearInterval(intervalo);

        autoplay();

    }

    autoplay();

    carousel.addEventListener("mouseenter", () => {

        clearInterval(intervalo);

    });

    carousel.addEventListener("mouseleave", autoplay);

}