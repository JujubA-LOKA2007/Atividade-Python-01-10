def calcular_imc(peso, altura):
    return peso / (altura*altura)

def classificar_imc (imc):
    if imc < 18.5:
        return "Abaixo do peso"
    elif imc < 24.9:
        return "Peso normal"
    elif imc < 29.9:
        return "Sobrepeso"
    elif imc < 34.0:
          return "Obesidade I"
    elif imc < 39.9:
          return "Obesidade II" 
    else:
        return "Obesidade III"


peso = 70
altura = 1.70
imc = calcular_imc (peso, altura)
classificacao_imc = classificar_imc (imc)

print ("IMC", imc)
print("Classificação", classificacao_imc)   
      