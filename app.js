// CONFIGURACIÓN DE SUPABASE
const URL_SUPABASE = "https://gvsdufimgilqislimsuj.supabase.co";
const KEY_SUPABASE = "sb_publishable_RaOIql7imrr4rsUa0LmMaQ_IYvKHs_y";

// Inicializamos el cliente usando la S mayúscula de la librería original
const supabaseClient = supabase.createClient(URL_SUPABASE, KEY_SUPABASE);

// 1. Lógica para desplegar/ocultar las secciones (Precios, Diseños, Referencias)
function toggleSeccion(idSeccion) {
    const seccion = document.getElementById(idSeccion);
    seccion.classList.toggle('oculto');
}

// 2. Lógica para controlar la ventana flotante del formulario (Modal)
function mostrarModal() {
    document.getElementById('modalCita').classList.remove('oculto');
}

function ocultarModal() {
    document.getElementById('modalCita').classList.add('oculto');
}

// 3. Capturar el envío del formulario y guardarlo en la Base de Datos
document.getElementById('formCita').addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // Recolectamos los datos escritos por el usuario
    const nombre = document.getElementById('nombre').value;
    const phone = document.getElementById('telefono').value;
    const zona = document.getElementById('zona').value;
    const fecha = document.getElementById('fecha').value;

    try {
        // Insertamos los datos en la tabla llamada 'citas' en Supabase
        const { data, error } = await supabaseClient
            .from('citas')
            .insert([
                { 
                    nombre: nombre, 
                    telefono: phone, 
                    zona_cuerpo: zona, 
                    fecha_hora: fecha 
                }
            ]);

        if (error) throw error;

        // Si todo sale bien:
        alert('¡Solicitud enviada con éxito! El tatuador se pondrá en contacto contigo.');
        document.getElementById('formCita').reset(); // Limpia el formulario
        ocultarModal(); // Cierra la ventana flotante

    } catch (error) {
        console.error('Error al guardar en Supabase:', error.message);
        alert('Hubo un problema al registrar tu cita. Inténtalo de nuevo.');
    }
});
