document.querySelectorAll('nav a[href^="#"]').forEach(link => {

    link.addEventListener('click', function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

        // Close Bootstrap mobile navbar
        const navbar = document.querySelector("#navbarMenu");

        if (navbar.classList.contains("show")) {

            const bsCollapse =
                bootstrap.Collapse.getInstance(navbar);

            if (bsCollapse) {
                bsCollapse.hide();
            }

        }

    });

});


//  NAVBAR BACKGROUND

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.background = "#050505";

    } else {

        header.style.background = "#111";

    }

});


//  ABOUT ANIMATION 

const aboutSection =
    document.querySelector(".about-container");


if (aboutSection) {

    aboutSection.style.opacity = "0";
    aboutSection.style.transform = "translateY(50px)";
    aboutSection.style.transition =
        "all 0.8s ease";


    window.addEventListener("scroll", function () {

        const position =
            aboutSection.getBoundingClientRect().top;

        const screen =
            window.innerHeight;


        if (position < screen - 100) {

            aboutSection.style.opacity = "1";

            aboutSection.style.transform =
                "translateY(0)";

        }

    });

}