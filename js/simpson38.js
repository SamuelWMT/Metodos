function calcularSimpson38(){

    function f(x){
        return 8 + 0.45*x;
    }

    const a = 0;
    const b = 30;

    const n = 9;

    const h = (b-a)/n;

    let suma = f(a) + f(b);

    for(let i=1;i<n;i++){

        if(i%3===0){

            suma += 2*f(a+i*h);

        }else{

            suma += 3*f(a+i*h);

        }

    }

    const resultado =
        ((3*h)/8)*suma;

    document.getElementById(
        "resultadoIntegracion"
    ).innerHTML = `

        <h4>Simpson 3/8</h4>

        <h2>
            Bs ${resultado.toFixed(2)}
        </h2>

        <p>
            Método de integración de
            orden superior para estimar
            el costo acumulado mensual.
        </p>

    `;
}