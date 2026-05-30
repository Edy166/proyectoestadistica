const datos=[];
document.getElementById("aceptar").addEventListener("click", function() 
{
    let datosString = document.getElementById("numeroDatos").value;
    let muestraString = document.getElementById("muestra").value;
    let numeroDeDatos = parseInt(datosString);
    let muestra = parseInt(muestraString);

    if(numeroDeDatos <0 || muestra <0 )
    {
    let respuesta = document.getElementById("datos")
    let nuevo = document.createElement("p");
    nuevo.textContent = `No puede ingresar numeros negativos`
    respuesta.appendChild(nuevo);
    return;
    }

    else if ( datosString ==="" || muestraString ==="")
    {
    let respuesta = document.getElementById("datos");
    let nuevo = document.createElement("p");
    nuevo.textContent = "Debe llenar todos los campos";
    respuesta.appendChild(nuevo);
    return
    }
    
    let inputsExistentes = document.querySelectorAll(".cajasDatos");
    
    if(inputsExistentes.length === 0)
    {
        iteraciones();
    }
});

document.getElementById("limpiar").addEventListener("click", function() 
{
    document.getElementById("numeroDatos").value = "";
    document.getElementById("muestra").value ="";
    document.getElementById("datos").textContent = "";
    document.getElementById("contenedorTabla1").innerHTML = "";
    document.getElementById("contenedorTabla2").innerHTML = "";
});

const iteraciones = () => 
{
    let numeroDeDatos = parseInt(document.getElementById("numeroDatos").value);
    let contenedor = document.getElementById("datos");
    contenedor.innerHTML = "";

    for(let i = 0; i < numeroDeDatos; i++)
    {
        let input = document.createElement("input");
        input.type = "number";
        input.placeholder = `Dato ${i+1}`;
        input.classList.add("cajasDatos");
        contenedor.appendChild(input);
    }

    let boton = document.createElement("input");
    boton.type = "button";
    boton.value = "Aceptar";
    boton.classList.add("botones");
    boton.id = "calcular";

    let botonLimpear = document.createElement("input");
    botonLimpear.type = "button";
    botonLimpear.value = "Limpiar datos ";
    botonLimpear.classList.add("botones");
    botonLimpear.id = "limpiarDatos";

    let contenedorBotones = document.createElement("div");
    contenedorBotones.id = "contenedorBotones";
    contenedor.appendChild(contenedorBotones);
    contenedorBotones.appendChild(boton);
    contenedorBotones.appendChild(botonLimpear);  

    boton.addEventListener("click", calcular);
    botonLimpear.addEventListener("click", limpiarDatos);
}

const limpiarDatos = () =>
{
    let inputs = document.querySelectorAll(".cajasDatos");
    for(let input of inputs)
    {
        input.value = "";
    }

    let mensajes = document.querySelectorAll("#contenedorBotones p");
    for(let mensaje of mensajes)
    {
        mensaje.remove();
    }

    document.getElementById("contenedorTabla1").innerHTML = "";
    document.getElementById("contenedorTabla2").innerHTML = "";
}

const calcular = () =>
{
    let inputs = document.querySelectorAll(".cajasDatos");

    for(let input of inputs)
    { 
        if(input.value === "")
        { 
            let respuesta = document.getElementById("contenedorBotones");
            let nuevo = document.createElement("p");
            nuevo.textContent = "Debe llenar todos los campos";
            respuesta.appendChild(nuevo);  
            return;
        }
        else if (input.value < 0)
        {
            let respuesta = document.getElementById("contenedorBotones");
            let nuevo = document.createElement("p");
            nuevo.textContent = "No puede ingresar numeros negativos";
            respuesta.appendChild(nuevo);  
            return;
        }
    }
    
    datos.length = 0;
    for(let input of inputs)
    {
        datos.push(parseInt(input.value));
    }
    
    tablas();
}

const generarCombinaciones = (datos, muestra) =>
{
    let combinaciones = [];

    const recurso = (combinacionActual, inicio) =>
    {
        if(combinacionActual.length === muestra)
        {
            combinaciones.push([...combinacionActual]);
            return;
        }

        for(let i = inicio; i < datos.length; i++)
        {
            combinacionActual.push(datos[i]);
            recurso(combinacionActual, i + 1);
            combinacionActual.pop();
        }
    }

    recurso([], 0);
    return combinaciones;
}

