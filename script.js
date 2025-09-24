document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let sueldo = parseFloat(document.getElementById("sueldo").value);
    let meses = parseInt(document.getElementById("meses").value);

    // Cálculo del aguinaldo
    let añosCompletos = Math.floor(meses / 12);
    let mesesSobrantes = meses % 12;

    let extraAños = añosCompletos * 2000;
    if (extraAños > 10000) {
        extraAños = 10000; // Tope máximo
    }

    let extraMeses = mesesSobrantes * 100;

    let aguinaldo = extraAños + extraMeses;
    let total = sueldo + aguinaldo;

    // Mostrar resultado con Bootstrap
    let resultadoDiv = document.getElementById("resultado");
    resultadoDiv.classList.remove("d-none");
    resultadoDiv.innerHTML = `
        <p><strong>Empleado:</strong> ${nombre}</p>
        <p><strong>Aguinaldo:</strong> $${aguinaldo.toLocaleString()}</p>
        <p><strong>Total a pagar:</strong> $${total.toLocaleString()}</p>
    `;
});