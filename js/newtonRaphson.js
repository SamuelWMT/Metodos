function df(x){

    return 3*x*x - 12*x + 11;

}

function newtonRaphson(){

    let x = 1.5;

    let error = 1;

    let tabla = "";

    let iter = 0;

    while(error > 0.0001 && iter < 50){

        let anterior = x;

        x =
        x -
        f(x)/df(x);

        error =
        Math.abs(
            x-anterior
        );

        tabla += `

        <tr>

            <td>${iter+1}</td>

            <td>${x.toFixed(6)}</td>

            <td>${error.toFixed(6)}</td>

        </tr>

        `;

        iter++;
    }

    document.getElementById(
        "resultadoRaices"
    ).innerHTML = `

    <h4>Newton-Raphson</h4>

    <h3>
        Raíz ≈ ${x.toFixed(6)}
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