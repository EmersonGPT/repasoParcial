document.addEventListener('DOMContentLoaded', () => {
  const container = document.body;
  const output = document.createElement('div');
  output.id = 'resultado';
  output.className = 'mt-3';
  const btn = document.createElement('button');
  btn.className = 'btn btn-primary';
  btn.textContent = 'Ingresar 15 cursos y notas';
  btn.addEventListener('click', () => {
    const N = 15;
    let count0_40 = 0, count41_70 = 0, count71_100 = 0;
    let sum0_40 = 0, sum41_70 = 0, sum71_100 = 0;
    let totalCount = 0, totalSum = 0;
    for (let i = 1; i <= N; i++) {
      let nombre = prompt(`Ingrese el nombre del curso #${i}:`);
      if (nombre === null) { if (!confirm('Cancelar entrada completa? Pulse Aceptar para cancelar todo.')) { i--; continue; } else break; }
      let notaRaw = prompt(`Ingrese la nota del curso "${nombre}" (0-100):`);
      if (notaRaw === null) { if (!confirm('Cancelar entrada completa?')) { i--; continue; } else break; }
      let nota = parseFloat(notaRaw.replace(',', '.'));
      if (isNaN(nota) || nota < 0 || nota > 100) { alert('Nota inválida. Debe estar entre 0 y 100.'); i--; continue; }
      totalCount++; totalSum += nota;
      if (nota <= 40) { count0_40++; sum0_40 += nota; }
      else if (nota <= 70) { count41_70++; sum41_70 += nota; }
      else { count71_100++; sum71_100 += nota; }
    }
    const avg71_100 = count71_100 ? (sum71_100 / count71_100).toFixed(2) : 'N/A';
    const avgTotal = totalCount ? (totalSum / totalCount).toFixed(2) : 'N/A';
    output.innerHTML = `
      <div class="alert alert-info">
        <strong>a.</strong> Cantidad notas 0-40: ${count0_40}<br>
        <strong>b.</strong> Cantidad notas 41-70: ${count41_70}<br>
        <strong>c.</strong> Cantidad notas 71-100: ${count71_100}<br>
        <strong>d.</strong> Suma notas 0-40: ${sum0_40.toFixed(2)}<br>
        <strong>e.</strong> Suma notas 41-70: ${sum41_70.toFixed(2)}<br>
        <strong>f.</strong> Suma notas 71-100: ${sum71_100.toFixed(2)}<br>
        <strong>g.</strong> Cantidad total de notas ingresadas: ${totalCount}<br>
        <strong>h.</strong> Suma de todas las notas: ${totalSum.toFixed(2)}<br>
        <strong>i.</strong> Promedio notas 71-100: ${avg71_100}<br>
        <strong>j.</strong> Promedio general de todas las notas: ${avgTotal}
      </div>`;
  });
  container.appendChild(btn);
  container.appendChild(output);
});
