
const rSlider = document.getElementById('rSlider');
const gSlider = document.getElementById('gSlider');
const bSlider = document.getElementById('bSlider');

const rValue = document.getElementById('rValue');
const gValue = document.getElementById('gValue');
const bValue = document.getElementById('bValue');

function actualizarColor() {
    let r = rSlider.value;
    let g = gSlider.value;
    let b = bSlider.value;

    rValue.textContent = r;
    gValue.textContent = g;
    bValue.textContent = b;

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

rSlider.addEventListener('input', actualizarColor);
gSlider.addEventListener('input', actualizarColor);
bSlider.addEventListener('input', actualizarColor);