var rep = 0;
let menu = 
"Menu de opciones\n"
+"1)Conversion de longitud y temperatura\n"
+"2)Salir\n"
+"Digite opcion abajo ▼ \n";

let textConLong = 
"Conversion de longitud\n"+
"1)m-->km\n"+
"2)km-->m\n"+
"3)cm-->m\n"+
"4)m-->cm\n"+
"Convertir temperatura\n"+
"5)C-->F\n"+
"6)F-->C\n"+
"Digite opcion abajo ▼\n";

do{
    const opt = Number(prompt(menu));
    switch (opt){
        case 1:
            verificarTipo();
            break;
        case 2:
            alert("Saliendo del programa...\n"
                +"Este programa fue hecho por yeinher algarin\n");
            rep = 1;
            break;
    } 
}while(rep != 1);

function verificarTipo(){
    optTipos = Number(prompt(textConLong))
    let tipo = "";
    switch (optTipos){
        case 1: tipo = "m-->km"; break;
        case 2: tipo = "km-->m"; break;
        case 3: tipo = "cm-->m"; break;
        case 4: tipo = "m-->cm"; break;
        case 5: tipo = "c-->f"; break;
        case 6: tipo = "f-->c"; break;
        default:
            alert("Opcion no soportada...")
            verificarTipo();
            break;
    }
    VerificarValor(tipo);
}

function VerificarValor(tipo){
    valor = Number(prompt("Digite valor: \n"));
    if (!isNaN(valor)){
        convertir(valor,tipo)
    } else(
        alert("Valor no soportado")
    );
}

function convertir(valor, tipo){
    //Creacion de diccionario para longitud.
    const diccionarioLongitud ={
        "m-->km": valor => valor / 1000,
        "km-->m": valor => valor * 1000,
        "cm-->m": valor => valor / 100,
        "m-->cm": valor => valor * 100
    };
    
    //Creaciom de diccionario para temperatura
    const diccionarioTemperatura={
        "c-->f": valor => (valor * 9/5) + 32,
        "f-->c": valor => (valor - 32) * 9/5
    };
    
    if (tipo in diccionarioLongitud){
        const resultado = diccionarioLongitud[tipo](valor);
        alert(`Valor convertido ${tipo}: ${resultado.toFixed(2)}`)
    }
    else if (tipo in diccionarioTemperatura){
        const resultado = diccionarioTemperatura[tipo](valor);
        alert(`Valor convertido ${tipo}: ${resultado.toFixed(2)}`);
    }
    else(
        alert("Valor no soportado...")
    );
};