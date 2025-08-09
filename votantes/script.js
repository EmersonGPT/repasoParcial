document.addEventListener('DOMContentLoaded', () => {
  const container = document.body;
  const output = document.createElement('div');
  output.id = 'resultado';
  output.className = 'mt-3';
  const btn = document.createElement('button');
  btn.className = 'btn btn-primary';
  btn.textContent = 'Registrar ciudadanos (prompt)';
  btn.addEventListener('click', () => {
    // estadisticas
    const departamentos = { 'HUEHUETENANGO': {count:0, adults:0, minors:0, ageSum:0},
                            'QUETZALTENANGO': {count:0, adults:0, minors:0, ageSum:0},
                            'GUATEMALA': {count:0, adults:0, minors:0, ageSum:0} };
    let totalEntries = 0;
    while (true) {
      let deptRaw = prompt("Ingrese el departamento (HUEHUETENANGO, QUETZALTENANGO, GUATEMALA) o SALIR para terminar:");
      if (deptRaw === null) { // user cancelled -> ask again or exit? we'll ask again
        if (!confirm('¿Desea cancelar el registro y volver al menú?')) continue;
        else break;
      }
      const dept = deptRaw.trim().toUpperCase();
      if (dept === 'SALIR') break;
      if (!departamentos.hasOwnProperty(dept)) {
        alert('Departamento inválido. Ingrese HUEHUETENANGO, QUETZALTENANGO, GUATEMALA o SALIR.');
        continue;
      }
      // pedir edad
      let edadRaw = prompt(`Ingrese la edad del ciudadano de ${dept}:`);
      if (edadRaw === null) { alert('Entrada cancelada. No se registró este ciudadano.'); continue; }
      const edad = parseInt(edadRaw, 10);
      if (isNaN(edad) || edad < 0) { alert('Edad inválida. Debe ser un número entero positivo.'); continue; }
      // actualizar estadísticas
      departamentos[dept].count += 1;
      departamentos[dept].ageSum += edad;
      if (edad >= 18) departamentos[dept].adults += 1;
      else departamentos[dept].minors += 1;
      totalEntries += 1;
      // mostrar mensaje si puede votar
      if (edad >= 18) alert('Puede votar (mayor de edad).');
      else alert('No puede votar (menor de edad).');
    }
    // al finalizar mostrar las 13 items
    const depts = Object.keys(departamentos);
    let overallSumAges = 0, overallCount = 0;
    let html = '<div class="alert alert-info"><h5>Resultados:</h5><ol>';
    let index = 1;
    for (const d of depts) {
      const data = departamentos[d];
      html += `<li>Cuantos ciudadanos pertenecen a ${capitalize(d)}: ${data.count}</li>`;
      index++;
    }
    for (const d of depts) {
      const data = departamentos[d];
      html += `<li>Cuantos ciudadanos de ${capitalize(d)} son mayores de edad: ${data.adults}</li>`;
      index++;
    }
    for (const d of depts) {
      const data = departamentos[d];
      html += `<li>Cuantos ciudadanos de ${capitalize(d)} son menores de edad: ${data.minors}</li>`;
      index++;
    }
    for (const d of depts) {
      const data = departamentos[d];
      const avg = data.count ? (data.ageSum / data.count).toFixed(2) : 'N/A';
      html += `<li>Promedio de edades de ${capitalize(d)}: ${avg}</li>`;
      overallSumAges += data.ageSum;
      overallCount += data.count;
      index++;
    }
    const promedioGeneral = overallCount ? (overallSumAges / overallCount).toFixed(2) : 'N/A';
    html += `<li>Promedio general de los tres departamentos: ${promedioGeneral}</li>`;
    html += '</ol></div>';
    output.innerHTML = html;
  });
  container.appendChild(btn);
  container.appendChild(output);

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase().replace(/_/g,' ');
  }
});
