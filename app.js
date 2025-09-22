let amigos = [];

// Función para agregar amigos a la lista
function agregarAmigo() {
  let input = document.getElementById("amigo");
  let nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, ingresa un nombre válido");
    return;
  }

  amigos.push(nombre);
  input.value = "";

  mostrarLista();
}

// Función para mostrar la lista de amigos en pantalla
function mostrarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    let li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

// Función para sortear un amigo secreto
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Agrega al menos un amigo para sortear");
    return;
  }

  let indice = Math.floor(Math.random() * amigos.length);
  let amigoSecreto = amigos[indice];

  let resultado = document.getElementById("resultado");
  resultado.innerHTML = ""; // limpiar resultados previos

  let li = document.createElement("li");
  li.textContent = "🎉 El amigo secreto es: " + amigoSecreto;
  resultado.appendChild(li);
}
