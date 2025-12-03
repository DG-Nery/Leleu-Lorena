function mostrarMsg() {
    const botao = document.getElementById("btn");
    const texto = document.getElementById("text");

    botao.style.display = "none";
    texto.style.display = "none";

    document.getElementById("mensagem").style.display = "block";

    document.getElementById("gostoso").style.display = "block";

    document.getElementById("img").style.display = "block"
}
