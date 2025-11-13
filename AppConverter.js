function convertirLongitud(event){
    event.preventDefault();//No carga la pagina o se recarga solo...
    const tipo = document.getElementById(`tipo`).value;
    const valor = parseFloat(document.getElementById(`valor`).value);
    
    if (isNaN(valor) || valor <= 0){
        document.getElementById(`resultadoLongitud`).innerHTML = "Ingresa un numero mayor a 0";
        return;
    }

    //Creacion de diccionario para longitud.
    const diccionarioLongitud ={
        "m-->km": valor => valor / 1000,
        "km-->m": valor => valor * 1000,
        "cm-->m": valor => valor / 100,
        "m-->cm": valor => valor * 100
    };
    
    if (tipo in diccionarioLongitud){
        const resultado = diccionarioLongitud[tipo](valor);
        const localString = resultado.toLocaleString('en');
        document.getElementById(`resultadoLongitud`).innerHTML = `${tipo} ==>${localString}`;
    }
    else{
        document.getElementById(`resultadoLongitud`).innerHTML = "Valor no soportado...";
    }    
}

function convertirTemperatura(event){
    event.preventDefault();//No carga la pagina o se recarga solo...
    const tipo = document.getElementById("temperaturaTipo").value;
    const valor = parseFloat(document.getElementById(`valorTemperatura`).value);
    
    if (isNaN(valor) || valor <= 0){
        document.getElementById(`resultadoTemperatura`).innerHTML = "Ingresa un numero mayor a 0";
        return;
    }

    //Creaciom de diccionario para temperatura
    const diccionarioTemperatura={
        "c-->f": valor => (valor * 9/5) + 32,
        "f-->c": valor => (valor - 32) * 5/9
    };
    
    if (tipo in diccionarioTemperatura){
        const resultado = diccionarioTemperatura[tipo](valor);
        const localString = resultado.toLocaleString('en');
        document.getElementById(`resultadoTemperatura`).innerHTML = `${tipo} ==>${localString}`;
    }
    else{
        document.getElementById(`resultadoTemperatura`).innerHTML = "Valor no soportado...";
    }    
}""

function limpiarPantallaTemperatura(){
    const form = document.getElementById("formTemp");
    form.reset();
    document.getElementById(`resultadoTemperatura`).innerHTML = "";
}

function limpiarPantallaLongitud(){
    const form = document.getElementById(`formLong`);
    form.reset();
    document.getElementById(`resultadoLongitud`).innerHTML = "";
}
