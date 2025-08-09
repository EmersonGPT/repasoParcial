document.addEventListener('DOMContentLoaded', () => {
  const container = document.body;
  const output = document.createElement('div');
  output.id = 'resultado';
  output.className = 'mt-3';
  const btn = document.createElement('button');
  btn.className = 'btn btn-primary';
  btn.textContent = 'Calcular IMC';
  btn.addEventListener('click', () => {
    const pesoRaw = prompt("Ingrese el peso en kilogramos (ej. 70.5):");
    if (pesoRaw === null) return;
    const peso = parseFloat(pesoRaw.replace(',', '.'));
    if (isNaN(peso) || peso <= 0) { alert('Peso inválido.'); return; }
    const alturaRaw = prompt("Ingrese la altura en metros (ej. 1.75):");
    if (alturaRaw === null) return;
    const altura = parseFloat(alturaRaw.replace(',', '.'));
    if (isNaN(altura) || altura <= 0) { alert('Altura inválida.'); return; }
    const imc = peso / (altura * altura);
    let diagnostico = '';
    if (imc < 16) diagnostico = 'Criterio de ingreso en hospital';
    else if (imc < 17) diagnostico = 'Infrapeso';
    else if (imc < 18) diagnostico = 'Bajo peso';
    else if (imc < 25) diagnostico = 'Peso normal (saludable)';
    else if (imc < 30) diagnostico = 'Sobrepeso (obesidad de grado I)';
    else if (imc < 35) diagnostico = 'Sobrepeso crónico (obesidad de grado II)';
    else if (imc < 40) diagnostico = 'Obesidad premórbida (obesidad de grado III)';
    else diagnostico = 'Obesidad mórbida (obesidad de grado IV)';
    const mensaje = `IMC: ${imc.toFixed(2)} — ${diagnostico}`;
    alert(mensaje);
    output.innerHTML = `<div class="alert alert-info">${mensaje}</div>`;
  });
  container.appendChild(btn);
  container.appendChild(output);
});
