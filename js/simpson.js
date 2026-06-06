function calcularSimpson() {

    function f(x){
        return 8 + 0.45*x;
    }

    const a = 0;
    const b = 30;

    const n = 10;

    const h = (b-a)/n;

    let suma =
        f(a) + f(b);

    for(let i=1;i<n;i++){

        if(i%2===0){

            suma +=
                2*f(a+i*h);

        }else{

            suma +=
                4*f(a+i*h);

        }

    }

    const resultado =
        (h/3)*suma;

    document.getElementById(
        "resultadoIntegracion"
    ).innerHTML = `

        <h4>Simpson 1/3</h4>

        <p>
            Costo acumulado estimado:
        </p>

        <h2>
            Bs ${resultado.toFixed(2)}
        </h2>

        <p>
            Simpson suele ofrecer una
            aproximación más precisa.
        </p>
        <p>

        Este monto representa el gasto acumulado
        aproximado de una familia durante el mes.

        </p>

    `;
}