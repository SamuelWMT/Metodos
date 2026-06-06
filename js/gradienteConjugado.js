function resolverGradienteConjugado(){

    const A = [
        [4,1,0],
        [1,3,1],
        [0,1,2]
    ];

    const b = [
        1,
        2,
        3
    ];

    const n = b.length;

    let x = new Array(n).fill(0);

    function multMatVec(M,v){

        let r = [];

        for(let i=0;i<M.length;i++){

            let suma = 0;

            for(let j=0;j<v.length;j++){

                suma += M[i][j]*v[j];

            }

            r.push(suma);

        }

        return r;
    }

    function dot(a,b){

        let suma = 0;

        for(let i=0;i<a.length;i++){

            suma += a[i]*b[i];

        }

        return suma;
    }

    function resta(a,b){

        return a.map(
            (v,i)=>v-b[i]
        );

    }

    function suma(a,b){

        return a.map(
            (v,i)=>v+b[i]
        );

    }

    function escalar(v,k){

        return v.map(
            e=>e*k
        );

    }

    let r = resta(
        b,
        multMatVec(A,x)
    );

    let p = [...r];

    let tabla = "";

    let iter = 0;

    while(iter < 20){

        const Ap =
        multMatVec(A,p);

        const alpha =
        dot(r,r)
        /
        dot(p,Ap);

        x = suma(
            x,
            escalar(
                p,
                alpha
            )
        );

        const rNuevo =
        resta(
            r,
            escalar(
                Ap,
                alpha
            )
        );

        const error =
        Math.sqrt(
            dot(
                rNuevo,
                rNuevo
            )
        );

        tabla += `

        <tr>

            <td>${iter+1}</td>

            <td>${x[0].toFixed(6)}</td>

            <td>${x[1].toFixed(6)}</td>

            <td>${x[2].toFixed(6)}</td>

            <td>${error.toFixed(6)}</td>

        </tr>

        `;

        if(error < 0.0001){

            r = rNuevo;
            break;

        }

        const beta =
        dot(
            rNuevo,
            rNuevo
        )
        /
        dot(
            r,
            r
        );

        p =
        suma(
            rNuevo,
            escalar(
                p,
                beta
            )
        );

        r = rNuevo;

        iter++;
    }

    document.getElementById(
        "resultadoSistema"
    ).innerHTML = `

        <h4>Gradiente Conjugado</h4>

        <p>

            Método iterativo para
            sistemas simétricos
            definidos positivos.

        </p>

        <table class="table table-bordered">

            <thead>

                <tr>

                    <th>Iter</th>
                    <th>X1</th>
                    <th>X2</th>
                    <th>X3</th>
                    <th>Error</th>

                </tr>

            </thead>

            <tbody>

                ${tabla}

            </tbody>

        </table>

        <h5>

            Solución Final

        </h5>

        <p>

            x₁ = ${x[0].toFixed(6)}
            <br>

            x₂ = ${x[1].toFixed(6)}
            <br>

            x₃ = ${x[2].toFixed(6)}

        </p>

    `;
}