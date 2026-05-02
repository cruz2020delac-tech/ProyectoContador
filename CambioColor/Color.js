const Cambiar = document.getElementById('Cambiar');
const Color = document.getElementById('Color');
const fondo = document.getElementById('fondo');


function generarColor() {
    const letras = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letras[Math.floor(Math.random() * 16)];
    }
    return color;
}


Cambiar.addEventListener('click', () => {
    const nuevoColor = generarColor();
    
    fondo.style.backgroundColor = nuevoColor;
    
   
    codigoColor.textContent = nuevoColor;
});
