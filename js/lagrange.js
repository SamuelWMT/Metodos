function interpolarLagrange() {

    const x = [1, 5, 10, 15, 20, 30];
    const y = [8, 10, 13, 16, 19, 22];

    const dia = parseFloat(
        document.getElementById(
            "diaInterpolar"
        ).value
    );

    let resultado = 0;

    for(let i=0; i<x.length; i++){

        let termino = y[i];

        for(let j=0; j<x.length; j++){

            if(i !== j){

                termino *=
                (dia - x[j]) /
                (x[i] - x[j]);

            }

        }

        resultado += termino;
    }

    document.getElementById(
        "resultadoInterpolacion"
    ).innerHTML = `

        <h4>Interpolación de Lagrange</h4>

        <p>
            Precio estimado para el día
            <strong>${dia}</strong>
        </p>

        <h3>
            ${resultado.toFixed(2)} Bs
        </h3>
        <p>

        Este valor representa el precio estimado
        de la papa para el día consultado.

        </p>

    `;

    dibujarGraficoInterpolacion(
        x,
        y,
        dia,
        resultado
    );
}

/* ========================= */

function dibujarGraficoInterpolacion(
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
                label:'Datos reales',

                data:dias.map(
                    (d,i)=>({
                        x:d,
                        y:precios[i]
                    })
                ),

                pointRadius:6
            },

            {
                label:'Estimación',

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