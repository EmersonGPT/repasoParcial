let mes = parseInt(prompt("Ingrese el mes (1-12):"));
let anio = parseInt(prompt("Ingrese el año:"));

let nombresMes = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
let diasMes = new Date(anio, mes, 0).getDate();

alert(`${nombresMes[mes-1]} tiene ${diasMes} días`);
