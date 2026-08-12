console.info("Estoy conectao")

document
    .getElementById("click")
    .addEventListener("click", () =>  console.log("ay me hiciste click"))

    // Configuracion
const username = 'azquiely';
const apiUrl = `https://api.github.com/users/${username}`;
const reposUrl = `https://api.github.com/users/${username}/repos`;

// Elementos del DOM
const avatar = document.getElementById('avatar');
const nombreUsuario = document.getElementById('nombre-usuario');
const bio = document.getElementById('bio');
const reposSpan = document.getElementById('repos');
const seguidoresSpan = document.getElementById('seguidores');
const siguiendoSpan = document.getElementById('siguiendo');
const btnGitHub = document.getElementById('btn-github');
const listaProyectos = document.getElementById('lista-proyectos');
const yearSpan = document.getElementById('year');

// Cargar datos del perfil
async function cargarPerfil() {
  try {
    const respuesta = await fetch(apiUrl);
    if (!respuesta.ok) throw new Error('Error al obtener perfil');
    const data = await respuesta.json();

    avatar.src = data.avatar_url || '';
    avatar.alt = `Avatar de ${data.login}`;
    nombreUsuario.textContent = data.login || 'azquiely';
    bio.textContent = data.bio || 'Desarrollador web apasionado por la tecnologia.';
    reposSpan.textContent = data.public_repos || 0;
    seguidoresSpan.textContent = data.followers || 0;
    siguiendoSpan.textContent = data.following || 0;
    btnGitHub.href = data.html_url || '#';
  } catch (error) {
    console.error('Error al cargar perfil:', error);
    bio.textContent = 'No se pudo cargar la informacion del perfil.';
  }
}

// Cargar proyectos (repositorios)
async function cargarProyectos() {
  try {
    const respuesta = await fetch(reposUrl);
    if (!respuesta.ok) throw new Error('Error al obtener repositorios');
    const repos = await respuesta.json();

    if (repos.length === 0) {
      listaProyectos.innerHTML = `
        <p class="cargando">Aun no hay proyectos publicos.</p>
      `;
      return;
    }

    // Mostrar solo los 6 mas recientes (por fecha de creacion)
    const reposOrdenados = repos
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 6);

    let html = '';
    reposOrdenados.forEach((repo) => {
      const fecha = new Date(repo.created_at).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
      html += `
        <div class="tarjeta-proyecto">
          <h3><a href="${repo.html_url}" target="_blank" style="color:#58a6ff; text-decoration:none;">${repo.name}</a></h3>
          <p>${repo.description || 'Sin descripcion'}</p>
          <span class="fecha">Creado el ${fecha}</span>
        </div>
      `;
    });
    listaProyectos.innerHTML = html;
  } catch (error) {
    console.error('Error al cargar proyectos:', error);
    listaProyectos.innerHTML = `
      <p class="cargando">No se pudieron cargar los proyectos.</p>
    `;
  }
}

// Actualizar año en footer
function actualizarYear() {
  const year = new Date().getFullYear();
  yearSpan.textContent = year;
}

// Inicializar
function init() {
  actualizarYear();
  cargarPerfil();
  cargarProyectos();
}

init();