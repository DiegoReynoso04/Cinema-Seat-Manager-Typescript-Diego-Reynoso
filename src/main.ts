// 1. Tipos e interfaces globales
type Estado = 0 | 1;

type Conteo = {
  libres: number;
  ocupados: number;
};

type Posicion = {
  fila: number;
  columna: number;
};

// 2. Declaración de variables y constantes de la sala
const FILAS = 8;
const COLUMNAS = 10;
const ANCHO_CELDA = 3;
const ANCHO_NUMERO_FILA = 2; 

// Creación de la matriz inicial rellena de ceros (todos los asientos libres)
const sala: Estado[][] = Array.from({ length: FILAS }, () =>
  Array.from({ length: COLUMNAS }, () => 0)
);


/**
 * Muestra la matriz de la sala formateada en consola con cabeceras de filas y columnas.
 * @param matriz Matriz de la sala con estados 0 (libre) o 1 (ocupado)
 */
function mostrarSala(matriz: Estado[][]): void {
  let encabezado = "   ";
  for (let e = 0; e < matriz[0].length; e++) {
    encabezado += String(e + 1).padStart(ANCHO_CELDA, " ");
  }
  console.log(encabezado);

  for (let f = 0; f < matriz.length; f++) {
    const numeroFila = String(f + 1).padStart(ANCHO_NUMERO_FILA, " "); 
    let filaTexto = numeroFila + " ";

    for (let c = 0; c < matriz[f].length; c++) {
      const estado = matriz[f][c] === 0 ? "L" : "X"; 
      filaTexto += estado.padStart(ANCHO_CELDA, " ");
    }

    console.log(filaTexto);
  }
}

/**
 * Reserva un asiento en la sala.
 * @param matriz Matriz de la sala (0 = libre, 1 = ocupado)
 * @param fila Número de fila introducido por el usuario (1-based)
 * @param columna Número de columna introducido por el usuario (1-based)
 * @returns boolean indicando si la reserva fue exitosa
 */
function reservarAsiento(matriz: Estado[][], fila: number, columna: number): boolean {
  if (!Number.isInteger(fila) || !Number.isInteger(columna)) {
    console.log("Error: La fila y la columna deben ser números enteros.");
    return false;
  }

  const fIndex = fila - 1;
  const cIndex = columna - 1;

  if (fIndex < 0 || fIndex >= matriz.length || cIndex < 0 || cIndex >= matriz[fIndex].length) {
    console.log(`Error: El asiento [Fila ${fila}, Columna ${columna}] no existe.`);
    return false;
  }

  if (matriz[fIndex][cIndex] === 1) {
    console.log(`Error: El asiento [Fila ${fila}, Columna ${columna}] ya está ocupado.`);
    return false;
  }

  matriz[fIndex][cIndex] = 1;
  console.log(`Éxito: Asiento [Fila ${fila}, Columna ${columna}] reservado correctamente.`);
  return true;
}
/**
 * Cuenta la cantidad de asientos libres y ocupados en la sala.
 * @param matriz Matriz de la sala con estados 0 (libre) o 1 (ocupado)
 * @returns Objeto Conteo con el desglose de libres y ocupados
 */

function contarAsientos(matriz: Estado[][]): Conteo {
  let ocupados = 0;
  let libres = 0;

  for (let f = 0; f < matriz.length; f++) {
    for (let c = 0; c < matriz[f].length; c++) {
      if (matriz[f][c] === 1) {
        ocupados++;
      } else {
        libres++;
      }
    }
  }

  return { libres, ocupados };
}

// 4. Pruebas y ejecuciones
reservarAsiento(sala, 1, 1);   // Reserva el primer asiento
reservarAsiento(sala, 1, 1);   // Intenta reservarlo de nuevo (debe avisar que está ocupado)
reservarAsiento(sala, 10, 5);  // Fila inexistente
reservarAsiento(sala, 1, 99);  // Columna inexistente 
reservarAsiento(sala, 15.5, 1); // Número decimal

mostrarSala(sala);

const resultado = contarAsientos(sala);
console.log(`Libres: ${resultado.libres} | Ocupados: ${resultado.ocupados}`);

/**
 * Busca la primera pareja de asientos contiguos libres en la misma fila.
 * @param matriz Matriz de la sala
 * @returns Posicion con las coordenadas (1-based) de la primera casilla del par, o null si no hay disponibles.
 */
function buscarAsientosContiguos(matriz: Estado[][]): Posicion | null {
  for (let f = 0; f < matriz.length; f++) {
    for (let c = 0; c < matriz[f].length - 1; c++) {
      if (matriz[f][c] === 0 && matriz[f][c + 1] === 0) {
        return { fila: f + 1, columna: c + 1 };
      }
    }
  }
  return null;
}

console.log("Primera pareja disponible:", buscarAsientosContiguos(sala));

reservarAsiento(sala, 1, 2);
reservarAsiento(sala, 1, 3);

console.log("Nueva pareja disponible:", buscarAsientosContiguos(sala));

export {};