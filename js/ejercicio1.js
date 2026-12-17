/*
1 Tenemos el siguiente array de frutas:
["pera", "manzana","fresa","plátano","naranja"]
- Añade 5 frutas más al final del array. //muéstralo en consola
- Añade 3 frutas más al principio del array. //muéstralo en consola
- Elimina el último elemento del array. //muéstralo en consola
- Elimina el primer elemento del array. //muéstralo en consola
- Reemplaza  las frutas que están el la posición 3 y 4 por dos verduras. ////muéstralo en consola
- Añade "aceitunas" en una posición central del array. //muéstralo en consola
*/


let frutas = ["manzana","fresa","platano","naranja"];
//1º
frutas.push("pera","sandia","melon","mandarina","coco");
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}
//2º
frutas.unshift("kiwi","melocoton","papaya");
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}
//3º
frutas.pop(1);
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}
//4º 
frutas.shift(1);
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}
//5º
frutas[3] = "zanahoria";
frutas[4] = "patata";
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]); }


//6º     
frutas[3] = "aceitunas"
for (let i = 0; i < frutas.length; i++) {
 console.log(frutas[i]);
    
}