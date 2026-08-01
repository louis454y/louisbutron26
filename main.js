// --- CONFIGURACIÓN BÁSICA ---
let scene, camera, renderer;
let composer; // Para el efecto de brillo (Bloom)
let particles; // Nuestro sistema de partículas 3D
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

init();
animate();

function init() {
    // 1. Escena y Cámara
    scene = new THREE.Scene();
    // Fondo negro (niebla oscura para profundidad)
    scene.fog = new THREE.FogExp2(0x000000, 0.0015);

    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 3000);
    camera.position.z = 1000;

   // 2. Renderer
    renderer = new THREE.WebGLRenderer({
        canvas: document.querySelector('#webgl-canvas'),
        antialias: true,
        alpha: true // Fondo transparente para ver el canvas sobre el body negro
    });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0); // Fondo totalmente transparente
// --- POST-PROCESADO (BRILLO / BLOOM) ---
    const renderScene = new THREE.RenderPass(scene, camera);

    const bloomPass = new THREE.UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        1.5,  // Intensidad del brillo
        0.4,  // Radio
        0.85  // Umbral
    );

    // CAMBIO CLAVE: Añadimos { clearAlpha: 0 } para que el composer respete la transparencia
    composer = new THREE.EffectComposer(renderer, { clearAlpha: 0 });
    composer.addPass(renderScene);
    composer.addPass(bloomPass);

    // --- CREACIÓN DE PARTÍCULAS GEOMÉTRICAS (El Entorno 3D) ---
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const colors = []; // Para dar color a las partículas

    // Colores estilo Afrobeat Legend (Neón Cian y Ámbar)
    const colorCian = new THREE.Color(0x00fff9);
    const colorAmbar = new THREE.Color(0xffb700);

    // Generamos miles de puntos aleatorios
    for (let i = 0; i < 5000; i++) {
        const x = THREE.Math.randFloatSpread(3000);
        const y = THREE.Math.randFloatSpread(3000);
        const z = THREE.Math.randFloatSpread(2000);
        vertices.push(x, y, z);

        // Asignamos color aleatorio entre cian y ámbar a cada punto
        const chosenColor = Math.random() > 0.5 ? colorCian : colorAmbar;
        colors.push(chosenColor.r, chosenColor.g, chosenColor.b);
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    // Material de los puntos (usamos PointMaterial para que sean esferas)
    const material = new THREE.PointsMaterial({
        size: 4,
        vertexColors: true, // Usamos los colores definidos arriba
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        blending: THREE.AdditiveBlending // Importante para el efecto de luz al superponerse
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // --- INTERACCIÓN ---
    document.addEventListener('mousemove', onDocumentMouseMove, false);
    window.addEventListener('resize', onWindowResize, false);
}

// --- FUNCIONES DE EVENTO ---

function onDocumentMouseMove(event) {
    // Calculamos la posición del mouse normalizada al centro
    mouseX = (event.clientX - windowHalfX) * 0.5;
    mouseY = (event.clientY - windowHalfY) * 0.5;
}

function onWindowResize() {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
}

// --- BUCLE DE ANIMACIÓN ---

function animate() {
    requestAnimationFrame(animate);
    render();
}

function render() {
    const time = Date.now() * 0.00005;

    // Giramos el sistema de partículas lentamente
    particles.rotation.y += 0.0005;
    particles.rotation.x = time * 0.5;

    // Las partículas reaccionan suavemente al mouse
    particles.rotation.x += (mouseY * 0.000005);
    particles.rotation.y += (mouseX * 0.000005);

    // IMPORTANTE: Renderizamos usando el composer para el efecto Bloom
    composer.render();
}



// Control de Secciones unificado
        function showSection(sectionName) {
            const heroEpic = document.querySelector('.hero-epic');
            const gallerySec = document.querySelector('#seccion-galeria');
            const musicSec = document.querySelector('#seccion-musica');
            const tourSec = document.querySelector('#seccion-tour'); // <-- Sección de Tour añadida
            const menuItems = document.querySelectorAll('.side-nav .menu-item');

            menuItems.forEach(item => item.classList.remove('active'));
            
            // Ocultamos todas las secciones principales por defecto
            if(heroEpic) heroEpic.style.display = 'none';
            if(gallerySec) gallerySec.style.display = 'none';
            if(musicSec) musicSec.style.display = 'none';
            if(tourSec) tourSec.style.display = 'none'; // <-- Ocultar tour

            // Mostramos la sección correspondiente según el clic
            if (sectionName === 'inicio') {
                if(heroEpic) heroEpic.style.display = 'flex';
            } else if (sectionName === 'galeria') {
                if(gallerySec) gallerySec.style.display = 'flex';
            } else if (sectionName === 'musica') {
                if(musicSec) musicSec.style.display = 'flex';
            } else if (sectionName === 'tour') {
                if(tourSec) tourSec.style.display = 'flex'; // <-- Activar tour
            }

            // Activa visualmente el botón presionado de forma segura
            if(event && event.target) {
                event.target.classList.add('active');
            }
        }


        
        
        document.getElementById('btn-comenzar').addEventListener('click', () => {
    const audio = document.getElementById('background-audio');
    const loaderElem = document.getElementById('epic-loader');
    const mainContent = document.getElementById('main-content');

    // Reproducir la música tras la interacción del usuario
    audio.play().catch(error => {
        console.log("Error al reproducir audio: ", error);
    });

    // Transición cinematográfica de salida del preloader
    loaderElem.style.opacity = '0';
    loaderElem.style.transform = 'scale(1.05)';
    loaderElem.style.pointerEvents = 'none';
    
    setTimeout(() => {
        loaderElem.style.display = 'none';
    }, 800);

    // Revelar contenido principal
    mainContent.style.opacity = '1';
});

// Pausar y reanudar la música al cambiar de pestaña
document.addEventListener('visibilitychange', () => {
    const audio = document.getElementById('background-audio');
    if (document.hidden) {
        audio.pause();
    } else {
        // Solo reanuda si el usuario ya había pasado la pantalla de carga
        const loaderElem = document.getElementById('epic-loader');
        if (loaderElem.style.display === 'none') {
            audio.play().catch(e => console.log(e));
        }
    }
});



