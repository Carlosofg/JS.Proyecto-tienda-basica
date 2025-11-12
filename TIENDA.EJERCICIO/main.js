let usuarios = new Array(5);

let frigorificos = [
  
  "🐔 Pollo   5$",
  "🥩 Carne   7$",
  "🐟 Pescado   3$",
  "🐖 Cerdo   4$"
];
let frutas = [

  "🍎 Manzana 2",
  "🍐 Pera 3",
  "🍊 Naranja 5",
  "🍋 Limón 1",
  "🥭 Mango 8"
];

let persona = {

    nombreCompleto: "",
    usuario: "",
    contrasena: 0,
    carrito: new Array(5).fill("Vacio"),
    totalcarrito: 0
};
let userLogueado = {

    idUser: 0
};

cargarUsuarios(usuarios,5); // LLENO EL ARRAY DE USUARIOS VACIOS
cargarUsuariosRegistrados(usuarios); // INICIALZO LOS DATOS DE LOS USUARIOS

let logueado = false; // PARA MANTENERLO EN EL LOGIN

while (!logueado) {

    if (login(usuarios,5,userLogueado) == 1) {

        alert("\tHAS LOGUEADO CORRECTAMENTE ✅");
        logueado = true;
    }
    else {
        alert("INTENTA DE NUEVO");
    }
}

let tiendaAbierta = true;

while (tiendaAbierta) {

    let opcionUser;

    opcionUser = mostrarMenu(); 

    switch(opcionUser) {

        case 0:

            tiendaAbierta = false;
            break;
        
        case 1:

            comprarFrigorificos(frigorificos,usuarios,userLogueado);
            break;

        case 2:

            comprarFrutas(frutas,usuarios,userLogueado);
            break;
        
        case 3:

            mostrarCarrito(usuarios,userLogueado);
            break;
        
        default:

            alert("No has elegido una opcion correcta");
            break;
    }
}
















/// FUNCIONES
function cargarUsuarios(array, n) {

    for (let i = 0; i < n; i++) {

        array[i] = structuredClone(persona);
    }
}

function cargarUsuariosRegistrados(array) {

    array[0] = {
        nombreCompleto: "Carlos Pérez",
        usuario: "cp",
        contrasena: 1,
        carrito: ["Vacio", "Vacio", "Vacio", "Vacio", "Vacio"],
        totalcarrito: 0
    };

    array[1] = {
        nombreCompleto: "María Gómez",
        usuario: "lleno",
        contrasena: 2,
        carrito: ["Lleno", "Lleno", "Lleno", "Lleno", "Lleno"],
        totalcarrito: 0
    };

    array[2] = {
        nombreCompleto: "Juan López",
        usuario: "jlopez",
        contrasena: 9012,
        carrito: ["Vacio", "Vacio", "Vacio", "Vacio", "Vacio"],
        totalcarrito: 0
    };

    array[3] = {
        nombreCompleto: "Lucía Torres",
        usuario: "ltorres",
        contrasena: 3456,
        carrito: ["Vacio", "Vacio", "Vacio", "Vacio", "Vacio"],
        totalcarrito: 0
    };

    array[4] = {
        nombreCompleto: "Pedro Díaz",
        usuario: "pdiaz",
        contrasena: 7890,
        carrito: ["Vacio", "Vacio", "Vacio", "Vacio", "Vacio"],
        totalcarrito: 0
    };
} 

function login(array,n,user) {
    
    let userInput = prompt("\t-- LOGIN ---\n" + "INGRESE SU USUARIO:");
        
    for (let i = 0; i < n; i++) {

        if (userInput == array[i].usuario) {
            
            let contrasenaInput = parseInt(prompt("\tINGRESA TU CONTRASEÑA"));

            for (let i = 0; i < n; i++) {

                if (contrasenaInput == array[i].contrasena) {

                    user.idUser = i;
                    return 1;
                }
        
                else if (i == n - 1 && contrasenaInput != array[i].contrasena ) {

                    return -1;
                }
            }
        }
        else if(i == n - 1 && userInput != array[i].usuario) {
            
            alert("USUARIO INCORRECTO");
            return -1;
        }
    }         
}

function mostrarMenu(){

    let opcion = parseInt(prompt("\t --- TIENDA --- \n" + 
        "1.Comprar frigorificos 🍖" + 
        "\n2.Comprar frutas 🍓" + 
        "\n3.Ver carrito 🛒" + 
        "\n0.Salir"));
   
    return opcion;
}

