function simularHeun() {

    let R = parseFloat(
        document.getElementById("r0").value
    );

    const h = 0.1;

    const tiempo = [];
    const reservas = [];

    for(let t=0; t<=10; t+=h){

        tiempo.push(t.toFixed(1));
        reservas.push(R);

        const k1 = 100 - 5*R;

        const predictor = R + h*k1;

        const k2 = 100 - 5*predictor;

        R = R + (h/2)*(k1 + k2);
    }

    document.getElementById("resultadoEDO").innerHTML = `

        <h4>Método de Heun</h4>

        <p>
            Simulación realizada durante 10 unidades de tiempo.
        </p>

        <p>
            Reserva final:
            <strong>${R.toFixed(2)}</strong>
        </p>

        <p>
            Método más preciso que Euler al corregir cada paso.
        </p>

    `;

    dibujarGraficoEDO(
        tiempo,
        reservas,
        "Heun"
    );
}