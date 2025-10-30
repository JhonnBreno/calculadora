const numeros = document.querySelectorAll('.numero');
const operadores = document.querySelectorAll('.operador');
const resultado = document.querySelector('.resultado');

numeros.forEach(numero => {
    numero.addEventListener('click', () => {
        resultado.textContent += numero.textContent;
    });
})
operadores.forEach(operador => {
    operador.addEventListener('click', () => {
        if (operador.textContent === '=') {
            try {
                const expressao = resultado.textContent.replace(/x/g, '*');
                resultado.textContent = eval(expressao);
            } catch {
                resultado.textContent = 'Erro';
            }
        } else if (operador.textContent === 'C') {
            resultado.textContent = '';
        } else {
            resultado.textContent += operador.textContent;
        }
    });
})