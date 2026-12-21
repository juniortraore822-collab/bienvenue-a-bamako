// ======================================
// 1. MENU MOBILE
// ======================================

const menuToggle = document.getElementById("menu-toggle");
const navbarMenu = document.querySelector(".navbar ul");

if (menuToggle && navbarMenu) {

    menuToggle.addEventListener("click", function() {
        navbarMenu.classList.toggle("ouvert");
    });

}


// ======================================
// 2. FORMULAIRE DE CONTACT
// ======================================

const formulaire = document.getElementById("formulaire");

if (formulaire) {

    formulaire.addEventListener("submit", async function(event) {

        event.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (nom === "" || email === "" || message === "") {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!emailValide) {
            alert("Veuillez saisir une adresse email valide.");
            return;
        }

        if (typeof emailjs === "undefined") {
            alert("Le service d'envoi est momentanément indisponible.");
            return;
        }

        const bouton = formulaire.querySelector("button");

        bouton.disabled = true;
        bouton.textContent = "Envoi en cours...";

        try {

            emailjs.init({
                publicKey: "epibKNZLnCH9icWDF"
            });

            await emailjs.send(
                "service_gjgs7b5",
                "template_wrackrd",
                {
                    name: nom,
                    email: email,
                    message: message
                }
            );

            alert("Merci " + nom + " ! Votre message a bien été envoyé.");

            formulaire.reset();

        } catch (erreur) {

            console.error("Erreur EmailJS :", erreur);

            alert("Impossible d'envoyer le message. Veuillez réessayer.");

        } finally {

            bouton.disabled = false;
            bouton.textContent = "Envoyer le message";

        }

    });

}