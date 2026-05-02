
const boton=document.querySelector('button')



/*
boton.addEvenlistener('click', saludar);

function saludar(){
    console.log('hola mundo');
}

boton.addEvenlistener('MouseEvent', function(){
    boton.style.backgroudColor= 'red';
}
);
boton.removeEvenlistener('MouseEvent', function(){
    boton.style.backgroudColor= 'red';
}
);
boton.addEvenlistener( 'contextmenu',saludar)

function saludar(){
    alert( 'dio click derecho');
}*/

boton.addEventListener('dblclick', saludar );

/*function saludar(){
    console.log("dio click derecho");

}*/

function saludar(Event){
    console.log(Event.target);
}

/*document.addEventListener("DOMContentLoaded",() => {
    console.log(" EL DOM HA SIDO CARGADO COMPLETAMENTE")
});

/*boton.onclick= function saludar() {
    console.log("hola mundo")
    
}*/
