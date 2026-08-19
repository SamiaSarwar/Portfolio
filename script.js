/* =========================================================
   PAGE LOADER
========================================================= */

window.addEventListener("load", () => {

    const loader =
        document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("hide");

        }, 900);

    }

});



/* =========================================================
   MOBILE MENU
========================================================= */

const menuBtn =
    document.getElementById("menuBtn");

const navMenu =
    document.getElementById("navMenu");


if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("show");

        const icon =
            menuBtn.querySelector("i");


        if (icon) {

            if (navMenu.classList.contains("show")) {

                icon.classList.remove("fa-bars");

                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        }

    });


    /* Close mobile menu after clicking a link */

    document
        .querySelectorAll(".nav-link")
        .forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("show");

                const icon =
                    menuBtn.querySelector("i");


                if (icon) {

                    icon.classList.remove("fa-xmark");

                    icon.classList.add("fa-bars");

                }

            });

        });

}



/* =========================================================
   DARK / LIGHT MODE
========================================================= */

const themeBtn =
    document.getElementById("themeBtn");


if (themeBtn) {

    const themeIcon =
        themeBtn.querySelector("i");


    const savedTheme =
        localStorage.getItem("theme");


    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        if (themeIcon) {

            themeIcon.classList.remove("fa-moon");

            themeIcon.classList.add("fa-sun");

        }

    }


    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const isDark =
            document.body.classList.contains("dark");


        if (themeIcon) {

            if (isDark) {

                themeIcon.classList.remove("fa-moon");

                themeIcon.classList.add("fa-sun");

            } else {

                themeIcon.classList.remove("fa-sun");

                themeIcon.classList.add("fa-moon");

            }

        }


        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

    });

}



/* =========================================================
   CURSOR GLOW
========================================================= */

const cursorGlow =
    document.querySelector(".cursor-glow");


document.addEventListener("mousemove", event => {

    if (!cursorGlow) {

        return;

    }


    cursorGlow.style.left =
        `${event.clientX}px`;

    cursorGlow.style.top =
        `${event.clientY}px`;

});



/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("show");

    });

}



/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".nav-link");


function updateActiveNav() {

    let current = "";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");


        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);


updateActiveNav();



/* =========================================================
   SCROLL TO TOP
========================================================= */

const scrollTop =
    document.getElementById("scrollTop");


if (scrollTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            scrollTop.classList.add("show");

        } else {

            scrollTop.classList.remove("show");

        }

    });


    scrollTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}



/* =========================================================
   BUTTON MOUSE LIGHT
========================================================= */

document
    .querySelectorAll(".btn")
    .forEach(button => {

        button.addEventListener(
            "mousemove",
            event => {

                const rect =
                    button.getBoundingClientRect();


                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;


                button.style.setProperty(
                    "--mouse-x",
                    `${x}px`
                );


                button.style.setProperty(
                    "--mouse-y",
                    `${y}px`
                );

            }
        );

    });



/* =========================================================
   PROJECT 3D TILT
========================================================= */

const projectCards =
    document.querySelectorAll(".project-card");


projectCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;


            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;


            const rotateX =
                ((y - centerY) /
                centerY) * -3;


            const rotateY =
                ((x - centerX) /
                centerX) * 3;


            card.style.transform =
                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform = "";

        }
    );

});



/* =========================================================
   CGPA COUNTER
========================================================= */

const counter =
    document.querySelector(".counter");


let counterStarted = false;


if (counter) {

    const counterObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting &&
                        !counterStarted
                    ) {

                        counterStarted = true;


                        animateCounter(
                            counter,
                            3.80,
                            1300
                        );


                        counterObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.5
            }

        );


    counterObserver.observe(counter);

}



function animateCounter(
    element,
    target,
    duration
) {

    const startTime =
        performance.now();


    function update(currentTime) {

        const elapsed =
            currentTime - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        const ease =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        const value =
            target * ease;


        element.textContent =
            value.toFixed(2);


        if (progress < 1) {

            requestAnimationFrame(update);

        } else {

            element.textContent =
                target.toFixed(2);

        }

    }


    requestAnimationFrame(update);

}



/* =========================================================
   PARALLAX HERO ART
========================================================= */

const heroArt =
    document.querySelector(".hero-art");


document.addEventListener("mousemove", event => {

    if (
        window.innerWidth < 800 ||
        !heroArt
    ) {

        return;

    }


    const x =
        event.clientX /
        window.innerWidth - 0.5;


    const y =
        event.clientY /
        window.innerHeight - 0.5;


    heroArt.style.transform =
        `translate(
            ${x * 8}px,
            ${y * 8}px
        )`;

});



/* Reset hero position */

document.addEventListener(
    "mouseleave",
    () => {

        if (heroArt) {

            heroArt.style.transform = "";

        }

    }
);



/* =========================================================
   ESC KEY CLOSE MENU
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            navMenu &&
            menuBtn
        ) {

            navMenu.classList.remove("show");


            const icon =
                menuBtn.querySelector("i");


            if (icon) {

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        }

    }
);



/* =========================================================
   PREVENT EMPTY LINKS
========================================================= */

document
    .querySelectorAll('a[href="#"]')
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {

                event.preventDefault();

            }
        );

    });