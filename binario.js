//convirtiendo numero decimal en binario
let numero=45;
let bina=0;
let join='';
while (numero > 0){
    bina=numero%2;
    numero=Math.floor(numero/2);
    if (bina == 1.5){
        bina=1;
    }
    join=(bina)+(join);
}
console.log('el numero en binario es ',join);

