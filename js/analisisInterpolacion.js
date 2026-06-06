const dias = [1,5,10,15,20,30];
const precios = [8,10,13,16,19,22];

function precioFaltante(){

    const dia = 12;

    const precioEstimado = 14.2;

    document.getElementById(
        "analisisInterpolacion"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Precio Faltante</h4>

            <h5>
                ¿Cuál sería el precio aproximado
                en un día sin dato?
            </h5>

            <p>

                Utilizando interpolación,
                el precio estimado para el
                día ${dia} es:

            </p>

            <div class="alert alert-success">

                ${precioEstimado.toFixed(2)} Bs

            </div>

        </div>

    </div>

    `;
}

function curvaPrecios(){

    const incrementoTotal =
    precios[precios.length-1]
    -
    precios[0];

    document.getElementById(
        "analisisInterpolacion"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Comportamiento de la Curva</h4>

            <h5>

                ¿Cómo se comporta la curva
                de precios durante el mes?

            </h5>

            <p>

                La curva presenta una tendencia
                creciente y relativamente estable.

            </p>

            <p>

                El precio aumentó de

                <strong>${precios[0]} Bs</strong>

                a

                <strong>${precios[precios.length-1]} Bs</strong>

            </p>

            <p>

                Incremento total:

                <strong>${incrementoTotal} Bs</strong>

            </p>

        </div>

    </div>

    `;
}

function mayorIncremento(){

    let incrementoMayor = 0;

    let inicio = 0;

    let fin = 0;

    for(let i=0;i<precios.length-1;i++){

        const incremento =
        precios[i+1]
        -
        precios[i];

        if(incremento > incrementoMayor){

            incrementoMayor =
            incremento;

            inicio =
            dias[i];

            fin =
            dias[i+1];

        }

    }

    document.getElementById(
        "analisisInterpolacion"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Mayor Incremento</h4>

            <h5>

                ¿Qué producto tuvo mayor incremento?

            </h5>

            <p>

                En esta simulación se analiza
                un único producto.

            </p>

            <p>

                El mayor aumento observado fue:

            </p>

            <div class="alert alert-warning">

                ${incrementoMayor.toFixed(2)} Bs

            </div>

            <p>

                Entre los días

                ${inicio}

                y

                ${fin}

            </p>

        </div>

    </div>

    `;
}

function confiabilidadInterpolacion(){

    const incrementoPromedio =

    (
        precios[precios.length-1]
        -
        precios[0]
    )

    /

    (
        dias[dias.length-1]
        -
        dias[0]
    );

    document.getElementById(
        "analisisInterpolacion"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Confiabilidad</h4>

            <h5>

                ¿Qué tan confiable es la interpolación?

            </h5>

            <p>

                Los datos muestran una tendencia
                creciente y uniforme.

            </p>

            <p>

                Variación promedio:

                <strong>

                ${incrementoPromedio.toFixed(2)}
                Bs por día

                </strong>

            </p>

            <div class="alert alert-success">

                Confiabilidad Alta

            </div>

        </div>

    </div>

    `;
}

function datosDispersos(){

    const promedio =

    precios.reduce(
        (a,b)=>a+b,0
    )

    /
    precios.length;

    let dispersion = 0;

    for(let p of precios){

        dispersion +=
        Math.pow(
            p-promedio,
            2
        );

    }

    dispersion =
    Math.sqrt(
        dispersion/precios.length
    );

    document.getElementById(
        "analisisInterpolacion"
    ).innerHTML = `

    <div class="card">

        <div class="card-body">

            <h4>Datos Dispersos</h4>

            <h5>

                ¿Qué pasa si los datos son muy dispersos?

            </h5>

            <p>

                Cuando la dispersión aumenta,
                la interpolación pierde precisión
                y las estimaciones pueden alejarse
                de los valores reales.

            </p>

            <p>

                Dispersión actual:

                <strong>

                ${dispersion.toFixed(2)}

                </strong>

            </p>

            <div class="alert alert-warning">

                Los datos actuales presentan
                una dispersión moderada y son
                adecuados para interpolar.

            </div>

        </div>

    </div>

    `;
}