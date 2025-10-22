

new gridjs.Grid({
    columns: [
        { id: "PersonaID", name: "IdPersona" },
        { id: "Apellido", name: "Apellido" },
        { id: "Nombre", name: "Nombre"},
        { id: "DNI", name: "DNI" },
        { id: "Email", name: "email" },
        { id: "FechaNacimiento", name: "FechaNacimiento"},
        { id: "Operaciones", name: "Operaciones",
        
        formatter: (cell, row) => {
            const personaID = row.cells[0].data;
            return gridjs.html(`
                    <a href="./modificardatos.html?parametro=${personaID}">a</a>
                    <a href="javascript:void(0);" onclick="eliminarPersona(${personaID});">b</a>
                `);
        }
    }
        ],
    
        sort: true,
        server: {
            url: "http://localhost:4000/api/personas",
            then: data => data.map(post => [post.PersonaID, post.Apellido, post.Nombre, post.DNI, post.Email, post.FechaNacimiento, "a"])
            },
            pagination: true,
            search: true,
            language: {
                "search": "buscar...",
                "pagination": {
                    "previous": "anterior",
                    "next": "siguiente",
                    "of": "de",
                    "results": "resultados",
                    "to": "a"
                    }
                    }
                }).render(document.getElementById("wrapper"));



function eliminarPersona(personaId) {

    const url = `http://localhost:4000/api/eliminarPersonasId/${personaId}` ;
                    
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);

            }
                    
            const contentType = response.headers.get("content-type"); 
            if (contentType && contentType.includes ("application/json")) {
                return response.json();
            } else {
                console.warn("Respuesta sin JSON. Asumiendo éxito.");
                return {success: true }; 
            }
        })
        .then(data => {
            console.log("persona eliminada con exito. respuesta del servidor:", data);
            alert(`la persona con ID ${personaId} ha sido eliminada.`);
                window.location.reload();

         })
         .catch(error => {
            console.error("hubo un error al eliminar la persona:", error);
            alert(`error al eliminar: ${error.message}`);
        
         });
}
                    
                    