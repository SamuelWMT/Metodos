function interpolarNewton() {

    const x = [1, 5, 10, 15, 20, 30];
    const y = [8, 10, 13, 16, 19, 22];

    const valor =
    parseFloat(
        document.getElementById(
            "diaInterpolar"
        ).value
    );

    const n = x.length;

    let tabla = [];

    for(let i=0;i<n;i++){

        tabla[i]=[];

        tabla[i][0]=y[i];
    }

    for(let j=1;j<n;j++){

        for(let i=0;i<n-j;i++){

            tabla[i][j]=
            (
                tabla[i+1][j-1]
                -
                tabla[i][j-1]
            )
            /
            (
                x[i+j]
                -
                x[i]
            );

        }

    }

    let resultado = tabla[0][0];

    let producto = 1;

    for(let i=1;i<n;i++){

        producto *=
        (
            valor -
            x[i-1]
        );

        resultado +=
        tabla[0][i]
        *
        producto;
    }

    document.getElementById(
        "resultadoInterpolacion"
    ).innerHTML = `

        <h4>Interpolación de Newton</h4>

        <p>
            Día consultado:
            <strong>${valor}</strong>
        </p>

        <h3>
            ${resultado.toFixed(2)} Bs
        </h3>

    `;

    dibujarGraficoInterpolacion(
        x,
        y,
        valor,
        resultado
    );
}