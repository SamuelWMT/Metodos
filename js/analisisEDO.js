function nivelCritico(){

    const reservaInicial = 50;

    const nivelCritico = 5;

    let reserva = reservaInicial;

    let dias = 0;

    while(reserva > nivelCritico){

        reserva =
        reserva +
        0.1*(100 - 5*reserva);

        dias++;

        if(dias > 1000){
            break;
        }

    }

    document.getElementById(
        "analisisEDO"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Nivel Crítico</h4>

            <h5>

                ¿En cuántos días la reserva
                llega a un nivel crítico?

            </h5>

            <p>

                La simulación indica que la
                reserva alcanza el nivel crítico
                aproximadamente en

                <strong>${dias}</strong>

                días.

            </p>

        </div>

    </div>

    `;
}

function mayorConsumo(){

    const reservaNormal = 50;

    const reservaMayorConsumo = 30;

    document.getElementById(
        "analisisEDO"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Mayor Consumo</h4>

            <h5>

                ¿Qué pasa si aumenta el consumo diario?

            </h5>

            <p>

                La reserva disminuye más rápido,
                reduciendo significativamente el
                tiempo disponible antes de una crisis.

            </p>

            <p>

                Reserva estimada:

                ${reservaMayorConsumo}

            </p>

        </div>

    </div>

    `;
}

function menosAbastecimiento(){

    document.getElementById(
        "analisisEDO"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Menor Abastecimiento</h4>

            <h5>

                ¿Qué pasa si se reduce el abastecimiento?

            </h5>

            <p>

                El nivel de reserva cae de forma
                progresiva y la recuperación se vuelve
                más lenta.

            </p>

            <p>

                Existe mayor riesgo de desabastecimiento.

            </p>

        </div>

    </div>

    `;
}

function compararMetodos(){

    document.getElementById(
        "analisisEDO"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Comparación de Métodos</h4>

            <table class="table table-bordered">

                <tr>
                    <th>Método</th>
                    <th>Precisión</th>
                </tr>

                <tr>
                    <td>Euler</td>
                    <td>Baja</td>
                </tr>

                <tr>
                    <td>Heun</td>
                    <td>Media</td>
                </tr>

                <tr>
                    <td>RK4</td>
                    <td>Alta</td>
                </tr>

            </table>

            <h5>

                ¿Qué método da una aproximación más estable?

            </h5>

            <div class="alert alert-success">

                RK4 es el método más estable
                y preciso.

            </div>

            <h5>

                ¿Cuál es la diferencia entre
                Euler, Heun y RK4?

            </h5>

            <ul>

                <li>
                    Euler utiliza una sola pendiente.
                </li>

                <li>
                    Heun corrige la pendiente inicial.
                </li>

                <li>
                    RK4 utiliza cuatro evaluaciones
                    por paso y produce resultados
                    mucho más precisos.
                </li>

            </ul>

        </div>

    </div>

    `;
}