document.addEventListener("DOMContentLoaded", () => {
    console.log("Le DOM est entièrement chargé.");

    const hauteur = window.innerHeight;
    const scrollInd = document.querySelector(".scroll-indicator")
    const titre = document.querySelector("h1")
    let sectionExp = document.getElementById("Explication")
    const voiture = document.querySelector(".voiture")
    const fumee = document.querySelector(".fumee")

    //donne la distance de l'élément avec la fenêtre
    function GetSize(e) {
        let top = e.getBoundingClientRect().top;
        // console.log(`l'élément est à ${top}px de la fenêtre`)

        return e.getBoundingClientRect().top;
    };

    function resize(event) {
        const top = GetSize(event);

        //La largeur part de 100 % et diminue de 50 points au maximum :
        // ⏐ progress   ⏐ calcul	       ⏐ largeur
        // ⏐0	        ⏐100 - 0 × 50	   ⏐100 %
        // ⏐0.5	        ⏐100 - 0.5 × 50    ⏐75 %
        // ⏐1	        ⏐100 - 1 × 50	   ⏐50 %

        //controle de la zone d'animation
        const debut = hauteur * 0.7;
        const fin = hauteur * 0;

        const progress = Math.min(Math.max((debut - top) / (debut - fin), 0), 1);
        event.style.width = (90 - progress * 30) + "%";
    }



    // Fait disparaitre le chevron au scroll
    function onScroll() {
        // ? -> si la condition est rempli alors valeur de l'opacité à 0 
        // : -> sinon opacité à 1
        scrollInd.style.opacity = window.scrollY > 300 ? "0" : "0.8";

        //même chose mais pour le titre avec changement de taille de police en plus
        titre.style.opacity = window.scrollY > 200 ? "0.1" : "1";
        titre.style.fontSize = window.scrollY > 200 ? "5rem" : "6rem";
                
        resize(voiture)

        fumee.style.transform = GetSize(sectionExp) < 500 ? "translateX(100px)" : "translateX(-100px)";

    }

    addEventListener("scroll", onScroll)


    //ajoute un bouton pour revenir en haut de la page après 400px depuis le haut de la page
    addEventListener("scroll", function showTopButton() {
        const topButton = document.querySelector(".retour-top");

        if (window.scrollY > 400) {
            topButton.style.display = "flex"
            // console.log("oui")
        } else {
            topButton.style.display = "none"
        }
    })


    // Surligne le lien du menu correspondant à la section visible
    const accueilSection = document.getElementById("Accueil");
    const explicationSection = document.getElementById("Explication");

    const sections = [accueilSection, explicationSection];
    const liens = document.querySelectorAll("nav a:not(.logo-link, .retour-top)");

    function surlignerLien() {
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();

            // la section est "active" si elle occupe le milieu de l'écran
            const active = rect.top <= window.innerHeight / 2 && rect.bottom > window.innerHeight / 2;

            liens[index].style.color = active ? "white" : "";

        });
    }

    window.addEventListener("scroll", surlignerLien);

    const openBtn = document.getElementById("mentionsLegales");
const closeBtn = document.getElementById("close");
const fenetre = document.getElementById("popup");

openBtn.addEventListener("click", (e) => {
    e.preventDefault(); // empêche le lien de recharger ou scroller en haut
    fenetre.classList.add("open");
});

closeBtn.addEventListener("click", () => {
    fenetre.classList.remove("open");
});

 const openBtn2 = document.getElementById("nousContacter");
const closeBtn2 = document.getElementById("close2");
const fenetre2 = document.getElementById("popup2");

openBtn2.addEventListener("click", (e) => {
    e.preventDefault(); // empêche le lien de recharger ou scroller en haut
    fenetre2.classList.add("open");
});

closeBtn2.addEventListener("click", () => {
    fenetre2.classList.remove("open");
});

});




