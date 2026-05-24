
const userInput = document.getElementById("userinput");
const inputTexto = userInput.querySelector("input[type='text']");
const contenedorLista = document.getElementById("list-container");
const divEstadisticas = document.getElementById("stats");


userInput.addEventListener("submit", function(evento) {
 
    evento.preventDefault();

    const textoTarea = inputTexto.value.trim();

    if (textoTarea === "") {
        return;
    }

    const nuevaTarea = document.createElement("div");
    nuevaTarea.className = "task-container";
    
 
    nuevaTarea.id = Date.now(); 

    nuevaTarea.innerHTML = `
        <input type="checkbox">
        <label>${textoTarea}</label>
        <img src="./papelera.png" class="close" alt="borrar">
    `;

  
    contenedorLista.appendChild(nuevaTarea);

   
    inputTexto.value = "";

   
    actualizarContadores();
});

contenedorLista.addEventListener("click", function(evento) {
    

    if (evento.target.classList.contains("close")) {
       
        const tareaParaBorrar = evento.target.closest(".task-container");
        tareaParaBorrar.remove();
        
       
        actualizarContadores();
    }

   
});