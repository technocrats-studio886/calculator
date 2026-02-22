function handdleClickNumber(number) {
    const input = document.getElementById('input');
    input.value += number;
}




function handleClickClear() {    
    const input = document.getElementById('input');
    input.value = '';
}

function handleClickEqual() {
    const input = document.getElementById('input');
    try {
        input.value = eval(input.value);
    } catch (error) {
        input.value = 'Error';
    }
}

function handleClickOperator(operator) {
    const input = document.getElementById('input');
    input.value += operator;
}
function handleClickBackspace() {
    const input = document.getElementById('input');
    input.value = input.value.slice(0, -1);
}

function handleClickDot() {
    const input = document.getElementById('input');
    if (!input.value.includes('.')) {
        input.value += '.';
    }
}
document.querySelectorAll('.btn-number').forEach(button => {
    button.addEventListener('click', () => {
        handdleClickNumber(button.innerText);
    });
});


document.getElementById('clear').addEventListener('click', handleClickClear);

document.getElementById('equal').addEventListener('click', handleClickEqual);

document.querySelectorAll('.btn-operator').forEach(button => {
    button.addEventListener('click', () => {
        handleClickOperator(button.innerText);
    })
});

document.getElementById('backspace').addEventListener('click', handleClickBackspace);

document.getElementById('dot').addEventListener('click', handleClickDot);