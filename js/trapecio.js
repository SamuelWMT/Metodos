function calcularTrapecio() {

    function f(x){
        return 8 + 0.45*x;
    }

    const a = 0;
    const b = 30;
    const n = 10;

    const h = (b-a)/n;

    let suma = f(a) + f(b);

    for(let i=1;i<n;i++){

        suma += 2*f(a+i*h);

    }

    const resultado =
        (h/2)*suma;
    const dias = [];
    const precios = [];

    for(let i=0;i<=30;i++){

        dias.push(i);

        precios.push(
            f(i)
        );

    }

    dibujarGraficoIntegracion(
        dias,
        precios,
        "Trapecio"
    );
    document.getElementById(
        "resultadoIntegracion"
    ).innerHTML = `

        <h4>Regla del Trapecio</h4>

        <p>
            Costo acumulado estimado:
        </p>

        <h2>
            Bs ${resultado.toFixed(2)}
        </h2>

        <p>
            Representa el gasto total
            aproximado durante 30 días.
        </p>

    `;
}

function dibujarGraficoIntegracion(
    dias,
    precios,
    metodo
){

    const ctx =
    document.getElementById(
        "graficoIntegracion"
    );

    if(window.graficoIntegracionObj){

        window.graficoIntegracionObj.destroy();

    }

    window.graficoIntegracionObj =
    new Chart(ctx, {

        type:'line',

        data:{

            labels:dias,

            datasets:[{

                label:
                "Precio diario",

                data:precios,

                borderWidth:3,

                fill:true

            }]

        },

        options:{
            responsive:true
        }

    });

}