const layar = document.getElementById("layar");

let angkaPertama = null;
let operator = null;
let inputBaru = true;

// fungsi input angka
function inputAngka(angka) {
    if (inputBaru) {
        layar.textContent = angka;
        inputBaru = false;
    } else {
        layar.textContent += angka;
    }
}

// fungsi operator
function inputOperator(op) {
    angkaPertama = parseFloat(layar.textContent);
    operator = op;
    inputBaru = true;
}

// fungsi hitung
function hitung() {
    let angkaKedua = parseFloat(layar.textContent);
    let hasil = 0;

    if (operator === "+") hasil = angkaPertama + angkaKedua;
    if (operator === "-") hasil = angkaPertama - angkaKedua;
    if (operator === "*") hasil = angkaPertama * angkaKedua;
    if (operator === "/") hasil = angkaPertama / angkaKedua;
    if (operator === "%") hasil = angkaPertama % angkaKedua;

    layar.textContent = hasil;

    inputBaru = true;
    angkaPertama = hasil;
}

// fungsi clear
function clearDisplay() {
    layar.textContent = "0";
    angkaPertama = null;
    operator = null;
    inputBaru = true;
}