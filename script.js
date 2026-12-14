document.addEventListener("DOMContentLoaded", () => {
  console.log("Le DOM est entièrement chargé.");


  const hauteur = window.innerHeight;
  const scrollInd = document.querySelector(".scroll-indicator")
  const titre = document.querySelector("h1")
  let sectionExp = document.getElementById("Explication")
  const voiture = document.querySelector(".voiture")
  const fumee = document.querySelector(".fumee")


  //Active les animation (par defaut activées)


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

  //Change les valeurs pour le responsive
  let tailleEcran = window.innerWidth

  let tailleTitre

  let tailleCanvas

  function mettreAJourTaille() {

    tailleEcran = window.innerWidth

    if (tailleEcran <= 700) {
      tailleTitre = ['3.3rem', '4.3rem']
    } else {
      tailleTitre = ['5rem', '6rem']
    }

    // if(tailleEcran >= 1035){
    //   tailleCanvas = ['90%', '100%']
    // } else {
    //   tailleCanvas = ['50%', '60%']
    // }

    titre.style.fontSize = tailleTitre[1]
  }

  window.addEventListener("resize", mettreAJourTaille)
  mettreAJourTaille()



  console.log('tailleTitre', tailleTitre)

  // Fait disparaitre le chevron au scroll
  function onScroll() {

    // ? -> si la condition est rempli alors valeur de l'opacité à 0 
    // : -> sinon opacité à 1
    scrollInd.style.opacity = window.scrollY > 300 ? "0" : "0.8";

    //même chose mais pour le titre avec changement de taille de police en plus
    titre.style.opacity = window.scrollY > 200 ? "0.1" : "1";

    if (tailleEcran >= 900) {
      titre.style.fontSize = window.scrollY > 200 ? tailleTitre[0] : tailleTitre[1];
    } else {
      titre.style.fontSize = window.scrollY > 200 ? tailleTitre[0] : tailleTitre[1];
    }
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
  const nombreSection = document.getElementById("Nombre");
  const recetteSection = document.getElementById("Recette");
  const carteSection = document.getElementById("Carte");

  const sections = [accueilSection, explicationSection, nombreSection, recetteSection, carteSection];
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




  //_________________________
  //  ANIMATION DU CANVAS 
  //_________________________

  //code ci dessous codé avec l'aide de l'IA : https://claude.ai/share/7562f5b7-0ece-43e4-b6d5-d688ca05f224

  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');

  const TOTAL = 151;
  function chemin(i) {
    return `frames/${String(i + 1).padStart(4, '0')}.webp`;
  }

  //crée un tableau vide de 151 cases pour stocker les images
  const frames = new Array(TOTAL);
  let cible = 0;      // progression du scroll (0 à 1)
  let actuel = 0;     // progression lissée
  let derniere = -1;  // dernière frame dessinée

  // Taille du canvas (netteté sur écrans haute densité)
  const observateur = new ResizeObserver(entrees => {
    const dpr = window.devicePixelRatio || 1;
    const { width, height } = entrees[0].contentRect;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    derniere = -1; // force le redessin
  });
  observateur.observe(canvas);

  // Dessine l'image en mode "cover" (remplit l'écran sans déformer)
  function afficher(img) {
    const cw = canvas.width, ch = canvas.height;
    const ratio = Math.max(cw / img.width, ch / img.height);
    const w = img.width * ratio, h = img.height * ratio;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
  }

  // Préchargement : la première image d'abord, le reste ensuite
  function charger(i) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        frames[i] = img; resolve();
      };
      img.onerror = resolve; // ne bloque pas si une image manque
      img.src = chemin(i);
    });

  }

  async function init() {
    //on attend que la première image soit arrivée avant de continuer.
    await charger(0);

    //l'écran n'est jamais vide, l'utilisateur voit la première image immédiatement.
    afficher(frames[0]);

    // Le reste se charge en arrière-plan
    //"for" lance le téléchargement des 150 autres images. Il n'y a pas de await ici, donc elles se chargent toutes en arrière-plan, en parallèle, sans bloquer la page.
    for (let i = 1; i < TOTAL; i++) charger(i);
    boucle();
  }

  const scene = document.getElementById('scene');

  window.addEventListener('scroll', () => {
    const rect = scene.getBoundingClientRect();
    const distance = scene.offsetHeight - window.innerHeight;
    cible = Math.min(1, Math.max(0, -rect.top / distance));

  });


  function boucle() {
    actuel += (cible - actuel) * 0.1; // lissage

    const index = Math.round(actuel * (TOTAL - 1));
    if (index !== derniere && frames[index]) {
      afficher(frames[index]);
      derniere = index;

      //Met le canvas à 90vw à la 75e image
      if (index >= 74) {
        canvas.style.width = '90%';

      } else {
        canvas.style.width = '100%';
      }

      if (index === 150) {
        console.log("Animation terminée !");
        // console.log("Frames[150] :", frames[150]);

        // frames[150].alt = "Les radars en France en 2025 : nombre par type. Il y a : 554 radars de type ETD, 605 radars de type ETF, 496 radars de type ETFR, 1492 radars de type ETT et 162 autres radars";
        // console.log("alt", frames[150].alt);

      }

    }
    requestAnimationFrame(boucle);
  }

  init();


  function setupPopup(openId, closeId, popupId) {
    const openBtn = document.getElementById(openId);
    const closeBtn = document.getElementById(closeId);
    const fenetre = document.getElementById(popupId);

    if (!openBtn || !closeBtn || !fenetre) return;

    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      fenetre.classList.add("open");
    });

    closeBtn.addEventListener("click", () => {
      fenetre.classList.remove("open");
    });

    fenetre.addEventListener("click", (e) => {
      if (e.target === fenetre) {
        fenetre.classList.remove("open");
      }
    });
  }

  setupPopup("mentionsLegales", "close", "popup");
  setupPopup("nousContacter", "close2", "popup2");



  



});