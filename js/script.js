// ======================================
// CONFIGURAÇÕES
// ======================================

const whatsappNumber = "5511948782845";


// ======================================   
// BOTÕES DO WHATSAPP
// ======================================

const whatsappButtons =
    document.querySelectorAll(".whatsapp-link");


whatsappButtons.forEach(button => {

    button.addEventListener("click", function(event) {

        event.preventDefault();


        const service =
            this.dataset.service;


        let message;


        if (service) {

            message =
                `Olá! Gostaria de agendar o serviço de ${service} no PetBeto.`;

        } else {

            message =
                "Olá! Gostaria de saber mais sobre os serviços do PetBeto.";

        }


        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        window.open(
            whatsappURL,
            "_blank"
        );

    });

});