let cuenta = 0;
const numero = document.getElementById("numero");

function aumentar() {
     limitecolor();
    cuenta++;
    document.getElementById("numero").innerHTML = cuenta;
}

function disminuir() {
     limitecolor();
    cuenta--; 
       document.getElementById("numero").innerHTML =cuenta;
}

    function limitecolor() {
    if (cuenta >= 10) {
        numero.style.color = "red";
    } else {
       numero.style.color = "black";
    }
}
  
