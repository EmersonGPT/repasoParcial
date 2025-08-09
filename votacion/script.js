let contadores = {
    Huehuetenango: {total: 0, mayores: 0, menores: 0, edades: []},
    Quetzaltenango: {total: 0, mayores: 0, menores: 0, edades: []},
    Guatemala: {total: 0, mayores: 0, menores: 0, edades: []}
};

while(true){
    let depto = prompt("Ingrese el departamento (HUEHUETENANGO, QUETZALTENANGO, GUATEMALA o SALIR):").toUpperCase();
    if(depto === "SALIR") break;
    if(!["HUEHUETENANGO", "QUETZALTENANGO", "GUATEMALA"].includes(depto)){
        alert("Departamento inválido"); continue;
    }
    let edad = parseInt(prompt("Ingrese la edad:"));
    let depKey = depto.charAt(0) + depto.slice(1).toLowerCase();
    contadores[depKey].total++;
    contadores[depKey].edades.push(edad);
    if(edad >= 18){
        contadores[depKey].mayores++;
        alert("Puede votar");
    } else {
        contadores[depKey].menores++;
        alert("No puede votar");
    }
}

let resultados = "";
for(let dep in contadores){
    let datos = contadores[dep];
    let promedio = datos.edades.reduce((a,b)=>a+b,0) / (datos.edades.length || 1);
    resultados += `${dep}: Total ${datos.total}, Mayores ${datos.mayores}, Menores ${datos.menores}, Promedio edad ${promedio.toFixed(2)}\n`;
}
alert(resultados);
