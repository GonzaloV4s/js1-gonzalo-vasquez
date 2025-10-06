
const precio = 400000;

// elementos
const cantidad = document.querySelector('.cantidad');
const total = document.querySelector('.valor-total');
const btnAumentar = document.getElementById('btnAumentar');
const btnDisminuir = document.getElementById('btnDisminuir');

// btn +
btnAumentar.addEventListener('click', () => {
  let valor = Number(cantidad.innerHTML);
  valor++;
  cantidad.innerHTML = valor;
  total.innerHTML = valor * precio;
});

// btn -
btnDisminuir.addEventListener('click', () => {
  let valor = Number(cantidad.innerHTML);
  if (valor > 0) { 
    valor--;
    cantidad.innerHTML = valor;
  }
  total.innerHTML = valor * precio;
});
