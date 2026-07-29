let operando1 = '';
let operacionActual = null;
const pantalla = document.getElementById('pantalla');
let resetPantalla = false;

function agregarNumero(numero) {
    if (numero === '.' && pantalla.innerText.includes('.') && !resetPantalla) return;
    
    if (pantalla.innerText === '0' || resetPantalla) {
        pantalla.innerText = numero === '.' ? '0.' : numero;
        resetPantalla = false;
    } else {
        pantalla.innerText += numero;
    }
}

function setOperacion(op) {
    if (operacionActual !== null && !resetPantalla) {
        calcular();
    }
    operando1 = pantalla.innerText;
    operacionActual = op;
    resetPantalla = true;
}

function calcular() {
    if (operacionActual === null || resetPantalla) return;
    
    let operando2 = pantalla.innerText;
    let resultado;
    const n1 = parseFloat(operando1);
    const n2 = parseFloat(operando2);

    switch (operacionActual) {
        case '+': resultado = n1 + n2; break;
        case '-': resultado = n1 - n2; break;
        case '*': resultado = n1 * n2; break;
        case '/': 
            if (n2 === 0) {
                resultado = 'Error';
            } else {
                resultado = n1 / n2;
            }
            break;
    }

    if (typeof resultado === 'number') {
        resultado = Math.round(resultado * 10000000) / 10000000;
    }

    pantalla.innerText = resultado;
    operacionActual = null;
    operando1 = '';
    resetPantalla = true;
}

function limpiar() {
    pantalla.innerText = '0';
    operando1 = '';
    operacionActual = null;
    resetPantalla = false;
}