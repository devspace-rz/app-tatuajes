// CONFIGURACIÓN DE SUPABASE (Reemplaza estos datos con los tuyos)
const SUPABASE_URL = https://gvsdufimgilqislimsuj.supabase.co/rest/v1/;
const SUPABASE_KEY = sb_publishable_RaOIql7imrr4rsUa0LmMaQ_IYvKHs_y;

// Inicializamos el cliente de Supabase de forma global
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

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
    const telefono = document.getElementById('telefono').value;
    const zona = document.getElementById('zona').value;
    const fecha = document.getElementById('fecha').value;

    try {
        // Insertamos los datos en la tabla llamada 'citas' en Supabase
        const { data, error } = await supabase
            .from('citas')
            .insert([
                { 
                    nombre: nombre, 
                    telefono: telefono, 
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