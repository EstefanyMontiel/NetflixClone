/**
 * BASE DE DATOS DE ACONTECIMIENTOS
 * Aquí defines todos tus momentos importantes
 * 
 * Estructura de cada acontecimiento:
 * - id: número único
 * - titulo: nombre del acontecimiento
 * - fecha: cuándo sucedió
 * - categoria: tipo (familia, viajes, logros, hobbies)
 * - imagen: URL de la miniatura
 * - video: ruta del video
 * - descripcion: texto completo
 * - tags: palabras clave opcionales
 */

const acontecimientos = [
    {
        id: 1,
        titulo: "Carlos Kasuga",
        fecha: "26 de octubre de 1937",
        categoria: "Biografia",
        imagen: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
        video: "assets/videos/graduacion.mp4",
        descripcion:
        "Invertir tu tiempo.",
        resumen: "Invertir tu tiempo ", 
        puntos: ["Honestidad como base del exito", "", ],
        tags: ["Invertir", "Calidad", "Éxito", "Responsabilidad"]
    },
    {
        id: 2,
        titulo: "Carlos Kasuga ",
        fecha: "Agosto 2023",
        categoria: "Decalogos",
        imagen: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
        video: "assets/videos/paris.mp4",
        descripcion: "Duseo del Louvre y me encontré cara a cara con la Mona Lisa. Cada rincón de la ciudad respiraba arte e historia. Los croissants en el desayuno, el café en las terrazas, las calles adoquinadas... París superó todas mis expectativas y se convirtió en mi lugar favorito del mundo.",
        tags: ["viaje", "Europa", "cultura", "aventura"]
    },
    {
        id: 3,
        titulo: "Yokoi Kenji ",
        fecha: "Marzo 2024",
        categoria: "Biografia",
        imagen: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800",
        video: "assets/videos/cumple-abuela.mp4",
        descripcion: "Organizar la fiesta sorpresa de 80 años de mi abuela fue todo un reto, pero valió totalmente la pena. Reunimos a toda la familia, algunos que no veíamos desde hace años. La expresión de sorpresa y felicidad en su rostro cuando entró al salón es una imagen que guardaré por siempre. Escuchar sus historias, sus consejos llenos de sabiduría y ver cómo es el pilar de nuestra familia me hizo valorar aún más cada momento a su lado.",
        tags: ["familia", "celebración", "abuela", "amor"]
    },
    
    {
        id: 5,
        titulo: "Yokoi Kenji ",
        fecha: "En proceso - Inicio Enero 2024",
        categoria: "Decalogos",
        imagen: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800",
        video: "assets/videos/guitarra.mp4",
        descripcion: "Siempre admiré a quienes podían tocar instrumentos musicales. Este año decidí que era mi turno. Compré una guitarra acústica y comencé clases en línea. Al principio, mis dedos dolían y los acordes sonaban fatal, pero con práctica diaria he visto progreso. Ya puedo tocar algunas canciones sencillas y la satisfacción que siento es indescriptible. La música se ha convertido en mi forma de relajarme después de un día estresante.",
        tags: ["música", "aprendizaje", "guitarra", "pasión"]
    },
    {
        id: 6,
        titulo: "Autor",
        fecha: "En proceso - Inicio Enero 2024",
        categoria: "Autor",
        imagen: "assets/img/author.jpg",
        video: "assets/videos/guitarra.mp4",
        descripcion: "Siempre admiré a quienes podían tocar instrumentos musicales. Este año decidí que era mi turno. Compré una guitarra acústica y comencé clases en línea. Al principio, mis dedos dolían y los acordes sonaban fatal, pero con práctica diaria he visto progreso. Ya puedo tocar algunas canciones sencillas y la satisfacción que siento es indescriptible. La música se ha convertido en mi forma de relajarme después de un día estresante.",
        tags: ["música", "aprendizaje", "guitarra", "pasión"],
        galeria: [
            "assets/img/img1.jpg",
            "assets/img/img2.jpg",
            "assets/img/img3.jpeg",
            "assets/img/img4.jpeg",
            "assets/img/img5.jpeg",
            "assets/img/img6.jpeg",
            "assets/img/img7.jpeg",
            "assets/img/img8.jpeg",
            "assets/img/img9.jpeg", 
            "assets/img/img10.jpeg",
        ]
    }
];


/**
 * Función helper para obtener acontecimientos por categoría
 * @param {string} categoria - Nombre de la categoría
 * @returns {Array} Acontecimientos filtrados
 */
function getAcontecimientosByCategoria(categoria) {
    if (categoria === 'todos') {
        return acontecimientos;
    }
    return acontecimientos.filter(evento => evento.categoria === categoria);
}

/**
 * Función helper para obtener un acontecimiento por ID
 * @param {number} id - ID del acontecimiento
 * @returns {Object|null} Acontecimiento encontrado o null
 */
function getAcontecimientoById(id) {
    return acontecimientos.find(evento => evento.id === id) || null;
}