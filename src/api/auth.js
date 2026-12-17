import api  from "./usuarios";

export async function registrar(nombre,email,pass){
    const respuesta = await api.post('api/auth/registrar', {
        nombre,
        email,
        pass
    });
    
    return respuesta.data;
};

export async function iniciarSesion(identificador, pass) {
    const respuesta = await api.post('/api/auth/login', {
        identificador,
        pass
    });

    return respuesta.data;
}


export async function modificarPerfil(nombre, email) {
    const respuesta = await api.put('/api/auth/perfil', {
        nombre,
        email
    });

    return respuesta.data;
}

export default api;