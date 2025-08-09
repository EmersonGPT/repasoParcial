document.addEventListener('DOMContentLoaded', () => {
  const marcas = ['Toyota','Honda','Ford','Chevrolet','Nissan','Kia','Hyundai','Mazda','Volkswagen','BMW'];
  const container = document.body;
  const output = document.createElement('div');
  output.id = 'resultado';
  output.className = 'mt-3';
  const btn = document.createElement('button');
  btn.className = 'btn btn-primary';
  btn.textContent = 'Mostrar recorridos del vector';
  btn.addEventListener('click', () => {
    let html = '<div class="alert alert-info"><h5>Recorridos</h5>';
    // for..in (indices)
    html += '<strong>for..in (indices y marcas):</strong><br><ul>';
    for (const idx in marcas) {
      html += `<li>\${idx}: \${marcas[idx]}</li>`;
    }
    html += '</ul>';
    // for..of (valores)
    html += '<strong>for..of (valores):</strong><br><ul>';
    for (const marca of marcas) {
      html += `<li>\${marca}</li>`;
    }
    html += '</ul>';
    // for tradicional ascendente
    html += '<strong>for tradicional (ascendente):</strong><br><ul>';
    for (let i=0;i<marcas.length;i++) {
      html += `<li>\${marcas[i]}</li>`;
    }
    html += '</ul>';
    // for tradicional descendente
    html += '<strong>for tradicional (descendente):</strong><br><ul>';
    for (let i=marcas.length-1;i>=0;i--) {
      html += `<li>\${marcas[i]}</li>`;
    }
    html += '</ul></div>';
    // Usar template literal con evaluación: replace ${...} placeholders
    // We'll build the final text by evaluating manually:
    html = html.replace(/\\${/g, '${'); // keep template markers
    // Evaluate by creating a function
    const finalHtml = new Function('marcas', 'return `' + html + '`')(marcas);
    output.innerHTML = finalHtml;
  });
  container.appendChild(btn);
  container.appendChild(output);
});
