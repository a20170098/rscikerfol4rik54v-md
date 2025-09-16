document.writeln("<h1>CLASE 2: BUCLES EN JS</H1>")
document.writeln("FUNCION FOR")

for(let i=1;i<=5;i++){
    document.writeln("HOLA #"+i+"<br>")
}
document.writeln("<br> JUAN23 VECES <br>")
for(let i=1;i<23;i++){
    document.writeln("JUAN#"+i+"<br>")  
}   
document.writeln("<br> TODOS LOS NUMEROS DE DOS CIFRAS <br>")
for(let i=10; i<=99;i++){
    document.writeln(i)
}
 
document.writeln("<br> TODOS LOS NUMEROS PARES MENORES A 100 <br>")
for(let i=0; i<=100;i=i+2){
    document.writeln(i)
}
document.writeln("<br> TODOS LOS NUMEROS IMPARES A 100 <br>")
for(let i=1; i<=99;i=i+2){
    document.writeln(i)
}   

document.writeln("<br> NUMEROS IMPARES Y PARES <br>")
for(let i=1; i<=50;i=i+1){
    if (i%2==0){
        document.writeln(i+"Par<br>")
    }else{
        document.writeln(i+"Impar<br>")
    }
 }

 document.writeln("<br>EJERCICIO INTEGRADOR<br>")
 document.writeln("10 primeros multiplos<br>")
 let number= parseint(prompt("Ingresa el número:"))
 document.writeln("El número elegido es"+number+"<br>")
 for (let i=0;i<=10;i=i+1){
    document.writeln(i*number)
 }