/*
1 Tenemos el siguiente array de frutas:
["pera", "manzana","fresa","plátano","naranja"]
- Invierte el orden del array. //Muéstralo en consola
- Ordena el array alfabéticamente. //Muéstralo en consola
- Sustituye todos los valores por "calabaza". //Muéstralo en consola
*/

let frutas = ["pera","manzana","fresa","platano","naranja"];

let frutasReves = frutas.reverse();

for (let i = 0; i < frutasReves.length; i++) {
    console.log(frutasReves[i]);
}
 
frutas.sort();
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
    
}

for (let i = 0; i < frutas.length; i++) {
   frutas[i]= "calabaza";
    
}

for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
    
}


