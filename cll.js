function somar (n1,n2){
    return n1 + n2
};
document.getElementById('somar').onclick = function(){
    let n1= Number(document.getElementById ('n1').value.trim())
    let n2= Number(document.getElementById ('n2').value.trim())

    document.getElementById ('resultado').innerHTML =somar(n1,n2)
}
function subtrair (n1,n2){
    return n1-n2
}
document.getElementById('subtrair').onclick = function(){
    let n1= Number(document.getElementById ('n1').value.trim())
    let n2= Number(document.getElementById ('n2').value.trim())

    document.getElementById ('resultado').innerHTML =subtrair(n1,n2)
}
function multiplicar(n1,n2){
    return n1*n2
}

document.getElementById('multiplicar').onclick = function(){
    let n1= Number(document.getElementById ('n1').value.trim())
    let n2= Number(document.getElementById ('n2').value.trim())

    
    document.getElementById ('resultado').innerHTML =multiplicar(n1,n2)
}
function dividir (n1,n2){
    return n1 / n2
}
    document.getElementById('dividir').onclick = function(){
        let n1= Number(document.getElementById ('n1').value.trim())
        let n2= Number(document.getElementById ('n2').value.trim())

        document.getElementById ('resultado').innerHTML =dividir(n1,n2)
}
    

