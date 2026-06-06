function simularEuler() {

    let R = parseFloat(
        document.getElementById("r0").value
    );

    const h = 0.1;

    const tiempo = [];
    const reservas = [];

    for(let t=0; t<=10; t+=h){

        tiempo.push(t.toFixed(1));
        reservas.push(R);

        const dR = 100 - 5*R;

        R = R + h*dR;
    }

    document.getElementById("resultadoEDO").innerHTML = `

        <h4>Método de Euler</h4>

        <p>
        Simulación realizada durante 10 unidades de tiempo.
        </p>

        <p>
        Reserva final:
        <strong>${R.toFixed(2)}</strong>
        </p>

    `;

    dibujarGraficoEDO(
        tiempo,
        reservas,
        "Euler"
    );
}

/* ===== GRAFICO ===== */

function dibujarGraficoEDO(
    tiempo,
    reservas,
    metodo
){

    const ctx =
        document.getElementById(
            "graficoEDO"
        );

    if(window.graficoEDOObj){
        window.graficoEDOObj.destroy();
    }

    window.graficoEDOObj = new Chart(ctx, {

        type:'line',

        data:{

            labels:tiempo,

            datasets:[{

                label:`Reserva (${metodo})`,

                data:reservas,

                borderWidth:3,

                fill:false

            }]
        },

        options:{
            responsive:true
        }

    });

}