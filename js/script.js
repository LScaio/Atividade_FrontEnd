// ==============================
// Cacá Games - Script.js
// ==============================

// Espera toda a página carregar
$(document).ready(function () {

    // Evento ao enviar o formulário
    $("#formLogin").submit(function (event) {

        // Impede o envio do formulário
        event.preventDefault();

        // Captura os valores
        let email = $("#email").val().trim();
        let senha = $("#senha").val().trim();

        // Verifica se os campos estão vazios
        if (email === "" || senha === "") {

            alert("Preencha todos os campos!");

            return;
        }

        // Expressão regular para validar e-mail
        let emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailValido.test(email)) {

            alert("Digite um e-mail válido!");

            $("#email").focus();

            return;

        }

        // Verifica tamanho da senha
        if (senha.length < 6) {

            alert("A senha deve possuir pelo menos 6 caracteres.");

            $("#senha").focus();

            return;

        }

        // Login realizado
        alert("Login realizado com sucesso! Bem-vindo à Cacá Games!");

    });

    // Evento do botão Limpar
    $("button[type='reset']").click(function () {

        alert("Campos limpos!");

    });

    // Efeito ao passar o mouse sobre o card
    $(".card").hover(

        function () {

            $(this).css("transform", "scale(1.02)");

        },

        function () {

            $(this).css("transform", "scale(1)");

        }

    );

});