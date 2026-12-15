// Récupérer le formulaire
const formulaire = document.getElementById("formulaire");

// Écouter le clic sur le bouton Envoyer
formulaire.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Récupérer les informations saisies
    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const emailvalide =/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    // Vérifier si les champs sont remplis
    if (nom === "" || email === "" || message === "") {

        document.getElementById("resultat").textContent =
            "Veuillez remplir tous les champs !";


    }else if (!emailValide) {
    document.getElementById("resultat").textContent =
        "Veuillez entrer une adresse e-mail valide !";
    }
    else {

        document.getElementById("resultat").textContent =
            "Merci " + nom + " ! Votre message a bien été pris en compte.";
            formulaire.reset();

    }

});
// Récupérer le bouton du menu
const boutonMenu = document.getElementById("menu-toggle");

// Récupérer la liste des liens
const liensMenu = document.querySelector(".navbar ul");

// Écouter le clic sur le bouton
boutonMenu.addEventListener("click", function() {

    // Ouvrir ou fermer le menu
    liensMenu.classList.toggle("ouvert");

});