const tablas = () =>
{
    let muestra = parseInt(document.getElementById("muestra").value);
    let combinaciones = generarCombinaciones(datos, muestra);

    let medias = combinaciones.map(combinacion =>
    {
        let suma = combinacion.reduce((acc, num) => acc + num, 0);
        return suma / muestra;
    });

    let frecuencias = {};
    medias.forEach(media =>
    {
        if(frecuencias[media])
        {
            frecuencias[media]++;
        }
        else
        {
            frecuencias[media] = 1;
        }
    });

    let sumaFa = 0;
    let sumaXfa = 0;

    for(let media in frecuencias)
    {
        let fa = frecuencias[media];
        let xfa = parseFloat(media) * fa;
        sumaFa += fa;
        sumaXfa += xfa;
    }

    let mediaDeMedias = sumaXfa / sumaFa;
    mostrarTabla1(combinaciones, medias);
    mostrarTabla2(frecuencias, sumaFa, sumaXfa, mediaDeMedias);
}

const mostrarTabla1 = (combinaciones, medias) =>
{
    let contenedor = document.getElementById("contenedorTabla1");
    contenedor.innerHTML = "";

    let tabla = document.createElement("table");
    tabla.id = "tabla1";

    let thead = document.createElement("thead");
    let tbody = document.createElement("tbody");

    let colsPorFila = Math.ceil(Math.sqrt(combinaciones.length));
    let totalFilas = Math.ceil(combinaciones.length / colsPorFila);

    let filaTitulos = document.createElement("tr");
    for(let i = 0; i < colsPorFila; i++)
    {
        let thM = document.createElement("th");
        thM.textContent = "M";
        let thX = document.createElement("th");
        thX.textContent = "X̄";
        filaTitulos.appendChild(thM);
        filaTitulos.appendChild(thX);
    }
    thead.appendChild(filaTitulos);

    for(let fila = 0; fila < totalFilas; fila++)
    {
        let tr = document.createElement("tr");
        for(let col = 0; col < colsPorFila; col++)
        {
            let index = col * totalFilas + fila;

            let td1 = document.createElement("td");
            let td2 = document.createElement("td");

            if(index < combinaciones.length)
            {
                td1.textContent = combinaciones[index].join(",");
                td2.textContent = medias[index];
            }

            tr.appendChild(td1);
            tr.appendChild(td2);
        }
        tbody.appendChild(tr);
    }

    tabla.appendChild(thead);
    tabla.appendChild(tbody);
    contenedor.appendChild(tabla);
}

const mostrarTabla2 = (frecuencias, sumaFa, sumaXfa, mediaDeMedias) =>
{
    let contenedor = document.getElementById("contenedorTabla2");
    contenedor.innerHTML = "";

    let tabla = document.createElement("table");
    tabla.id = "tabla2";

    let thead = document.createElement("thead");
    let tbody = document.createElement("tbody");

    let filaTitulos = document.createElement("tr");
    let titulos = ["X̄", "fa", "X̄ · fa"];
    titulos.forEach(titulo =>
    {
        let th = document.createElement("th");
        th.textContent = titulo;
        filaTitulos.appendChild(th);
    });
    thead.appendChild(filaTitulos);

    for(let media in frecuencias)
    {
        let fa = frecuencias[media];
        let xfa = parseFloat(media) * fa;

        let tr = document.createElement("tr");
        let td1 = document.createElement("td");
        td1.textContent = media;
        let td2 = document.createElement("td");
        td2.textContent = fa;
        let td3 = document.createElement("td");
        td3.textContent = xfa;

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tbody.appendChild(tr);
    }

    let trTotal = document.createElement("tr");
    let tdVacio = document.createElement("td");
    tdVacio.textContent = "Total";
    let tdSumaFa = document.createElement("td");
    tdSumaFa.textContent = sumaFa;
    let tdSumaXfa = document.createElement("td");
    tdSumaXfa.textContent = sumaXfa;
    trTotal.appendChild(tdVacio);
    trTotal.appendChild(tdSumaFa);
    trTotal.appendChild(tdSumaXfa);
    tbody.appendChild(trTotal);

    tabla.appendChild(thead);
    tabla.appendChild(tbody);

    let filaFinal = document.createElement("div");
    filaFinal.id = "filaFinal";

    let mediaParrafo = document.createElement("p");
    mediaParrafo.innerHTML = `X̄ = X̄·fa / fa <br> X̄ = ${sumaXfa} / ${sumaFa} = ${mediaDeMedias}`;
    mediaParrafo.id = "mediaDeMedias";

    filaFinal.appendChild(tabla);
    filaFinal.appendChild(mediaParrafo);
    contenedor.appendChild(filaFinal);
}
