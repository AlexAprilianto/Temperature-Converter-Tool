// KONVERSI SUHU

const txtBox = document.getElementById("textBox");
const toF = document.getElementById("toFahrenheit");
const toC = document.getElementById("toCelcius");
const hasil = document.getElementById("result");
let temp;

function convert() {

    if (toF.checked) {
        temp = Number(txtBox.value);
        temp = temp * 9 / 5 + 32;
        hasil.textContent = temp.toFixed(1) + "°F"
    }
    else if (toC.checked) {
        temp = Number(txtBox.value);
        temp = (temp - 32) * 5 / 9;
        hasil.textContent = temp.toFixed(1) + "°C"
    }
    else {
        hasil.textContent = "Tolong Pilih Satuan";
    }
}