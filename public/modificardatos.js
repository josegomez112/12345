document.getElementById('volver').addEventListener('click', function(){
    window.location.href = './index.html';

});

const  parametro = new URLSearchParams(window.location.search);

const id = parametro.get('parametro');

const url = 'http://localhost:4000/api/personasId/'+id;


fetch(url)
.then(response => {
    if (!response.ok) {
        throw new Error(`Error en la red: ${response.statusText}`);

    }

    return response.json();
})

.then(data => {
    if (data.length > 0) {
        const persona = data[0];
        const PersonaID = persona.PersonaID;
        const Nombre = persona.Nombre
        const Apellido =persona.Apellido;
        const DNI = persona.DNI;
        const Email = persona.Email;
        const FechaNacimiento = persona.FechaNacimiento;

        document.getElementById("apellido").value = Apellido ;
        document.getElementById("nombre").value = Nombre ;
        document.getElementById("dni").value = DNI ;
        document.getElementById("email").value = Email ;
        document.getElementById("fechaNacimiento").value = FechaNacimiento ;
    
    } else {
        console.log("no se encontraron datos de la persoona.");
    }
})
.catch(error => {
    console.error('hubo un problema con la solicitud fetch:', error);
});

document.getElementById("grabar").addEventListener("click",async () => {
    const apellido  = document.getElementById("apellido").value;
    const nombre = document.getElementById("nombre").value;
    const dni = document.getElementById("dni").value;
    const email  = document.getElementById("email").value;
    const fechaNacimiento = document.getElementById("fechaNacimiento").value;

    const data = { 
        id: id,
        apellido: apellido,
        nombre: nombre,
        dni: dni,
        email: email,
        fechaNacimiento: fechaNacimiento,
    };


try {
    const response = await fetch('/save-Actualizarpersona', {
        method: 'POST',
        hearders: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(data)
    });

    const result = await response.text();
    alert(result);
    console.log(result);
    window.location.href = './index.html';
} catch (error) {
    console.error('Error:',error);
    alert('hubo un error al actualizar los datos.');
}
});



