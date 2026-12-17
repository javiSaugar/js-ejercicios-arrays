/*
1 Tenemos el siguiente array de números:
[3, 8, 9, 5, 4, 6, 2]
- Crea un nuevo array en el que todos sus elementos sean el triple del valor de los actuales. //Muéstralo en consola
- Crea un nuevo array con los elementos que sean >=5. //Muéstralo en consola
- Crea un nuevo array que contenga las posiciones 2, 3 y 4 del array original.//Muéstralo en consola
- Crea un nuevo array de la unión de resultante anterior con [3, 4, 5]. //Muéstralo en consola
*/
let numeros = [2,8,9,5,4,6,2];
//1º
let multiplos = [];

for (let i = 0; i < numeros.length; i++) {
    multiplos[i]=   numeros[i]*3  ;
}

for (let i = 0; i < multiplos.length; i++) {
    console.log(multiplos[i]); 
}
//2º
let mayores5 = [];
for (let i = 0; i < numeros.length; i++) {
   if(numeros[i]>=5){
        mayores5.push(numeros[i]);
   }
}

for (let i = 0; i < mayores5.length; i++) {
    console.log(mayores5[i]); 
    
}
//3º
let menores5 = [];
for (let i = 0; i < numeros.length; i++) {
   if(numeros[i]< 5){
        menores5.push(numeros[i]);
   }
}
for (let i = 0; i < menores5.length; i++) {
    console.log(menores5[i]); 
    
}
//4º