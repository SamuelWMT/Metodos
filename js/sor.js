function resolverSOR(){

    let x = 0;
    let y = 0;
    let z = 0;

    const w = 1.1;

    let error = 1;

    let iter = 0;

    while(error > 0.0001 && iter < 100){

        let xOld = x;
        let yOld = y;
        let zOld = z;

        let xNuevo =
        (10 - 2*y + z)/3;

        x =
        x +
        w*(xNuevo-x);

        let yNuevo =
        (2 + 2*x - 4*z)/(-2);

        y =
        y +
        w*(yNuevo-y);

        let zNuevo =
        - x + 0.5*y;

        z =
        z +
        w*(zNuevo-z);

        error = Math.max(
            Math.abs(x-xOld),
            Math.abs(y-yOld),
            Math.abs(z-zOld)
        );

        iter++;
    }

    document.getElementById(
        "resultadoSistema"
    ).innerHTML = `

        <h4>Método SOR</h4>

        <p>
            Factor de relajación:
            ${w}
        </p>

        <p>
            Iteraciones:
            ${iter}
        </p>

        <table class="table table-bordered">

            <tr>
                <th>X</th>
                <th>Y</th>
                <th>Z</th>
            </tr>

            <tr>
                <td>${x.toFixed(4)}</td>
                <td>${y.toFixed(4)}</td>
                <td>${z.toFixed(4)}</td>
            </tr>

        </table>

    `;
}