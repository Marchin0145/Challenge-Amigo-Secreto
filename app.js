let amigos=[];

function agregarAmigo(){
    let nombreAmigo=document.getElementById("amigo").value;

    if(nombreAmigo==""){
        alert('Por favor, inserte un nombre.');
    }
    else{
        amigos.push(nombreAmigo);
    }
    ActualizarLista();
    }

function ActualizarLista(){
    var lista=document.getElementById("listaAmigos");
    lista.innerHTML='';
    amigos.forEach(nombre => {
        var item=document.createElement('li');
        item.textContent=nombre;
        lista.appendChild(item);
        
    });

}

