const estado = {
    usuarios: []
};

const formulario = document.getElementsByid ("formulario");

const campos = {
    nombre: document.getElementById("nombre"),
    correo: document.getElementById("correo"),
    contraseña: document.getElementById("contraseña")
    edad: document.getElementById("edad")
};

formulario.addEventListener("submit", manejarSubmit);

function manejarSubmit(e){
    e.preventDefault();

    const datos = obtenerDatos();
    conts errores = validarFormulario(datos);

    if (Object.keys (errores).length > 0) {
        mostrarErrores(errores);
        return
    }
    if (usuarioExistente(datos.correo)){
        alert("El correo ya está registrado");

    }
    }