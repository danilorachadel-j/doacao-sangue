document.getElementById("formAdocao"). addEventListener("submit", function(e){
    e.preventDefault();

    let nome = document.getElementById("nome"). value;
    let email = document.getElementById("email"). value;
    let idade = parseInt(document.getElementById("idade").value);
    let telefone = document. getElementById("telefone"). value;
        
    if(nome.length < 3 ) return alert("Nome Inválido!");
    if(telefone.lengh <8 ) return alert("Número Inválido!");
    if(nsNaN(idade) || idade < 16) return alert("É necessário ter pelo menos 16 anos!");

    document.getElementById("resultado").innerHTML = "cadastro feito com sucesso <br>" + "Nome." + nome;

});