function mostrarCarrito(arrayUsuarios,userLogueado) {

    
    alert("TU CARRITO ACTUAL ES:" + "\n1." +
         arrayUsuarios[userLogueado.idUser].carrito[0] +
          "\n2." + arrayUsuarios[userLogueado.idUser].carrito[1] +
           "\n3." + arrayUsuarios[userLogueado.idUser].carrito[2] + 
           "\n4." + arrayUsuarios[userLogueado.idUser].carrito[3] + 
           "\n5." + arrayUsuarios[userLogueado.idUser].carrito[4] + 
            "\nTOTAL: $" + arrayUsuarios[userLogueado.idUser].totalcarrito);
}

function comprarFrigorificos(arrayFrigorificos, arrayUsuarios, userLog) {

    let idFrigorifico = parseInt(prompt("\t--- FRIGORIFICOS DISPONIBLES ---\n" + 
        "1." + arrayFrigorificos[0] + 
        "\n2." + arrayFrigorificos[1] + 
        "\n3." + arrayFrigorificos[2] +  
        "\n4." + arrayFrigorificos[3]));
        
    let cantidad;

    switch(idFrigorifico) {

        case 1:
            cantidad = parseInt(prompt("PRODUCTO: " + arrayFrigorificos[0] + "\nINGRESE LA CANTIDAD"));
            if(confirm("Total:  $" + 5 * cantidad + "\n¿ESTÁS SEGURO QUE DESEAS AÑADIR AL CARRITO?")) {
                
                let carrito = arrayUsuarios[userLog.idUser].carrito;
                let posVacio = carrito.indexOf("Vacio");

                if (posVacio !== -1) {
                    carrito[posVacio] = arrayFrigorificos[0];
                    arrayUsuarios[userLog.idUser].totalcarrito += 5 * cantidad;
                    alert("AÑADIDO CORRECTAMENTE ✅");
                } else {
                    alert("TIENES EL CARRITO LLENO ❌");
                    return -1;
                }
            }
            cantidad = 0;
            break;
        
        case 2:
            cantidad = parseInt(prompt("PRODUCTO: " + arrayFrigorificos[1] + "\nINGRESE LA CANTIDAD"));
            if(confirm("Total:  $" + 7 * cantidad + "\n¿ESTÁS SEGURO QUE DESEAS AÑADIR AL CARRITO?")) {
                
                let carrito = arrayUsuarios[userLog.idUser].carrito;
                let posVacio = carrito.indexOf("Vacio");

                if (posVacio !== -1) {
                    carrito[posVacio] = arrayFrigorificos[1];
                    arrayUsuarios[userLog.idUser].totalcarrito += 7 * cantidad;
                    alert("AÑADIDO CORRECTAMENTE ✅");
                } else {
                    alert("TIENES EL CARRITO LLENO ❌");
                    return -1;
                }
            }
            cantidad = 0;
            break;

        case 3:
            cantidad = parseInt(prompt("PRODUCTO: " + arrayFrigorificos[2] + "\nINGRESE LA CANTIDAD"));
            if(confirm("Total:  $" + 3 * cantidad + "\n¿ESTÁS SEGURO QUE DESEAS AÑADIR AL CARRITO?")) {
                
                let carrito = arrayUsuarios[userLog.idUser].carrito;
                let posVacio = carrito.indexOf("Vacio");

                if (posVacio !== -1) {
                    carrito[posVacio] = arrayFrigorificos[2];
                    arrayUsuarios[userLog.idUser].totalcarrito += 3 * cantidad;
                    alert("AÑADIDO CORRECTAMENTE ✅");
                } else {
                    alert("TIENES EL CARRITO LLENO ❌");
                    return -1;
                }
            }
            cantidad = 0;
            break;

        case 4:
            cantidad = parseInt(prompt("PRODUCTO: " + arrayFrigorificos[3] + "\nINGRESE LA CANTIDAD"));
            if(confirm("Total:  $" + 4 * cantidad + "\n¿ESTÁS SEGURO QUE DESEAS AÑADIR AL CARRITO?")) {
                
                let carrito = arrayUsuarios[userLog.idUser].carrito;
                let posVacio = carrito.indexOf("Vacio");

                if (posVacio !== -1) {
                    carrito[posVacio] = arrayFrigorificos[3];
                    arrayUsuarios[userLog.idUser].totalcarrito += 4 * cantidad;
                    alert("AÑADIDO CORRECTAMENTE ✅");
                } else {
                    alert("TIENES EL CARRITO LLENO ❌");
                    return -1;
                }
            }
            cantidad = 0;
            break;
        
        default:
            alert("ERROR: NO HAS SELECCIONADO UN PRODUCTO EXISTENTE ❌");
    }
}

