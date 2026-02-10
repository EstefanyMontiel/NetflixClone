/**
 * UI.JS - MANIPULACIÓN DEL DOM
 * Todas las funciones relacionadas con la interfaz de usuario
 */

// ========================================
// VARIABLES GLOBALES DEL DOM
// ========================================

const DOM = {
    // Header
    header: null,
    navLinks: null,
    searchInput: null,
    
    // Contenido
    contentContainer: null,
    noResults: null,
    
    // Modal
    modal: null,
    modalVideo: null,
    modalTitle: null,
    modalDate: null,
    modalCategory: null,
    modalDescription: null,
    modalTags: null,
    
    // Inicializar referencias al DOM
    init() {
        this.header = document.getElementById('header');
        this.navLinks = document.querySelectorAll('.nav__link');
        this.searchInput = document.getElementById('searchInput');
        this.contentContainer = document.getElementById('contentContainer');
        this.noResults = document.getElementById('noResults');
        this.modal = document.getElementById('modal');
        this.modalVideo = document.getElementById('modalVideo');
        this.modalTitle = document.getElementById('modalTitle');
        this.modalDate = document.getElementById('modalDate');
        this.modalCategory = document.getElementById('modalCategory');
        this.modalDescription = document.getElementById('modalDescription');
        this.modalTags = document.getElementById('modalTags');
    }
};

// ========================================
// RENDERIZADO DE CONTENIDO
// ========================================

/**
 * Renderiza todos los acontecimientos organizados por categoría
 * @param {Array} eventos - Array de acontecimientos a renderizar
 */
function renderContent(eventos = acontecimientos) {
    // Limpiar contenedor
    DOM.contentContainer.innerHTML = '';
    
    // Si no hay eventos, mostrar mensaje
    if (eventos.length === 0) {
        showNoResults(true);
        return;
    }
    
    showNoResults(false);
    
    // Agrupar eventos por categoría
    const eventosPorCategoria = agruparPorCategoria(eventos);
    
    // Renderizar cada categoría
    Object.keys(eventosPorCategoria).forEach(categoria => {
        if (eventosPorCategoria[categoria].length > 0) {
            const section = crearSeccionCategoria(categoria, eventosPorCategoria[categoria]);
            DOM.contentContainer.appendChild(section);
        }
    });
}

/**
 * Agrupa acontecimientos por categoría
 * @param {Array} eventos - Array de acontecimientos
 * @returns {Object} Objeto con eventos agrupados
 */
function agruparPorCategoria(eventos) {
    const grupos = {
        Biografia: [],
        Decalogos: [],
        Autor: [],
    };
    
    eventos.forEach(evento => {
        if (grupos[evento.categoria]) {
            grupos[evento.categoria].push(evento);
        }
    });
    
    return grupos;
}

/**
 * Crea una sección HTML para una categoría
 * @param {string} categoria - Nombre de la categoría
 * @param {Array} eventos - Eventos de esa categoría
 * @returns {HTMLElement} Elemento section
 */
function crearSeccionCategoria(categoria, eventos) {
    const section = document.createElement('section');
    section.className = 'content-section';
    section.setAttribute('data-category', categoria);
    
    // Título de la sección
    const titulo = document.createElement('h2');
    titulo.className = 'content-section__title';
    titulo.textContent = APP_CONFIG.categories[categoria] || categoria;
    
    // Grid de cards
    const grid = document.createElement('div');
    grid.className = 'content-section__grid';
    
    // Crear cards para cada evento
    eventos.forEach(evento => {
        const card = crearEventCard(evento);
        grid.appendChild(card);
    });
    
    section.appendChild(titulo);
    section.appendChild(grid);
    
    return section;
}
/**
 * Crea una tarjeta HTML para un acontecimiento
 */
function crearCard(evento) {
    const card = document.createElement('article');
    card.className = 'movie-card';
    card.setAttribute('data-id', evento.id);
    
    // SI ES CATEGORÍA AUTOR, RENDERIZAR GALERÍA ESPECIAL
    if (evento.categoria === 'Autor' && evento.galeria) {
        return crearAuthorGallery(evento);
    }

    card.innerHTML = `
        <div class="movie-card__image">
            <img src="${evento.imagen}" alt="${evento.titulo}" loading="lazy">
            <div class="movie-card__overlay">
                <button class="movie-card__play" onclick="openModal(${evento.id})">
                    ▶ Reproducir
                </button>
                <button class="movie-card__expand" onclick="toggleCardExpand(${evento.id})">
                    ⓘ Más info
                </button>
            </div>
        </div>
        <div class="movie-card__info">
            <h3 class="movie-card__title">${evento.titulo}</h3>
            <p class="movie-card__date">${evento.fecha}</p>
            <p class="movie-card__short-desc">${evento.descripcion}</p>
            
            <!-- CONTENIDO EXPANDIBLE -->
            <div class="movie-card__expanded">
                <div class="movie-card__summary">
                    <h4>📖 Resumen</h4>
                    <p>${evento.resumen || evento.descripcion}</p>
                </div>
                
                ${evento.puntosImportantes ? `
                <div class="movie-card__points">
                    <h4>⭐ Puntos Importantes</h4>
                    <ol>
                        ${evento.puntosImportantes.map(punto => `<li>${punto}</li>`).join('')}
                    </ol>
                </div>
                ` : ''}
            </div>
        </div>
    `;
    
    return card;
}

/**
 * NUEVA FUNCIÓN: Crear galería especial para Autor
 */
