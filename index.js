//Função de fazer pedido

pedido("BIG MAC", "Kauan")
pagamento(50)

console.log("--------------------------------------------------------------------")

pedido("Mc lanche")
pagamento(0)


function pedido(lanche, cliente) {
    if (cliente === undefined) {
        cliente = "cliente"
        console.log("O pedido feito por " + cliente + " é: " + lanche)
    }else{
        console.log("O pedido feito por " + cliente + " é: " + lanche)
    }

}

function pagamento(valor) {
    let valorLanche = 30;

    if (valor > valorLanche) {
        let troco = valor - valorLanche
        console.log("seu troco é de "+ valor+ " é " + troco + " reais")
        console.log("Obrigado por comprar com a gente senhor(a) ")
    } else if((valor === undefined) || (valor === 0)){
          console.log("O valor indicado não atende ao pagamento necessário para o lanche desejado")
    }else{
          console.log("Obrigado por comprar com a gente senhor(a) ")
    }

}