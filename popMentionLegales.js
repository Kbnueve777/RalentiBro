document.addEventListener("DOMContentLoaded", () => {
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
console.log("hello");

});