function crearAuthorGallery(evento) {
    const section = document.createElement('section');
    section.className = 'author-section-full';
    
    section.innerHTML = `
        <div class="author-header">
            <h2 class="author-section__title">Estefany Montiel</h2>
            <p class="author-section__intro">${evento.descripcion}</p>
        </div>
        
        <div class="author-gallery">
            ${evento.galeria.map((img, index) => `
                <div class="author-photo" onclick="openImageModal('${img}', ${index})">
                    <img src="${img}" alt="Momento ${index + 1}" loading="lazy">
                    <div class="author-photo__caption">
                        <span>Foto ${index + 1}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    return section;
}


/**
 * NUEVA FUNCIÓN: Abrir imagen en modal
 */
function openImageModal(imageSrc, index) {
    const modal = document.getElementById('modal');
    const modalContent = modal.querySelector('.modal__container');
    
    modalContent.innerHTML = `
        <button class="modal__close" onclick="closeModal()">✕</button>
        <div class="modal__image-view">
            <img src="${imageSrc}" alt="Foto ${index + 1}">
            <p class="modal__image-caption">Foto ${index + 1}</p>
        </div>
    `;
    
    modal.classList.add('modal--active');
    document.body.style.overflow = 'hidden';
}


/**
 * Expande/Contrae una tarjeta
 */
function toggleCardExpand(eventoId) {
    const card = document.querySelector(`.movie-card[data-id="${eventoId}"]`);
    if (!card) return;
    
    card.classList.toggle('movie-card--expanded');
    
    // Cerrar otras tarjetas abiertas (opcional)
    document.querySelectorAll('.movie-card--expanded').forEach(otherCard => {
        if (otherCard !== card) {
            otherCard.classList.remove('movie-card--expanded');
        }
    });
}


// ========================================
// MODAL - VENTANA DE DETALLES
// ========================================
// ... (mantén todo el código anterior)

/**
 * Abre el modal con los detalles de un acontecimiento
 * @param {number} id - ID del acontecimiento
 */
function openModal(id) {
    const evento = getAcontecimientoById(id);
    
    if (!evento) {
        console.error(`Acontecimiento con ID ${id} no encontrado`);
        return;
    }
    
    // Llenar información del modal
    DOM.modalTitle.textContent = evento.titulo;
    DOM.modalDate.textContent = evento.fecha;
    DOM.modalCategory.textContent = APP_CONFIG.categories[evento.categoria];
    DOM.modalDescription.textContent = evento.descripcion;
    
    // Configurar video
    if (evento.video) {
        DOM.modalVideo.src = evento.video;
        DOM.modalVideo.style.display = 'block';
    } else {
        DOM.modalVideo.src = '';
        DOM.modalVideo.style.display = 'none';
    }
    
    // Renderizar tags
    if (evento.tags && evento.tags.length > 0) {
        DOM.modalTags.innerHTML = evento.tags
            .map(tag => `<span class="modal__tag">#${tag}</span>`)
            .join('');
    } else {
        DOM.modalTags.innerHTML = '';
    }
    
    // Mostrar modal
    DOM.modal.classList.add('modal--open');
    document.body.classList.add('modal-open');
    
    // Focus en botón de cerrar para accesibilidad
    document.querySelector('.modal__close').focus();
}

/**
 * Cierra el modal
 */
function closeModal() {
    DOM.modal.classList.remove('modal--open');
    document.body.classList.remove('modal-open');
    
    // Pausar video si está reproduciéndose
    if (DOM.modalVideo && !DOM.modalVideo.paused) {
        DOM.modalVideo.pause();
    }
}

/**
 * Cerrar modal al presionar ESC
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && DOM.modal.classList.contains('modal--open')) {
        closeModal();
    }
});

// ========================================
// NAVEGACIÓN Y FILTROS
// ========================================

/**
 * Filtra acontecimientos por categoría
 * @param {string} categoria - Categoría a filtrar
 */
function filterCategory(categoria) {
    // Actualizar estado activo en navegación
    DOM.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-category') === categoria) {
            link.classList.add('active');
        }
    });
    
    // Limpiar búsqueda
    DOM.searchInput.value = '';
    
    // Renderizar contenido filtrado
    const eventosFiltrados = getAcontecimientosByCategoria(categoria);
    renderContent(eventosFiltrados);
}

/**
 * Muestra u oculta el mensaje de "sin resultados"
 * @param {boolean} show - true para mostrar, false para ocultar
 */
function showNoResults(show) {
    DOM.noResults.style.display = show ? 'block' : 'none';
}

// ========================================
// EFECTOS DE SCROLL
// ========================================

/**
 * Añade clase al header cuando se hace scroll
 */
function handleScroll() {
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > APP_CONFIG.animations.scrollThreshold) {
        DOM.header.classList.add('header--scrolled');
    } else {
        DOM.header.classList.remove('header--scrolled');
    }
}

/**
 * Scroll suave hacia el contenido principal
 */
function scrollToContent() {
    const mainContent = document.getElementById('mainContent');
    mainContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Event listener para scroll
window.addEventListener('scroll', handleScroll);

// ========================================
// EVENTOS DE NAVEGACIÓN
// ========================================

/**
 * Configura los eventos de la navegación
 */
function setupNavigation() {
    DOM.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const categoria = link.getAttribute('data-category');
            filterCategory(categoria);
        });
    });
}

function crearEventCard(evento) {
    return crearCard(evento);
}