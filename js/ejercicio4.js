/*
1 Tenemos el siguiente array de números:
[22,56,44,[4,6,7,[30,90]]]
- Crea un nuevo array con todos los elementos de sub-array anidados hasta el tercer nivel y llámalo "numeros". //Muéstralo por consola
- En el array "numeros" resultante del apartado anterior, retorna el primer índice en el que se puede encontrar el número 4. //Muéstralo por consola
- En el array "numeros" En el array "numeros" devuelve el índice del primer elemento de un array que sea <=8. //Muéstralo por consola
- En el array "numeros" En el array "numeros" devuelve el valor del primer elemento de un array que sea <=8. //Muéstralo por consola
- Dedetermina si el array "numeros" incluye el valor 30.//Muéstralo por consola
- Comprueba si algún valor del array "numeros" es impar. //Muéstralo por consola
- Determina si todos los elementos en el array "numeros" son pares.//Muéstralo por consola
- Devuelve todos los valores del array "numeros" como si fuera una cadena de texto.//Muéstralo por consola
- Devuelve la multiplicación de todos los valores del array "numeros". //Muéstralo por consola
- Súmale 2 de cada elemento del array "numeros" y devuelve el resultado de cada operación. //Muéstralo por consola
*/

let dada = [22,56,44,[4,6,7,[30,90]]];
let numeros =[];
//1º
numeros.push(dada[3][0],dada[3][1],dada[3][2],dada[3][3][0], dada[3][3][1]);

for (let i = 0; i < numeros.length; i++) {
   console.log(numeros[i]);
}
//2º
console.log(numeros[0]);
//3º

let i= 0;
while( numeros[i] <= 8 ){
     i++
}
console.log(numeros[i]);

//4º 
   if(numeros.includes(30)) console.log("Lo tiene");
//5º 
for (let i = 0; i < numeros.length; i++) {
    if(numeros[i]%2 != 0){
        console.log("Es impar el numero: "+numeros[i]);
    }
}
//6º 
for (let i = 0; i < numeros.length; i++) {
    if(numeros[i]%2 == 0){
        console.log("Es par el numero: "+numeros[i]);
    }
}
//7º
let numeritos = " ";
for (let i = 0; i < numeros.length; i++) {
   numeritos += numeros[i]+" ";

}
console.log(numeritos);
//8º 
let multiplicación = numeros[0];
for (let i = 1; i < numeros.length; i++) {
  multiplicación= multiplicación* numeros[i];
}
console.log(multiplicación);
//9º

for (let i = 0; i < numeros.length; i++) {
  console.log(numeros[i]+2);
}