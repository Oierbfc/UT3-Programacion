const form = document.querySelector('#formulario');
const mensaje = document.querySelector('#mensaje');
async function cargar() {
  const estado = document.querySelector('#estado');
  try {
    const respuesta = await fetch('/api/pacientes');
    if (!respuesta.ok) throw new Error('No se pudieron cargar los pacientes. Comprueba la conexión con MySQL.');
    const pacientes = await respuesta.json();
    const lista = document.querySelector('#pacientes'); lista.replaceChildren();
    for (const paciente of pacientes) { const item = document.createElement('li'); const nombre = document.createElement('strong'); nombre.textContent = paciente.nombre; const telefono = document.createElement('span'); telefono.textContent = paciente.telefono; item.append(nombre, telefono); lista.append(item); }
    estado.textContent = pacientes.length ? `${pacientes.length} paciente(s)` : 'Todavía no hay pacientes registrados.';
  } catch (error) { estado.textContent = error.message; }
}
form.addEventListener('submit', async (event) => {
  event.preventDefault(); mensaje.textContent = 'Guardando…';
  try { const respuesta = await fetch('/api/pacientes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre: document.querySelector('#nombre').value, telefono: document.querySelector('#telefono').value }) }); const datos = await respuesta.json(); if (!respuesta.ok) throw new Error(datos.error); form.reset(); mensaje.textContent = 'Paciente registrado.'; await cargar(); } catch (error) { mensaje.textContent = error.message || 'No se pudo conectar con el servidor.'; }
});
cargar();
