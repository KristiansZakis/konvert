function convert() {
    document.getElementById("btn").addEventListener(click)
    const type = document.getElementById("merv").value;
    const input = parseFloat(document.getElementById("inputData").value);
    const resultBlock = document.getElementById("result");

    if (isNaN(input)) {
    resultBlock.innerHTML = "Ievadiet skaitli";
    return;
    }

    let result;

    switch (type) {
        case "m_to_in":
        result = input * 39.3701;
        break;
        case "kg_to_lb":
        result = input * 2.20462;
        break;
        case "km_to_mi":
        result = input * 0.621371;
        break;
        case "l_to_gal":
        result = input * 0.264172;
        break;
        case "c_to_f":
        result = (input * 9/5) + 32;
        break;
    }

    const formatted = result.toFixed(4);

    resultBlock.innerHTML = "Rezultāts: " + result.toFixed(4);
    alert('Rezultāts: ' + formatted);
}