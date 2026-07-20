
emailjs.init({
    publicKey: "SUA_PUBLIC_KEY"
});


const formulario = document.getElementById("contato");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const parametros = {

        email: document.getElementById("email").value,

        mensagem: document.getElementById("mensagem").value

    };

    emailjs.send(
        "SEU_SERVICE_ID",
        "SEU_TEMPLATE_ID",
        parametros
    )
    .then(() => {

        alert("Mensagem enviada com sucesso!");

        formulario.reset();

    })
    .catch((erro)=>{

        console.log(erro);

        alert("Erro ao enviar.");

    });

});