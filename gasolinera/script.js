document.addEventListener('DOMContentLoaded', () => {
  const container = document.body;
  const output = document.createElement('div');
  output.id = 'resultado';
  output.className = 'mt-3';
  const btn = document.createElement('button');
  btn.className = 'btn btn-primary';
  btn.textContent = 'Calcular importe';
  btn.addEventListener('click', () => {
    const claveRaw = prompt("Ingrese la clave del tipo de gasolina (A = Magna, B = Premium, C = Diesel):");
    if (claveRaw === null) return; // cancel
    const clave = claveRaw.trim().toUpperCase();
    const precios = { 'A': 7.00, 'B': 7.50, 'C': 5.00 };
    if (!precios.hasOwnProperty(clave)) {
      alert("Clave inválida. Use A, B o C.");
      return;
    }
    const litrosRaw = prompt("Ingrese la cantidad de litros consumidos (ej. 12.5):");
    if (litrosRaw === null) return;
    const litros = parseFloat(litrosRaw.replace(',', '.'));
    if (isNaN(litros) || litros <= 0) {
      alert("Cantidad de litros inválida.");
      return;
    }
    const precio = precios[clave];
    const total = litros * precio;
    const moneda = 'Q';
    const mensaje = `Tipo: ${clave} — Precio por litro: ${moneda}${precio.toFixed(2)}\nLitros: ${litros.toFixed(2)}\nTotal a pagar: ${moneda}${total.toFixed(2)}`;
    alert(mensaje);
    output.innerHTML = `<div class="alert alert-info"><pre style="margin:0">${mensaje}</pre></div>`;
  });
  container.appendChild(btn);
  container.appendChild(output);
});
