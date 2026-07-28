// Cria o coração
    
   
const conteudo = document.getElementById("amor");
const texto = document.getElementById("texto");

let indice = 0;
let intervalo = null;

document.getElementById("btnComecar").onclick = function () {

    this.style.display = "none";

    mostrarFrase();

    intervalo = setInterval(mostrarFrase, 5000);

};
const botao = document.getElementById("btnComecar")






function mostrarFrase(){

    texto.style.opacity = 0;

    setTimeout(() => {

        texto.innerHTML = frases[indice];
        texto.style.opacity = 1;

        indice++;

        if (indice >= frases.length) {

            clearInterval(intervalo);

            setTimeout(() => {
                location.reload();
            }, 5000);

        }

    }, 500);

}

 




for(let i=0;i<30;i++){
    const c=document.createElement("div");
    c.className="coracao-decoracao";
    c.innerHTML="❤";

    c.style.left=(Math.random()*100)+"%";
    c.style.top=(Math.random()*100)+"%";
    c.style.animationDelay=(Math.random()*2)+"s";

    document.body.appendChild(c);
}

const frases = [

`Voçê faz meus dias 
mais alegres ♥`,

`Voçê prende minha 
atenção em 
tudo que faz...♥`,

`Voçê é quem me encanta
todos os dias♥`,

`Voçê é a razão 
do meu sorriso
♥`,

`Sua personalidade
me facina ♥`,

`Fico honrado de te
dar os parabéns no seu
aniversário ♥`,

`Aproveita seu dia 
meu amor ♥♥♥`,

`Eu Te Amo de mais!!!`

];