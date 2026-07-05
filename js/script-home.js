const btnTopo = document.getElementById("btnTopo");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        btnTopo.style.display = "block";

    }else{

        btnTopo.style.display = "none";

    }

});

btnTopo.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

const pesquisa = document.querySelector(".barra-pesquisa input");

pesquisa.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        e.preventDefault();

        const valor = pesquisa.value.toLowerCase();

        if(valor.includes("mouse")){

            document.querySelector("#categorias").scrollIntoView({

                behavior:"smooth"

            });

        }

        else if(valor.includes("rtx")){

            document.querySelector("#novidades").scrollIntoView({

                behavior:"smooth"

            });

        }

        else{

            alert("Produto não encontrado.");

        }

    }

});

let contador = 0;

const numero = document.getElementById("contadorCarrinho");

document.querySelectorAll(".btn-comprar").forEach(botao=>{

    botao.addEventListener("click",()=>{

        contador++;

        numero.textContent = contador;

    });

});

document.querySelectorAll(".favorito").forEach(botao=>{

    botao.addEventListener("click",()=>{

        botao.classList.toggle("ativo");

    });

});

const cards = document.querySelectorAll(".animar");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("mostrar");

        }

    });

});

cards.forEach(card=>{

    observer.observe(card);

});

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        navbar.classList.add("navbar-scroll");

    }

    else{

        navbar.classList.remove("navbar-scroll");

    }

});

const hora = new Date().getHours();

let texto = "";

if(hora<12){

    texto="Bom dia";

}

else if(hora<18){

    texto="Boa tarde";

}

else{

    texto="Boa noite";

}

document.getElementById("saudacao").textContent = texto + ", Gamer!";

const pessoas = Math.floor(Math.random()*80)+120;

document.getElementById("visitantes").textContent =

`${pessoas} pessoas online`;