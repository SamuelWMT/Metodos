function secante(){

    let x0 = 0.5;
    let x1 = 1.5;

    let error = 1;

    let tabla = "";

    let iter = 0;

    while(error > 0.0001 && iter < 50){

        let x2 =
        x1 -
        (
            f(x1)
            *
            (
                x1-x0
            )
        )
        /
        (
            f(x1)
            -
            f(x0)
        );

        error =
        Math.abs(
            x2-x1
        );

        tabla += `

        <tr>

            <td>${iter+1}</td>

            <td>${x2.toFixed(6)}</td>

            <td>${error.toFixed(6)}</td>

        </tr>

        `;

        x0 = x1;
        x1 = x2;

        iter++;
    }

    document.getElementById(
        "resultadoRaices"
    ).innerHTML = `

    <h4>Método de la Secante</h4>

    <h3>
        Raíz ≈ ${x1.toFixed(6)}
    </h3>

    <table class="table table-bordered">

        <thead>

            <tr>

                <th>Iteración</th>
                <th>X</th>
                <th>Error</th>

            </tr>

        </thead>

        <tbody>

            ${tabla}

        </tbody>

    </table>

    `;
}