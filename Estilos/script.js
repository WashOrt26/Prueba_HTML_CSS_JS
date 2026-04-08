
function cargarPagina(archivo) {
    const iframe = document.getElementById('contenidoIframe');
    if (iframe) {
        iframe.src = archivo;
    }
}

// calculadora

let pantalla = '';

function agregarNumero(valor) {
    const display = document.getElementById('pantalla');
    if (display) {
        pantalla += valor;
        display.value = pantalla;
    }
}

function agregarOperador(operador) {
    const display = document.getElementById('pantalla');
    if (display && pantalla && !pantalla.endsWith(' ')) {
        pantalla += ' ' + operador + ' ';
        display.value = pantalla;
    }
}

function calcular() {
    const display = document.getElementById('pantalla');
    if (display) {
        try {
            pantalla = String(eval(pantalla));
            display.value = pantalla;
        } catch (error) {
            display.value = 'Error';
            pantalla = '';
        }
    }
}

function limpiar() {
    const display = document.getElementById('pantalla');
    if (display) {
        pantalla = '';
        display.value = '';
    }
}

function borrarUltimo() {
    const display = document.getElementById('pantalla');
    if (display) {
        pantalla = pantalla.slice(0, -1);
        display.value = pantalla;
    }
}