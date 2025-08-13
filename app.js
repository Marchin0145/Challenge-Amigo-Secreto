let amigos=[];
let numeroAleatorio;

function agregarAmigo(){
    let nombreAmigo=document.getElementById("amigo");

    if(nombreAmigo.value==""){
        alert('Por favor, inserte un nombre.');
    }
    else{
        amigos.push(nombreAmigo.value);
        nombreAmigo.value='';
    }
    
    actualizarLista();
    }

function actualizarLista(){
    limpiarListaAmigos()
    var lista=document.getElementById("listaAmigos");
    amigos.forEach(nombre => {
        var item=document.createElement('li');
        item.textContent=nombre;
        lista.appendChild(item);
        
    });

}

function sortearAmigo(){
    if(amigos.length==0){
    alert('no ingreso ningun amigo');

    }
    else{
    generarNumeroAleatorio();
    var resultado=document.getElementById("resultado");
    resultado.innerHTML='';
    var item=document.createElement('li');
    item.textContent=amigos[numeroAleatorio]
    limpiarListaAmigos()
    limpiarArray()
    resultado.appendChild(item)
    }

}

function generarNumeroAleatorio(){numeroAleatorio=Math.floor(Math.random()*amigos.length);}
function limpiarListaAmigos(){
    document.getElementById("listaAmigos").innerHTML='';
    document.getElementById("resultado").innerHTML='';

}
function limpiarArray(){
    amigos.length=0
}

