#convirtiendo en binario
numero=45
bina=0
join=''
while int(numero) > 0:
    bina=numero%2
    numero= numero//2
    join=str(bina)+str(join)
    
print('el numero en binario es ',str(join))

