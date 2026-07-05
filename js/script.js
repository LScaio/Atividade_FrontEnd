const formLogin = document.getElementById("formLogin");

if (formLogin) {

    formLogin.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value.trim();
        const mensagem = document.getElementById("mensagem");

        mensagem.innerHTML = "";

        const emailValido = /^[^\s@]+@[^\s@]+\.com$/i;

        if (!emailValido.test(email)) {

            mensagem.innerHTML = "<span style='color:#ff5f5f'>Digite um e-mail válido.</span>";

            return;

        }

        if (senha.length < 8) {

            mensagem.innerHTML = "<span style='color:#ff5f5f'>A senha deve possuir pelo menos 8 caracteres.</span>";

            return;

        }

        mensagem.innerHTML = "<span style='color:#33ff99'>Login realizado com sucesso! Redirecionando...</span>";

        setTimeout(() => {

            window.location.href = "index.html";

        }, 1500);

    });

}