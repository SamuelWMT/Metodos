function f(x){
    return x*x*x - 6*x*x + 11*x - 6;
}

function biseccion(){

    let a = 0.5;
    let b = 1.5;

    let error = 1;
    let xr = 0;

    let tabla = "";

    let iter = 0;

    while(error > 0.0001 && iter < 50){

        let anterior = xr;

        xr = (a+b)/2;

        if(iter > 0){
            error =
            Math.abs(
                xr-anterior
            );
        }

        tabla += `
        <tr>
            <td>${iter+1}</td>
            <td>${xr.toFixed(6)}</td>
            <td>${error.toFixed(6)}</td>
        </tr>
        `;

        if(f(a)*f(xr)<0){

            b=xr;

        }else{

            a=xr;

        }

        iter++;
    }

    document.getElementById(
        "resultadoRaices"
    ).innerHTML = `

    <h4>Bisección</h4>

    <h3>
        Raíz ≈ ${xr.toFixed(6)}
    </h3>

    <table class="table table-bordered">

        <thead>

            <tr>

                <th>Iteración</th>
                <th>Xr</th>
                <th>Error</th>

            </tr>

        </thead>

        <tbody>

            ${tabla}

        </tbody>

    </table>

    `;
}