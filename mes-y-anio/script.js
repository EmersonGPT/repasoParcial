document.addEventListener('DOMContentLoaded', () => {
  const container = document.body;
  const output = document.createElement('div');
  output.id = 'resultado';
  output.className = 'mt-3';
  const btn = document.createElement('button');
  btn.className = 'btn btn-primary';
  btn.textContent = 'Ingresar mes y año';
  btn.addEventListener('click', () => {
    const mesRaw = prompt("Ingrese el número del mes (1-12):");
    if (mesRaw === null) return;
    const mes = parseInt(mesRaw, 10);
    if (isNaN(mes) || mes < 1 || mes > 12) {
      alert("Mes inválido. Debe ser un número entre 1 y 12.");
      return;
    }
    const anioRaw = prompt("Ingrese el año (ej. 2024):");
    if (anioRaw === null) return;
    const anio = parseInt(anioRaw, 10);
    if (isNaN(anio) || anio <= 0) {
      alert("Año inválido.");
      return;
    }
    const nombres = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const mesNombre = nombres[mes-1];
    // calcular dias
    let dias;
    if (mes === 2) {
      // año biciesto?
      const esBiciesto = (anio % 400 === 0) || (anio % 4 === 0 && anio % 100 !== 0);
      dias = esBiciesto ? 29 : 28;
    } else if ([4,6,9,11].includes(mes)) {
      dias = 30;
    } else {
      dias = 31;
    }
    const mensaje = `${mesNombre} de ${anio} tiene ${dias} días.`;
    alert(mensaje);
    output.innerHTML = `<div class="alert alert-info">${mensaje}</div>`;
  });
  container.appendChild(btn);
  container.appendChild(output);
});
