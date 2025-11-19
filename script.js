const quantcookies = document.querySelector("#quant-cookies")
const imgcookie = document.querySelector("#img-cookie")

//valor do placar
let valorQuantCookies = 0
quantcookies.value = valorQuantCookies

imgcookie.addEventListener("click", atualizarjogo)

function atualizarQuantCookies(){
    //atualizando valor do placar
    valorQuantCookies = valorQuantCookies + 1 
    //Mostrando novo valor do placar
    quantcookies.value = valorQuantCookies
}


function atualizarjogo(){
    
    atualizarQuantCookies()

    if(valorQuantCookies>=100){
        const autoclick = document.querySelector("#autoclick");
        autoclick.style.borderColor = "blue";
    }
    if(valorQuantCookies>=50){
        const autoclick = document.querySelector("#geromel");
        geromel.style.borderColor = "blue";
    }
    
}