function comprarFrutas(arrayFrutas, arrayUsuarios, userLog) {

    let idFruta = parseInt(prompt("\t--- FRUTAS DISPONIBLES ---\n" + 
        "1." + arrayFrutas[0] + 
        "\n2." + arrayFrutas[1] + 
        "\n3." + arrayFrutas[2] +  
        "\n4." + arrayFrutas[3] +  
        "\n5." + arrayFrutas[4]));

    let cantidad;

    switch (idFruta) {

        case 1:
            cantidad = parseInt(prompt("PRODUCTO: " + arrayFrutas[0] + "\nINGRESE LA CANTIDAD"));
            if(confirm("Total:  $" + 2 * cantidad + "\n¿ESTÁS SEGURO QUE DESEAS AÑADIR AL CARRITO?")) {

                let carrito = arrayUsuarios[userLog.idUser].carrito;
                let posVacio = carrito.indexOf("Vacio");

                if (posVacio !== -1) {
                    carrito[posVacio] = arrayFrutas[0];
                    arrayUsuarios[userLog.idUser].totalcarrito += 2 * cantidad;
                    alert("AÑADIDO CORRECTAMENTE ✅");
                } else {
                    alert("TIENES EL CARRITO LLENO ❌");
                    return -1;
                }
            }
            cantidad = 0;
            break;

        case 2:
            cantidad = parseInt(prompt("PRODUCTO: " + arrayFrutas[1] + "\nINGRESE LA CANTIDAD"));
            if(confirm("Total:  $" + 3 * cantidad + "\n¿ESTÁS SEGURO QUE DESEAS AÑADIR AL CARRITO?")) {

                let carrito = arrayUsuarios[userLog.idUser].carrito;
                let posVacio = carrito.indexOf("Vacio");

                if (posVacio !== -1) {
                    carrito[posVacio] = arrayFrutas[1];
                    arrayUsuarios[userLog.idUser].totalcarrito += 3 * cantidad;
                    alert("AÑADIDO CORRECTAMENTE ✅");
                } else {
                    alert("TIENES EL CARRITO LLENO ❌");
                    return -1;
                }
            }
            cantidad = 0;
            break;

        case 3:
            cantidad = parseInt(prompt("PRODUCTO: " + arrayFrutas[2] + "\nINGRESE LA CANTIDAD"));
            if(confirm("Total:  $" + 5 * cantidad + "\n¿ESTÁS SEGURO QUE DESEAS AÑADIR AL CARRITO?")) {

                let carrito = arrayUsuarios[userLog.idUser].carrito;
                let posVacio = carrito.indexOf("Vacio");

                if (posVacio !== -1) {
                    carrito[posVacio] = arrayFrutas[2];
                    arrayUsuarios[userLog.idUser].totalcarrito += 5 * cantidad;
                    alert("AÑADIDO CORRECTAMENTE ✅");
                } else {
                    alert("TIENES EL CARRITO LLENO ❌");
                    return -1;
                }
            }
            cantidad = 0;
            break;

        case 4:
            cantidad = parseInt(prompt("PRODUCTO: " + arrayFrutas[3] + "\nINGRESE LA CANTIDAD"));
            if(confirm("Total:  $" + 1 * cantidad + "\n¿ESTÁS SEGURO QUE DESEAS AÑADIR AL CARRITO?")) {

                let carrito = arrayUsuarios[userLog.idUser].carrito;
                let posVacio = carrito.indexOf("Vacio");

                if (posVacio !== -1) {
                    carrito[posVacio] = arrayFrutas[3];
                    arrayUsuarios[userLog.idUser].totalcarrito += 1 * cantidad;
                    alert("AÑADIDO CORRECTAMENTE ✅");
                } else {
                    alert("TIENES EL CARRITO LLENO ❌");
                    return -1;
                }
            }
            cantidad = 0;
            break;

        case 5:
            cantidad = parseInt(prompt("PRODUCTO: " + arrayFrutas[4] + "\nINGRESE LA CANTIDAD"));
            if(confirm("Total:  $" + 8 * cantidad + "\n¿ESTÁS SEGURO QUE DESEAS AÑADIR AL CARRITO?")) {

                let carrito = arrayUsuarios[userLog.idUser].carrito;
                let posVacio = carrito.indexOf("Vacio");

                if (posVacio !== -1) {
                    carrito[posVacio] = arrayFrutas[4]; // 🔧 corregido (antes era [3])
                    arrayUsuarios[userLog.idUser].totalcarrito += 8 * cantidad;
                    alert("AÑADIDO CORRECTAMENTE ✅");
                } else {
                    alert("TIENES EL CARRITO LLENO ❌");
                    return -1;
                }
            }
            cantidad = 0;
            break;

        default:
            alert("ERROR: NO HAS SELECCIONADO UN PRODUCTO EXISTENTE ❌");
    }
}