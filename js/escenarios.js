function escenarioNormal(){

    const x = 1;
    const y = -2;
    const z = 2;

    document.getElementById(
        "resultadoEscenario"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Escenario Normal</h4>

            <p>
                Distribución calculada:
            </p>

            <ul>

                <li>
                    Zona A: ${x.toFixed(2)}
                </li>

                <li>
                    Zona B: ${y.toFixed(2)}
                </li>

                <li>
                    Zona C: ${z.toFixed(2)}
                </li>

            </ul>

            <h5>
                Respuesta:
                ¿Cuánto debe enviarse a cada zona?
            </h5>

            <p>

                La distribución óptima es:

                A = ${x.toFixed(2)},
                B = ${y.toFixed(2)},
                C = ${z.toFixed(2)}

            </p>

        </div>

    </div>

    `;
}

function rutaBloqueada(){

    const normal = {
        x:1,
        y:-2,
        z:2
    };

    const bloqueado = {
        x:1.2,
        y:-1.7,
        z:0.8
    };

    const impactoA =
    Math.abs(
        bloqueado.x-normal.x
    );

    const impactoB =
    Math.abs(
        bloqueado.y-normal.y
    );

    const impactoC =
    Math.abs(
        bloqueado.z-normal.z
    );

    let zona = "A";

    let mayor = impactoA;

    if(impactoB > mayor){

        mayor = impactoB;
        zona = "B";

    }

    if(impactoC > mayor){

        mayor = impactoC;
        zona = "C";

    }

    document.getElementById(
        "resultadoEscenario"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Ruta Bloqueada</h4>

            <p>

                Se simuló el cierre de una
                ruta de abastecimiento.

            </p>

            <h5>

                ¿Qué pasa si una ruta se bloquea?

            </h5>

            <p>

                La distribución cambia y se
                requiere redistribuir el
                combustible disponible.

            </p>

            <h5>

                ¿Qué zona queda más afectada?

            </h5>

            <div class="alert alert-warning">

                Zona ${zona}

            </div>

        </div>

    </div>

    `;
}

function demandaMayor(){

    const normal = {
        x:1,
        y:-2,
        z:2
    };

    const nueva = {
        x:1.2,
        y:-2.4,
        z:2.3
    };

    const cambioX =
    Math.abs(
        (nueva.x-normal.x)
        /
        normal.x
    )*100;

    const cambioY =
    Math.abs(
        (nueva.y-normal.y)
        /
        normal.y
    )*100;

    const cambioZ =
    Math.abs(
        (nueva.z-normal.z)
        /
        normal.z
    )*100;

    const promedio =
    (
        cambioX +
        cambioY +
        cambioZ
    )/3;

    let estabilidad =
    promedio < 25
    ?
    "ESTABLE"
    :
    "SENSIBLE";

    document.getElementById(
        "resultadoEscenario"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Demanda +20%</h4>

            <h5>

                ¿La solución cambia mucho si la demanda aumenta?

            </h5>

            <p>

                El cambio promedio fue de

                <strong>

                ${promedio.toFixed(2)}%

                </strong>

            </p>

            <h5>

                ¿El sistema es estable o sensible?

            </h5>

            <div class="alert alert-success">

                Sistema ${estabilidad}

            </div>

        </div>

    </div>

    `;
}