// Se importan los mazos existentes
import {
  comfortableNatures,
  verdantNatures,
  liminalNatures,
  sprawlingNatures,
  lonelyNatures,
  desolateNatures
} from './mazos.js';
// Se importa el prompt-sync para leer las entradas del usuario
import promptSync from 'prompt-sync';
// Se inicializa el prompt para leer las entradas del usuario
const prompt = promptSync({ sigint: true });
// Se inicializa el indice de la carta actual
let index = 0;

// Esta funcion usa los arreglos de mazos existentes y los baraja aleatoriamente, retornando un arreglo de mazos barajados
const barajarMazos = () => {
  // Se crea un arreglo de mazos existentes
  const mazosBarajados = [
    [...comfortableNatures],
    [...verdantNatures],
    [...liminalNatures],
    [...sprawlingNatures],
    [...lonelyNatures],
    [...desolateNatures],
  ];

  // Se barajan los mazos
  for (const mazo of mazosBarajados) {
    for (let i = mazo.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mazo[i], mazo[j]] = [mazo[j], mazo[i]];
    }
  }
  // Se retorna el arreglo de mazos barajados
  return mazosBarajados;
};

// Esta funcion imprime los mazos disponibles
const imprimirMazos = (mazos) => {
  // Se retorna el string con los mazos disponibles separados por comas
  return `\nMazos disponibles: ${mazos
    .map((mazo) => mazo[0]?.categoria ?? 'Mazo vacío')
    .join(', ')}`
}

// Esta funcion recibe un arreglo de mazos y descarta 3 mazos que el usuario seleccione
const descartarMazos = (mazos) => {
  // Se crea un nuevo arreglo de mazos
  let mazosNuevos = [...mazos];
  // Se inicializa la opcion seleccionada
  let opcion = "";
  // Se inicializa el contador de mazos descartados
  let contador = 0;
  // Se ejecuta mientras los mazos descartados sean menor a 3
  while (contador < 3) {
    // Se imprime el menu de mazos disponibles para descartar
    console.log(menuMazosAEliminar(mazosNuevos));
    // Se lee la opcion seleccionada por el usuario
    opcion = prompt('Escriba el numero de la opcion que desea: ').trim();
    // Se convierte la opcion seleccionada a un numero entero
    const idx = Number.parseInt(opcion, 10) - 1;
    // Se verifica si la opcion seleccionada es un numero entero y si es mayor o igual a 0 y menor al numero de mazos disponibles
    if (Number.isInteger(idx) && idx >= 0 && idx < mazosNuevos.length) {
      // Se obtiene la categoria del mazo seleccionado y se elimina el mazo seleccionado del arreglo
      const categoria = mazosNuevos[idx][0]?.categoria ?? 'Mazo';
      mazosNuevos.splice(idx, 1);
      // Se imprime el mazo eliminado
      console.log(`Mazo eliminado: ${categoria}`);
      // Se incrementa el contador de mazos descartados
      contador++;
    } else {
      // Se imprime un mensaje de error si la opcion seleccionada no es un numero entero o es mayor o igual a 0 y menor al numero de mazos disponibles
      console.log("Opción inválida");
    }
  }
  console.log(imprimirMazos(mazosNuevos));
  return mazosNuevos;
}

// Esta funcion crea un iterador para recorrer las cartas de cada mazo
const crearIterador = (mazos) => {
  // Se verifica si el indice de la carta actual es menor al numero de cartas de cada mazo
  if (index < mazos[0].length) {
    // Se obtiene la carta actual de cada mazo
    const result = {
      mazoA: mazos[0][index],
      mazoB: mazos[1][index],
      mazoC: mazos[2][index],
      done: false
    };
    // Se incrementa el indice de la carta actual
    index++;
    // Se retorna la carta actual
    return result;
  } else {
    // Se retorna un mensaje de error si no hay mas cartas
    return { done: true, message: "No quedan más cartas." };
  }
}

// Esta funcion imprime las cartas obtenidas y retorna un objeto con las cartas obtenidas
const imprimirCartas = (cartas) => {
  // Se verifica si ya no hay mas cartas
  if (cartas.done) {
    // Se imprime un mensaje de error si no hay mas cartas
    console.log(cartas.message ?? "No quedan más cartas.");
    // Se retorna
    return;
  }
  // Se imprime las cartas obtenidas
  console.log(`\n===Cartas===\n\n${cartas.mazoA.nombre} de ${cartas.mazoA.categoria}\n${cartas.mazoB.nombre} de ${cartas.mazoB.categoria}\n${cartas.mazoC.nombre} de ${cartas.mazoC.categoria}`);
  // Se retorna el objeto con las cartas obtenidas
  return cartas;
};

const playGame = () => {
  // Se barajan los mazos
  let gruposBarajados = barajarMazos();
  // Se inicializa la opcion seleccionada
  let opcion = "";
  // Se ejecuta mientras la opcion seleccionada no sea 0
  do {
    // Se imprime el menu principal
    console.log(menuPrincipal);
    // Se lee la opcion seleccionada por el usuario
    opcion = prompt('Escriba el numero de la opcion que desea: ').trim();
    // Se verifica la opcion seleccionada
    switch (opcion) {
      case "1": // Descartar 3 mazos
        gruposBarajados = descartarMazos(gruposBarajados);
        break;
      case "2": // Obtener 1 carta de cada mazo
        imprimirCartas(crearIterador(gruposBarajados));
        break;
      case "3": // Ver mazos disponibles
        console.log(imprimirMazos(gruposBarajados));
        break;
      case "0": // Salir del juego
        console.log("Finalizar juego");
        break;
      default:
        console.log("Opción inválida");
    }
  } while (opcion !== "0");
}

// Se define el menu principal
const menuPrincipal = `\n===Menu===\n
  1. Eliminar 3 mazos
  2. Obtener 1 carta de cada mazo
  3. Ver mazos disponibles
  0. Salir del juego\n`

// Se define el menu de mazos disponibles para descartar
const menuMazosAEliminar = (mazosAEliminar) => {
  return `\n===Mazos disponibles para descartar===\n
  ${mazosAEliminar
    .map((mazo, index) => `${index + 1}. Eliminar ${mazo[0]?.categoria ?? 'Mazo vacío'}`)
    .join('\n')}
  \n`;
};

playGame();