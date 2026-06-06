function resolverJacobi() {

    const A = [
        [3, 2, -1],
        [2, -2, 4],
        [-1, 0.5, -1]
    ];

    const B = [10, -2, 0];

    let x = [0,0,0];

    let nuevo = [0,0,0];

    let iteraciones = 20;

    for(let k=0;k<iteraciones;k++){

        nuevo[0] = (10 - 2*x[1] + x[2]) / 3;

        nuevo[1] = (2 + 2*x[0] - 4*x[2]) / (-2);

        nuevo[2] = (-x[0] + 0.5*x[1]) / 1;

        x = [...nuevo];
    }

    document.getElementById("resultadoSistema").innerHTML = `

    <h4>Método Jacobi</h4>

    <table class="table table-bordered">

        <tr>
            <th>x</th>
            <th>y</th>
            <th>z</th>
        </tr>

        <tr>
            <td>${x[0].toFixed(4)}</td>
            <td>${x[1].toFixed(4)}</td>
            <td>${x[2].toFixed(4)}</td>
        </tr>

    </table>

    `;
}