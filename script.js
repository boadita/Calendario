let mesActual = new Date().getMonth();
let anioActual = new Date().getFullYear();
let eventos = [];

// ====== LocalStorage ======
function guardarEventos() {
  localStorage.setItem('eventos', JSON.stringify(eventos));
}

function cargarEventos() {
  const data = localStorage.getItem('eventos');
  if (data) {
    eventos = JSON.parse(data);
  }
}

// ====== Navegación ======
document.getElementById('anterior').addEventListener('click', () => {
  mesActual--;
  if (mesActual < 0) {
    mesActual = 11;
    anioActual--;
  }
  actualizarCalendario();
});

document.getElementById('siguiente').addEventListener('click', () => {
  mesActual++;
  if (mesActual > 11) {
    mesActual = 0;
    anioActual++;
  }
  actualizarCalendario();
});

// ====== Agregar evento ======
document.getElementById('formEvento').addEventListener('submit', (e) => {
  e.preventDefault();

  const titulo = document.getElementById('tituloEvento').value.trim();
  const fecha = document.getElementById('fechaEvento').value;
  const descripcion = document.getElementById('descripcionEvento').value.trim();

  if (!titulo || !fecha) {
    alert('Por favor completa título y fecha');
    return;
  }

  eventos.push({ titulo, fecha, descripcion });
  guardarEventos();
  actualizarCalendario();
  e.target.reset();
});

// ====== Calendario ======
function actualizarCalendario() {
  const calendario = document.getElementById('diasCalendario');
  calendario.innerHTML = '';

  let primerDia = new Date(anioActual, mesActual, 1).getDay();
  primerDia = primerDia === 0 ? 6 : primerDia - 1;

  const ultimoDia = new Date(anioActual, mesActual + 1, 0).getDate();
  let dia = 1;

  const hoy = new Date();

  for (let i = 0; i < 6; i++) {
    const fila = document.createElement('tr');

    for (let j = 0; j < 7; j++) {
      const celda = document.createElement('td');

      if (i === 0 && j < primerDia) {
        celda.textContent = '';
      } else if (dia <= ultimoDia) {

        celda.textContent = dia;

        const mes = String(mesActual + 1).padStart(2, '0');
        const diaStr = String(dia).padStart(2, '0');
        const fechaCompleta = `${anioActual}-${mes}-${diaStr}`;

        // Resaltar hoy
        if (
          dia === hoy.getDate() &&
          mesActual === hoy.getMonth() &&
          anioActual === hoy.getFullYear()
        ) {
          celda.classList.add('hoy');
        }

        // Marcar días con evento
        if (eventos.some(e => e.fecha === fechaCompleta)) {
          celda.classList.add('con-evento');
        }

        // Click para seleccionar fecha
        celda.addEventListener('click', () => {
          document.getElementById('fechaEvento').value = fechaCompleta;
        });

        dia++;
      }

      fila.appendChild(celda);
    }

    calendario.appendChild(fila);
  }

  document.getElementById('mesActual').textContent =
    new Date(anioActual, mesActual).toLocaleString('es-ES', { month: 'long', year: 'numeric' });

  actualizarEventos();
}

// ====== Eventos del mes ======
function actualizarEventos() {
  const lista = document.getElementById('listaEventos');
  lista.innerHTML = '';

  const eventosMes = eventos.filter(e => {
    const f = new Date(e.fecha);
    return f.getMonth() === mesActual && f.getFullYear() === anioActual;
  });

  if (eventosMes.length === 0) {
    lista.innerHTML = '<p>No hay eventos este mes</p>';
    return;
  }

  eventosMes.forEach(evento => {
    const div = document.createElement('div');
    div.className = 'evento';
    div.innerHTML = `
      <h4>${evento.titulo}</h4>
      <small>${evento.fecha}</small>
      <p>${evento.descripcion || ''}</p>
    `;
    lista.appendChild(div);
  });
}

// ====== Init ======
cargarEventos();
actualizarCalendario();
