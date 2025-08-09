let notas = [];
for(let i=0;i<15;i++){
    let curso = prompt(`Ingrese el nombre del curso #${i+1}:`);
    let nota = parseFloat(prompt(`Ingrese la nota del curso ${curso}:`));
    notas.push(nota);
}

let rango1 = notas.filter(n=>n<=40);
let rango2 = notas.filter(n=>n>40 && n<=70);
let rango3 = notas.filter(n=>n>70 && n<=100);

let suma1 = rango1.reduce((a,b)=>a+b,0);
let suma2 = rango2.reduce((a,b)=>a+b,0);
let suma3 = rango3.reduce((a,b)=>a+b,0);

alert(`Notas 0-40: ${rango1.length}, Suma: ${suma1}
Notas 41-70: ${rango2.length}, Suma: ${suma2}
Notas 71-100: ${rango3.length}, Suma: ${suma3}
Total notas: ${notas.length}
Suma total: ${suma1+suma2+suma3}
Promedio 71-100: ${(suma3/(rango3.length||1)).toFixed(2)}
Promedio total: ${((suma1+suma2+suma3)/notas.length).toFixed(2)}`);
