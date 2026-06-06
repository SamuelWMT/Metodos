function interpolarSpline() {

    const x = [1, 5, 10, 15, 20, 30];
    const y = [8, 10, 13, 16, 19, 22];

    const valor = parseFloat(
        document.getElementById(
            "diaInterpolar"
        ).value
    );

    const n = x.length;

    let h = [];

    for(let i=0;i<n-1;i++){
        h[i] = x[i+1] - x[i];
    }

    let alpha = new Array(n).fill(0);

    for(let i=1;i<n-1;i++){

        alpha[i] =
        (3/h[i]) *
        (y[i+1]-y[i])
        -
        (3/h[i-1]) *
        (y[i]-y[i-1]);

    }

    let l = new Array(n);
    let mu = new Array(n);
    let z = new Array(n);

    l[0] = 1;
    mu[0] = 0;
    z[0] = 0;

    for(let i=1;i<n-1;i++){

        l[i] =
        2*(x[i+1]-x[i-1])
        -
        h[i-1]*mu[i-1];

        mu[i] =
        h[i]/l[i];

        z[i] =
        (
            alpha[i]
            -
            h[i-1]*z[i-1]
        ) / l[i];

    }

    l[n-1] = 1;
    z[n-1] = 0;

    let c = new Array(n).fill(0);
    let b = new Array(n-1);
    let d = new Array(n-1);

    for(let j=n-2;j>=0;j--){

        c[j] =
        z[j]
        -
        mu[j]*c[j+1];

        b[j] =
        (
            y[j+1]-y[j]
        ) / h[j]
        -
        h[j] *
        (
            c[j+1]
            +
            2*c[j]
        ) / 3;

        d[j] =
        (
            c[j+1]-c[j]
        ) /
        (
            3*h[j]
        );

    }

    let intervalo = -1;

    for(let i=0;i<n-1;i++){

        if(
            valor >= x[i]
            &&
            valor <= x[i+1]
        ){

            intervalo = i;
            break;

        }

    }

    if(intervalo === -1){

        document.getElementById(
            "resultadoInterpolacion"
        ).innerHTML = `

        <div class="alert alert-danger">

            El día debe estar entre 1 y 30

        </div>

        `;

        return;

    }

    const dx =
        valor -
        x[intervalo];

    const resultado =
        y[intervalo]
        +
        b[intervalo]*dx
        +
        c[intervalo]*dx*dx
        +
        d[intervalo]*dx*dx*dx;

    document.getElementById(
        "resultadoInterpolacion"
    ).innerHTML = `

        <h4>Spline Cúbico Natural</h4>

        <p>

            Día consultado:
            <strong>${valor}</strong>

        </p>

        <h2>

            ${resultado.toFixed(2)} Bs

        </h2>

        <p>

            Estimación obtenida mediante
            spline cúbico natural.

        </p>

    `;

    dibujarGraficoSpline(
        x,
        y,
        valor,
        resultado
    );

}

function dibujarGraficoSpline(
    dias,
    precios,
    diaConsulta,
    precioConsulta
){

    const ctx =
    document.getElementById(
        "graficoInterpolacion"
    );

    if(window.graficoInterpolacionObj){

        window.graficoInterpolacionObj.destroy();

    }

    window.graficoInterpolacionObj =
    new Chart(ctx, {

        type:'scatter',

        data:{

            datasets:[

            {
                label:'Datos Originales',

                data:dias.map(
                    (d,i)=>({
                        x:d,
                        y:precios[i]
                    })
                ),

                pointRadius:6
            },

            {
                label:'Estimación Spline',

                data:[
                    {
                        x:diaConsulta,
                        y:precioConsulta
                    }
                ],

                pointRadius:10
            }

            ]

        },

        options:{

            responsive:true,

            scales:{

                x:{
                    title:{
                        display:true,
                        text:'Día'
                    }
                },

                y:{
                    title:{
                        display:true,
                        text:'Precio (Bs)'
                    }
                }

            }

        }

    });

}