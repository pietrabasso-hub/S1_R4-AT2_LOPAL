let valor = prompt("Valor da compra");

if (valor >= 150) {
let final = valor * 0.98; //retire 2%
alert("Com descontos: R$ " + final);

}else {
let cashback = valor * 0.02;// ganhe 2% de volta
alert("Valor: R$ " + valor + " cashback: R$ " + cashback);
}

