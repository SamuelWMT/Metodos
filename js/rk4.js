function simularRK4() {

    let R = parseFloat(
        document.getElementById("r0").value
    );

    const h = 0.1;

    const tiempo = [];
    const reservas = [];

    function f(r){
        return 100 - 5*r;
    }

    for(let t=0; t<=10; t+=h){

        tiempo.push(t.toFixed(1));
        reservas.push(R);

        const k1 = f(R);

        const k2 = f(
            R + (h*k1)/2
        );

        const k3 = f(
            R + (h*k2)/2
        );

        const k4 = f(
            R + h*k3
        );

        R = R +
            (h/6) *
            (
                k1 +
                2*k2 +
                2*k3 +
                k4
            );
    }

    document.getElementById("resultadoEDO").innerHTML = `

        <h4>Método RK4</h4>

        <p>
            Simulación realizada durante 10 unidades de tiempo.
        </p>

        <p>
            Reserva final:
            <strong>${R.toFixed(2)}</strong>
        </p>

        <p>
            RK4 ofrece la aproximación más estable y precisa.
        </p>

    `;

    dibujarGraficoEDO(
        tiempo,
        reservas,
        "RK4"
    );
}