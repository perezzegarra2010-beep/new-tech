const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(enlace => {

    enlace.addEventListener("click", function(e){

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if(destino){

            destino.scrollIntoView({

                behavior:"auto"

            });

        }

    });

});

const botones = document.querySelectorAll("button");

botones.forEach(boton=>{

    boton.addEventListener("click",()=>{

        console.log("Botón presionado");

    });

});