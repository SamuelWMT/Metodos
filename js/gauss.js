function resolverGauss() {

    let x = 0;
    let y = 0;
    let z = 0;

    let error = 1;
    let tolerancia = 0.0001;
    let iter = 0;

    while(error > tolerancia && iter < 100){

        let xOld = x;
        let yOld = y;
        let zOld = z;

        x = (10 - 2*y + z)/3;

        y = (2 + 2*x - 4*z)/(-2);

        z = - x + 0.5*y;

        error = Math.max(
            Math.abs(x-xOld),
            Math.abs(y-yOld),
            Math.abs(z-zOld)
        );

        iter++;
    }

    document.getElementById("resultadoSistema").innerHTML = `

        <h4>Método Gauss-Seidel</h4>

        <p><strong>Iteraciones:</strong> ${iter}</p>

        <table class="table table-bordered">

            <thead>
                <tr>
                    <th>X</th>
                    <th>Y</th>
                    <th>Z</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                    <td>${x.toFixed(4)}</td>
                    <td>${y.toFixed(4)}</td>
                    <td>${z.toFixed(4)}</td>
                </tr>
            </tbody>

        </table>

        <p>
            Interpretación: Los valores representan la distribución óptima
            de combustible hacia las tres zonas analizadas.
        </p>

    `;
}