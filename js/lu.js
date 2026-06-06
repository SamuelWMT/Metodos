function resolverLU(){

    const A = [

        [3,2,-1],

        [2,-2,4],

        [-1,0.5,-1]

    ];

    const B = [

        10,

        -2,

        0

    ];

    const n = 3;

    let L = [

        [1,0,0],
        [0,1,0],
        [0,0,1]

    ];

    let U = [

        [0,0,0],
        [0,0,0],
        [0,0,0]

    ];

    for(let i=0;i<n;i++){

        for(let k=i;k<n;k++){

            let suma = 0;

            for(let j=0;j<i;j++){

                suma +=
                L[i][j] *
                U[j][k];

            }

            U[i][k] =
            A[i][k] - suma;

        }

        for(let k=i+1;k<n;k++){

            let suma = 0;

            for(let j=0;j<i;j++){

                suma +=
                L[k][j] *
                U[j][i];

            }

            L[k][i] =
            (
                A[k][i]
                -
                suma
            )
            /
            U[i][i];

        }

    }

    let Y = [];

    for(let i=0;i<n;i++){

        let suma = 0;

        for(let j=0;j<i;j++){

            suma +=
            L[i][j]*Y[j];

        }

        Y[i] =
        B[i]-suma;

    }

    let X = [];

    for(let i=n-1;i>=0;i--){

        let suma = 0;

        for(let j=i+1;j<n;j++){

            suma +=
            U[i][j] *
            X[j];

        }

        X[i] =
        (
            Y[i]-suma
        )
        /
        U[i][i];

    }

    document.getElementById(
        "resultadoSistema"
    ).innerHTML = `

        <h4>Factorización LU</h4>

        <table class="table table-bordered">

            <tr>
                <th>X</th>
                <th>Y</th>
                <th>Z</th>
            </tr>

            <tr>
                <td>${X[0].toFixed(4)}</td>
                <td>${X[1].toFixed(4)}</td>
                <td>${X[2].toFixed(4)}</td>
            </tr>

        </table>

        <p>

            El sistema fue resuelto
            mediante factorización LU.

        </p>

    `;
}