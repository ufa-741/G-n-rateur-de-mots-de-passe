const caracteres = "azertyuuiopqsygvcshchsdc7418951@&é()èç.sd<>";

const passwordField = document.getElementById("password");
const generateButton = document.getElementById("generate");
const copyButton = document.getElementById("copy");


function genererMotDePasse(longueur = 9) {
    let pass = ""; 

    
    for (let i = 0; i < longueur; i++) {
        let randomIndex = Math.floor(Math.random() * caracteres.length); 
        pass += caracteres[randomIndex]; 
    }

  
    passwordField.value = pass;
}


function copierMotDePasse() {
    passwordField.select();
    document.execCommand("copy");
    alert("Mot de passe copié !");
}


generateButton.addEventListener("click", () => genererMotDePasse());
copyButton.addEventListener("click", copierMotDePasse);
