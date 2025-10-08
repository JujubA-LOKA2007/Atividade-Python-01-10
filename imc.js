function IMC (peso, altura){
    return peso/(altura*altura)
}

function classificarIMC(imc) {
    if (imc < 18.5){
        return ("Abaixo do peso")
    } else if (imc < 24.9){
          return ("Peso normal")
       
    }else if (imc < 29.9){
        return ("Sobrepeso")
    }else if (imc < 34.0)
          {return ("Obesidade I")}
    else if (imc < 39.9)
          {return ("Obesidade II")}    
      



        }
          
    

let peso = 70;
let altura = 1.70
let imc = IMC(peso, altura)
let classificacaoIMC = classificarIMC (imc)

console.log ("IMC", imc)
console.log ("Classificação do seu IMC", classificacaoIMC)