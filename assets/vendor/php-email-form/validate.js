(function () {
  "use strict";

  let forms = document.querySelectorAll('.php-email-form');

  forms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      let phoneNumber = "22382980959"; // <-- Mets ici ton numéro WhatsApp (sans le +, sans espaces)
      
      // Récupération des champs du formulaire
      let name = form.querySelector('input[name="name"]').value;
      let email = form.querySelector('input[name="email"]').value;
      let subject = form.querySelector('input[name="subject"]').value;
      let message = form.querySelector('textarea[name="message"]').value;

      // Construction du message à envoyer
      let text = `👋 Bonjour, je suis ${name}%0AEmail : ${email}%0AObjet : ${subject}%0A%0A${message}`;

      // Création du lien WhatsApp
      let url = `https://wa.me/${22382980959}?text=${text}`;

      // Redirection vers WhatsApp
      window.open(url, '_blank');
    });
  });

})();
