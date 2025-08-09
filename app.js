let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = []; 
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('P', `Acertaste el numero en ${intentos}  ${intentos == 1 ? 'Vez : ' : 'Veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');

    } else { 
      // El usuario no acerto 
      if (numeroDeUsuario < numeroSecreto) {
        asignarTextoElemento('P', 'El número secreto es mayor que el indicado');
      } else {
        asignarTextoElemento('P', 'El número secreto es menor que el indicado');
      }
      intentos++;
      limpiarIntentos();
   
    }
    return; 
}

function limpiarIntentos() { 

  document.querySelector('#valorUsuario').value = '';

}

function generarNumeroSecreto() {
  let NumeroGenerar =   Math.floor(Math.random()*numeroMaximo)+1; 
  console.log(NumeroGenerar);
  console.log(listaNumerosSorteados);

  // si ya se sorteo todos los numero  
  if (listaNumerosSorteados.length == numeroMaximo) {
    asignarTextoElemento('P', 'No hay más números disponibles para jugar');
    return;
  }
  // si el numero generado esta en la lista,
  if (listaNumerosSorteados.includes(NumeroGenerar)) {
    // volver a generar un numero
    return generarNumeroSecreto();

  } else {
    // agregar el numero a la lista
    listaNumerosSorteados.push(NumeroGenerar);
    // retornar el numero generado
    return NumeroGenerar;
  }

} 

function mensajesIniciales() {
  asignarTextoElemento('h1','Juego del número secreto!');
  asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo} `);
  numeroSecreto = generarNumeroSecreto();
  console.log(numeroSecreto);
  intentos = 1;
}

function reinicarjuego() { 

  // limpiarcaja
  limpiarIntentos();
  // Mensaje de inicio
  mensajesIniciales();
  // Generar un nuevo número secreto
  // Reiniciar el contador de intentos
  document.querySelector('#reiniciar').setAttribute('disabled', 'true');
  // desactivar el botón de reinicio 
  // inicializar el nunero de intentos 
  
} 
mensajesIniciales();

