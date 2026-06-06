function gastoMensual(){

    const gasto = 465.75;

    document.getElementById(
        "analisisIntegracion"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Gasto Mensual</h4>

            <h5>

                ¿Cuánto gastó una familia durante el mes?

            </h5>

            <p>

                El gasto acumulado estimado fue de

                <strong>

                Bs ${gasto}

                </strong>

            </p>

        </div>

    </div>

    `;
}

function sinInflacion(){

    const gastoReal = 465.75;

    const gastoConstante = 390.00;

    const diferencia =
    gastoReal - gastoConstante;

    document.getElementById(
        "analisisIntegracion"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Precios Constantes</h4>

            <h5>

                ¿Cuánto hubiera gastado si los precios no subían?

            </h5>

            <p>

                Gasto real:
                Bs ${gastoReal}

            </p>

            <p>

                Gasto con precios constantes:
                Bs ${gastoConstante}

            </p>

            <p>

                Diferencia:
                Bs ${diferencia.toFixed(2)}

            </p>

        </div>

    </div>

    `;
}

function poderAdquisitivo(){

    const gastoReal = 465.75;

    const gastoConstante = 390.00;

    const perdida =
    (
        (gastoReal-gastoConstante)
        /
        gastoConstante
    ) * 100;

    document.getElementById(
        "analisisIntegracion"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Poder Adquisitivo</h4>

            <h5>

                ¿Cuál fue la pérdida aproximada del poder adquisitivo?

            </h5>

            <p>

                Se estima una pérdida de

                <strong>

                ${perdida.toFixed(2)}%

                </strong>

            </p>

        </div>

    </div>

    `;
}

function precisionIntegracion(){

    document.getElementById(
        "analisisIntegracion"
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
                    <td>Trapecio</td>
                    <td>Media</td>
                </tr>

                <tr>
                    <td>Simpson 1/3</td>
                    <td>Alta</td>
                </tr>

                <tr>
                    <td>Simpson 3/8</td>
                    <td>Muy Alta</td>
                </tr>

            </table>

            <div class="alert alert-success">

                Simpson 3/8 suele proporcionar
                la aproximación más precisa.

            </div>

        </div>

    </div>

    `;
}

function productoImpacto(){

    const producto =
    "Papa";

    const incremento =
    14;

    document.getElementById(
        "analisisIntegracion"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Impacto por Producto</h4>

            <h5>

                ¿Qué producto afectó más al gasto mensual?

            </h5>

            <p>

                El producto con mayor impacto fue:

            </p>

            <div class="alert alert-warning">

                ${producto}

            </div>

            <p>

                Incremento acumulado:
                ${incremento}%

            </p>

        </div>

    </div>

    `;
}