// Sistema de gestión de citas avanzado
class SistemaCitas {
    constructor() {
        this.citas = JSON.parse(localStorage.getItem('citasBeautyVibes')) || [];
        this.servicios = [
            { id: 1, nombre: 'Maquillaje', duracion: 60, precio: 50 },
            { id: 2, nombre: 'Skincare', duracion: 90, precio: 80 },
            { id: 3, nombre: 'Peinados', duracion: 45, precio: 35 }
        ];
    }

    generarId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    agendarCita(datos) {
        const cita = {
            id: this.generarId(),
            ...datos,
            fechaCreacion: new Date().toISOString(),
            estado: 'pendiente'
        };
        
        this.citas.push(cita);
        localStorage.setItem('citasBeautyVibes', JSON.stringify(this.citas));
        return cita;
    }

    obtenerCitas() {
        return this.citas;
    }
}

const sistemaCitas = new SistemaCitas();

// Función de saludo mejorada con sistema de citas
function saludo() {
    mostrarModalCita();
}

function mostrarModalCita() {
    const modal = document.createElement('div');
    modal.className = 'modal-cita';
    modal.innerHTML = `
        <div class="modal-contenido">
            <div class="modal-header">
                <h3>🌟 Agendar Cita - Beauty Vibes</h3>
                <button class="cerrar-modal" onclick="cerrarModal()">&times;</button>
            </div>
            <div class="modal-body">
                <form id="form-cita">
                    <div class="form-group">
                        <label for="nombre-cliente">Nombre completo:</label>
                        <input type="text" id="nombre-cliente" required placeholder="Tu nombre">
                    </div>
                    <div class="form-group">
                        <label for="telefono">Teléfono:</label>
                        <input type="tel" id="telefono" required placeholder="809-XXX-XXXX">
                    </div>
                    <div class="form-group">
                        <label for="email">Email:</label>
                        <input type="email" id="email" required placeholder="correo@ejemplo.com">
                    </div>
                    <div class="form-group">
                        <label for="servicio">Servicio deseado:</label>
                        <select id="servicio" required>
                            <option value="">Selecciona un servicio</option>
                            <option value="maquillaje">Maquillaje - $50 (60 min)</option>
                            <option value="skincare">Skincare - $80 (90 min)</option>
                            <option value="peinados">Peinados - $35 (45 min)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="fecha">Fecha:</label>
                        <input type="date" id="fecha" required>
                    </div>
                    <div class="form-group">
                        <label for="hora">Hora:</label>
                        <select id="hora" required>
                            <option value="">Selecciona una hora</option>
                            <option value="09:00">9:00 AM</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="11:00">11:00 AM</option>
                            <option value="12:00">12:00 PM</option>
                            <option value="14:00">2:00 PM</option>
                            <option value="15:00">3:00 PM</option>
                            <option value="16:00">4:00 PM</option>
                            <option value="17:00">5:00 PM</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="notas">Notas adicionales:</label>
                        <textarea id="notas" placeholder="Algún detalle especial para tu cita..."></textarea>
                    </div>
                    <div class="resumen-cita" id="resumen-cita" style="display: none;">
                        <h4>Resumen de tu cita:</h4>
                        <div id="detalles-resumen"></div>
                    </div>
                    <button type="submit" class="btn-confirmar">Confirmar Cita</button>
                </form>
            </div>
        </div>
    `;
    
    // Estilos mejorados para el modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease-out;
    `;
    
    document.body.appendChild(modal);
    
    // Configurar fecha mínima (hoy)
    const fechaInput = document.getElementById('fecha');
    const hoy = new Date().toISOString().split('T')[0];
    fechaInput.min = hoy;
    
    // Event listeners
    document.getElementById('form-cita').addEventListener('submit', procesarCita);
    document.getElementById('servicio').addEventListener('change', actualizarResumen);
    document.getElementById('fecha').addEventListener('change', actualizarResumen);
    document.getElementById('hora').addEventListener('change', actualizarResumen);
    
    // Cerrar al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            cerrarModal();
        }
    });
}

function actualizarResumen() {
    const servicio = document.getElementById('servicio').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const resumen = document.getElementById('resumen-cita');
    const detalles = document.getElementById('detalles-resumen');
    
    if (servicio && fecha && hora) {
        const servicioText = document.querySelector(`#servicio option[value="${servicio}"]`).textContent;
        const fechaFormateada = new Date(fecha).toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        detalles.innerHTML = `
            <p><strong>Servicio:</strong> ${servicioText}</p>
            <p><strong>Fecha:</strong> ${fechaFormateada}</p>
            <p><strong>Hora:</strong> ${hora}</p>
        `;
        resumen.style.display = 'block';
    } else {
        resumen.style.display = 'none';
    }
}

function procesarCita(e) {
    e.preventDefault();
    
    const datosCita = {
        nombre: document.getElementById('nombre-cliente').value,
        telefono: document.getElementById('telefono').value,
        email: document.getElementById('email').value,
        servicio: document.getElementById('servicio').value,
        fecha: document.getElementById('fecha').value,
        hora: document.getElementById('hora').value,
        notas: document.getElementById('notas').value
    };
    
    // Validar teléfono
    if (!validarTelefono(datosCita.telefono)) {
        mostrarAlerta('Por favor ingresa un número de teléfono válido', 'error');
        return;
    }
    
    // Agendar cita
    const cita = sistemaCitas.agendarCita(datosCita);
    
    // Mostrar confirmación
    cerrarModal();
    mostrarConfirmacionCita(cita);
    
    // Enviar email simulado
    setTimeout(() => {
        simularEmailConfirmacion(cita);
    }, 1000);
}

function validarTelefono(telefono) {
    const regex = /^[0-9]{3}-?[0-9]{3}-?[0-9]{4}$/;
    return regex.test(telefono.replace(/[^0-9]/g, ''));
}

function mostrarConfirmacionCita(cita) {
    const confirmacion = document.createElement('div');
    confirmacion.className = 'confirmacion-cita';
    confirmacion.innerHTML = `
        <div class="confirmacion-contenido">
            <div class="icono-exito">✨</div>
            <h3>¡Cita Agendada con Éxito!</h3>
            <p>Tu cita ha sido confirmada. Te enviaremos un recordatorio.</p>
            <div class="detalles-confirmacion">
                <p><strong>Código de cita:</strong> ${cita.id.substring(0, 8).toUpperCase()}</p>
                <p><strong>Fecha:</strong> ${new Date(cita.fecha).toLocaleDateString('es-ES')}</p>
                <p><strong>Hora:</strong> ${cita.hora}</p>
            </div>
            <button onclick="cerrarConfirmacion()">Entendido</button>
        </div>
    `;
    
    confirmacion.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        z-index: 3500;
        padding: 2.5rem;
        max-width: 450px;
        text-align: center;
        animation: bounceIn 0.5s ease-out;
    `;
    
    document.body.appendChild(confirmacion);
}

function simularEmailConfirmacion(cita) {
    // Simulación de envío de email
    console.log('📧 Email enviado a:', cita.email);
    console.log('Asunto: Confirmación de cita - Beauty Vibes');
    console.log('Código de cita:', cita.id.substring(0, 8).toUpperCase());
}

function cerrarModal() {
    const modal = document.querySelector('.modal-cita');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => modal.remove(), 300);
    }
}

function cerrarConfirmacion() {
    const confirmacion = document.querySelector('.confirmacion-cita');
    if (confirmacion) {
        confirmacion.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => confirmacion.remove(), 300);
    }
}

// Sistema de animaciones avanzadas
class Animador {
    constructor() {
        this.elementosAnimados = new Set();
    }

    animarElemento(elemento, animacion, duracion = 1000) {
        if (this.elementosAnimados.has(elemento)) return;
        
        elemento.style.animation = `${animacion} ${duracion}ms ease-out`;
        this.elementosAnimados.add(elemento);
        
        setTimeout(() => {
            this.elementosAnimados.delete(elemento);
        }, duracion);
    }

    animarNumeros(elemento, objetivo, duracion = 2000) {
        const inicio = 0;
        const incremento = objetivo / (duracion / 16);
        let actual = inicio;
        
        const actualizar = () => {
            actual += incremento;
            if (actual < objetivo) {
                elemento.textContent = Math.floor(actual);
                requestAnimationFrame(actualizar);
            } else {
                elemento.textContent = objetivo;
            }
        };
        
        actualizar();
    }

    crearParticulas(contenedor, cantidad = 20) {
        for (let i = 0; i < cantidad; i++) {
            const particula = document.createElement('div');
            particula.className = 'particula';
            particula.style.cssText = `
                position: absolute;
                width: ${Math.random() * 8 + 4}px;
                height: ${Math.random() * 8 + 4}px;
                background: linear-gradient(45deg, #d2b48c, #8b7355);
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: flotar ${Math.random() * 3 + 2}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
                opacity: 0.6;
            `;
            contenedor.appendChild(particula);
        }
    }
}

const animador = new Animador();

// Sistema de notificaciones inteligente
class SistemaNotificaciones {
    constructor() {
        this.notificaciones = [];
        this.maxNotificaciones = 5;
    }

    mostrar(titulo, mensaje, tipo = 'info', duracion = 5000) {
        const notificacion = document.createElement('div');
        notificacion.className = `notificacion notificacion-${tipo}`;
        
        const iconos = {
            exito: '✅',
            error: '❌',
            info: 'ℹ️',
            advertencia: '⚠️'
        };
        
        notificacion.innerHTML = `
            <div class="notificacion-icono">${iconos[tipo]}</div>
            <div class="notificacion-contenido">
                <h4>${titulo}</h4>
                <p>${mensaje}</p>
            </div>
            <button class="notificacion-cerrar" onclick="this.parentElement.remove()">×</button>
        `;
        
        notificacion.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            padding: 1rem;
            max-width: 350px;
            z-index: 4000;
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            animation: slideInRight 0.3s ease-out;
            border-left: 4px solid ${this.getColorTipo(tipo)};
        `;
        
        document.body.appendChild(notificacion);
        this.notificaciones.push(notificacion);
        
        // Limitar número de notificaciones
        if (this.notificaciones.length > this.maxNotificaciones) {
            const vieja = this.notificaciones.shift();
            vieja.remove();
        }
        
        // Auto-eliminar
        setTimeout(() => {
            notificacion.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notificacion.remove(), 300);
            const index = this.notificaciones.indexOf(notificacion);
            if (index > -1) this.notificaciones.splice(index, 1);
        }, duracion);
    }
    
    getColorTipo(tipo) {
        const colores = {
            exito: '#00b894',
            error: '#ff6b6b',
            info: '#74b9ff',
            advertencia: '#fdcb6e'
        };
        return colores[tipo] || '#74b9ff';
    }
}

const sistemaNotificaciones = new SistemaNotificaciones();

// Sistema de análisis de interacción
class AnalisisInteraccion {
    constructor() {
        this.interacciones = {
            clicks: 0,
            scrollMax: 0,
            tiempoEnPagina: Date.now(),
            serviciosVistos: new Set(),
            formularioIniciado: false,
            citaIntentada: false
        };
        this.iniciarSeguimiento();
    }
    
    iniciarSeguimiento() {
        // Seguir clicks
        document.addEventListener('click', () => {
            this.interacciones.clicks++;
        });
        
        // Seguir scroll
        window.addEventListener('scroll', () => {
            const scrollActual = window.scrollY;
            this.interacciones.scrollMax = Math.max(this.interacciones.scrollMax, scrollActual);
        });
        
        // Seguir servicios vistos
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const servicio = entry.target.querySelector('h3')?.textContent;
                    if (servicio) {
                        this.interacciones.serviciosVistos.add(servicio);
                    }
                }
            });
        });
        
        document.querySelectorAll('.card').forEach(card => {
            observer.observe(card);
        });
        
        // Seguir formulario
        const formulario = document.querySelector('.contacto form');
        if (formulario) {
            formulario.addEventListener('input', () => {
                this.interacciones.formularioIniciado = true;
            });
        }
    }
    
    obtenerEstadisticas() {
        const tiempoTotal = Date.now() - this.interacciones.tiempoEnPagina;
        return {
            ...this.interacciones,
            tiempoTotal: Math.floor(tiempoTotal / 1000),
            serviciosVistos: Array.from(this.interacciones.serviciosVistos)
        };
    }
}

const analisis = new AnalisisInteraccion();

// Sistema de efectos visuales avanzados
class EfectosVisuales {
    constructor() {
        this.particulasActivas = [];
        this.cursorPersonalizado = false;
    }

    crearEfectoOnda(x, y, color = '#d2b48c') {
        const onda = document.createElement('div');
        onda.className = 'onda-efecto';
        onda.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: transparent;
            border: 2px solid ${color};
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 9999;
            animation: expandirOnda 0.6s ease-out forwards;
        `;
        
        document.body.appendChild(onda);
        setTimeout(() => onda.remove(), 600);
    }

    crearEfectoTexto(elemento, texto) {
        const textoAnimado = document.createElement('span');
        textoAnimado.textContent = texto;
        textoAnimado.style.cssText = `
            position: absolute;
            color: #d2b48c;
            font-weight: bold;
            font-size: 1.2rem;
            pointer-events: none;
            z-index: 9998;
            animation: flotarArriba 2s ease-out forwards;
        `;
        
        const rect = elemento.getBoundingClientRect();
        textoAnimado.style.left = `${rect.left + rect.width / 2}px`;
        textoAnimado.style.top = `${rect.top}px`;
        
        document.body.appendChild(textoAnimado);
        setTimeout(() => textoAnimado.remove(), 2000);
    }

    crearConfeti() {
        const colores = ['#d2b48c', '#8b7355', '#f4e0c8', '#ff6b6b', '#00b894'];
        
        for (let i = 0; i < 50; i++) {
            const confeti = document.createElement('div');
            confeti.className = 'confeti';
            confeti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colores[Math.floor(Math.random() * colores.length)]};
                left: ${Math.random() * 100}%;
                top: -20px;
                opacity: 0.8;
                z-index: 9997;
                animation: caerConfeti ${Math.random() * 3 + 2}s linear forwards;
                animation-delay: ${Math.random() * 2}s;
                transform: rotate(${Math.random() * 360}deg);
            `;
            
            document.body.appendChild(confeti);
            setTimeout(() => confeti.remove(), 5000);
        }
    }

    iniciarEfectoMaquinaEscribir(elemento, texto, velocidad = 50) {
        let indice = 0;
        elemento.textContent = '';
        
        const escribir = () => {
            if (indice < texto.length) {
                elemento.textContent += texto[indice];
                indice++;
                setTimeout(escribir, velocidad);
            }
        };
        
        escribir();
    }
}

const efectosVisuales = new EfectosVisuales();

// Sistema de gamificación
class SistemaGamificacion {
    constructor() {
        this.puntos = parseInt(localStorage.getItem('puntosBeautyVibes') || '0');
        this.logros = JSON.parse(localStorage.getItem('logrosBeautyVibes') || '[]');
        this.nivel = this.calcularNivel();
    }

    calcularNivel() {
        return Math.floor(this.puntos / 100) + 1;
    }

    agregarPuntos(cantidad) {
        this.puntos += cantidad;
        localStorage.setItem('puntosBeautyVibes', this.puntos.toString());
        this.verificarNivel();
        this.mostrarNotificacionPuntos(cantidad);
    }

    verificarNivel() {
        const nuevoNivel = this.calcularNivel();
        if (nuevoNivel > this.nivel) {
            this.nivel = nuevoNivel;
            this.mostrarNotificacionNivel();
        }
    }

    desbloquearLogro(logro) {
        if (!this.logros.includes(logro.id)) {
            this.logros.push(logro.id);
            localStorage.setItem('logrosBeautyVibes', JSON.stringify(this.logros));
            this.mostrarNotificacionLogro(logro);
            this.agregarPuntos(logro.puntos);
        }
    }

    mostrarNotificacionPuntos(cantidad) {
        sistemaNotificaciones.mostrar(
            '¡Puntos Ganados!',
            `Has ganado ${cantidad} puntos. Total: ${this.puntos}`,
            'exito',
            3000
        );
    }

    mostrarNotificacionNivel() {
        sistemaNotificaciones.mostrar(
            '¡Nuevo Nivel!',
            `¡Felicidades! Has alcanzado el nivel ${this.nivel}`,
            'exito',
            5000
        );
        efectosVisuales.crearConfeti();
    }

    mostrarNotificacionLogro(logro) {
        sistemaNotificaciones.mostrar(
            '¡Logro Desbloqueado!',
            `${logro.nombre}: ${logro.descripcion}`,
            'exito',
            5000
        );
    }
}

const gamificacion = new SistemaGamificacion();

// Función para cerrar la notificación
function cerrarNotificacion() {
    const notificacion = document.querySelector('.notificacion');
    const fondo = document.querySelector('.fondo-oscuro');
    
    if (notificacion) {
        notificacion.style.animation = 'fadeOutDown 0.3s ease-out';
        setTimeout(() => notificacion.remove(), 300);
    }
    
    if (fondo) {
        fondo.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => fondo.remove(), 300);
    }
}

// Inicialización de todos los sistemas
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar sistemas existentes
    inicializarSistemasBase();
    
    // Nuevas funcionalidades avanzadas
    inicializarEfectosClick();
    inicializarGamificacion();
    inicializarAnalisisAvanzado();
    inicializarAtajosTeclado();
    inicializarModoOscuro();
    inicializarPanelControl();
});

// Efectos de click mejorados
function inicializarEfectosClick() {
    document.addEventListener('click', function(e) {
        // Crear efecto de onda en cada click
        efectosVisuales.crearEfectoOnda(e.clientX, e.clientY);
        
        // Efectos especiales para elementos específicos
        if (e.target.classList.contains('btn-primario')) {
            efectosVisuales.crearEfectoTexto(e.target, '¡Vamos!');
            gamificacion.agregarPuntos(5);
        }
        
        if (e.target.classList.contains('card')) {
            efectosVisuales.crearEfectoTexto(e.target, '+10 XP');
            gamificacion.agregarPuntos(10);
            
            // Verificar logro de explorador
            const serviciosVistos = analisis.interacciones.serviciosVistos.size;
            if (serviciosVistos >= 3) {
                gamificacion.desbloquearLogro({
                    id: 'explorador',
                    nombre: '🔍 Explorador de Servicios',
                    descripcion: 'Has visto todos nuestros servicios',
                    puntos: 50
                });
            }
        }
    });
}

// Sistema de gamificación mejorado
function inicializarGamificacion() {
    // Mostrar panel de gamificación
    const panelGamificacion = document.createElement('div');
    panelGamification.className = 'panel-gamificacion';
    panelGamificacion.innerHTML = `
        <div class="gamificacion-info">
            <div class="nivel">Nivel ${gamificacion.nivel}</div>
            <div class="puntos">${gamificacion.puntos} pts</div>
            <div class="barra-progreso">
                <div class="progreso" style="width: ${(gamificacion.puntos % 100)}%"></div>
            </div>
        </div>
    `;
    
    panelGamificacion.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        border-radius: 12px;
        padding: 1rem;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        min-width: 200px;
    `;
    
    document.body.appendChild(panelGamificacion);
    
    // Actualizar periodicamente
    setInterval(() => {
        const nivelElement = panelGamificacion.querySelector('.nivel');
        const puntosElement = panelGamificacion.querySelector('.puntos');
        const progresoElement = panelGamificacion.querySelector('.progreso');
        
        if (nivelElement) nivelElement.textContent = `Nivel ${gamificacion.nivel}`;
        if (puntosElement) puntosElement.textContent = `${gamificacion.puntos} pts`;
        if (progresoElement) progresoElement.style.width = `${(gamificacion.puntos % 100)}%`;
    }, 1000);
}

// Análisis avanzado del comportamiento
function inicializarAnalisisAvanzado() {
    // Detectar intención de salida
    let mouseLeaveTimer;
    document.addEventListener('mouseleave', function(e) {
        if (e.clientY < 10) {
            mouseLeaveTimer = setTimeout(() => {
                sistemaNotificaciones.mostrar(
                    '¡Espera!',
                    '¿No te gustan nuestros servicios? ¡Agenda una cita y recibe 20% de descuento!',
                    'advertencia',
                    8000
                );
            }, 1000);
        }
    });
    
    document.addEventListener('mouseenter', function() {
        clearTimeout(mouseLeaveTimer);
    });
    
    // Análisis de tiempo en página
    setInterval(() => {
        const stats = analisis.obtenerEstadisticas();
        if (stats.tiempoTotal > 60 && stats.tiempoTotal % 60 === 0) {
            gamificacion.agregarPuntos(20);
            sistemaNotificaciones.mostrar(
                '¡Tiempo en página!',
                `Llevas ${Math.floor(stats.tiempoTotal / 60)} minuto(s) explorando. +20 pts`,
                'info',
                3000
            );
        }
    }, 1000);
}

// Atajos de teclado
function inicializarAtajosTeclado() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K para búsqueda rápida
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            mostrarBusquedaRapida();
        }
        
        // Esc para cerrar modales
        if (e.key === 'Escape') {
            cerrarModal();
            cerrarConfirmacion();
        }
        
        // Números 1-3 para navegar a servicios
        if (e.key >= '1' && e.key <= '3') {
            const cards = document.querySelectorAll('.card');
            const index = parseInt(e.key) - 1;
            if (cards[index]) {
                cards[index].scrollIntoView({ behavior: 'smooth' });
                efectosVisuales.crearEfectoOnda(
                    cards[index].getBoundingClientRect().left + cards[index].offsetWidth / 2,
                    cards[index].getBoundingClientRect().top + cards[index].offsetHeight / 2
                );
            }
        }
    });
}

// Búsqueda rápida
function mostrarBusquedaRapida() {
    const modalBusqueda = document.createElement('div');
    modalBusqueda.className = 'modal-busqueda';
    modalBusqueda.innerHTML = `
        <div class="busqueda-contenido">
            <input type="text" placeholder="Buscar servicios, información..." autofocus>
            <div class="resultados-busqueda"></div>
        </div>
    `;
    
    modalBusqueda.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 5000;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 100px;
        animation: fadeIn 0.2s ease-out;
    `;
    
    document.body.appendChild(modalBusqueda);
    
    const input = modalBusqueda.querySelector('input');
    const resultados = modalBusqueda.querySelector('.resultados-busqueda');
    
    input.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        if (query.length > 0) {
            // Buscar en servicios
            const cards = document.querySelectorAll('.card');
            const resultadosArray = [];
            
            cards.forEach(card => {
                const texto = card.textContent.toLowerCase();
                if (texto.includes(query)) {
                    resultadosArray.push(card);
                }
            });
            
            resultados.innerHTML = resultadosArray.map(card => `
                <div class="resultado-item">
                    <h4>${card.querySelector('h3').textContent}</h4>
                    <p>${card.querySelector('p').textContent}</p>
                </div>
            `).join('');
        } else {
            resultados.innerHTML = '';
        }
    });
    
    // Cerrar con Escape
    modalBusqueda.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modalBusqueda.remove();
        }
    });
    
    input.focus();
}

// Modo oscuro
function inicializarModoOscuro() {
    const botonModoOscuro = document.createElement('button');
    botonModoOscuro.innerHTML = '🌙';
    botonModoOscuro.className = 'btn-modo-oscuro';
    botonModoOscuro.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: white;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        cursor: pointer;
        font-size: 1.5rem;
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(botonModoOscuro);
    
    botonModoOscuro.addEventListener('click', function() {
        document.body.classList.toggle('modo-oscuro');
        this.innerHTML = document.body.classList.contains('modo-oscuro') ? '☀️' : '🌙';
        gamificacion.agregarPuntos(5);
    });
}

// Panel de control desarrollador
function inicializarPanelControl() {
    // Solo visible en desarrollo (presionar Ctrl+Shift+D)
    let teclasPresionadas = [];
    
    document.addEventListener('keydown', function(e) {
        teclasPresionadas.push(e.key);
        teclasPresionadas = teclasPresionadas.slice(-3);
        
        if (teclasPresionadas.join('') === 'ControlShiftD') {
            mostrarPanelControl();
        }
    });
}

function mostrarPanelControl() {
    const panel = document.createElement('div');
    panel.className = 'panel-control';
    panel.innerHTML = `
        <h3>🛠️ Panel de Control</h3>
        <div class="estadisticas">
            <h4>Estadísticas del Usuario:</h4>
            <pre>${JSON.stringify(analisis.obtenerEstadisticas(), null, 2)}</pre>
        </div>
        <div class="acciones">
            <button onclick="efectosVisuales.crearConfeti()">🎉 Lanzar Confeti</button>
            <button onclick="localStorage.clear()">🗑️ Limpiar Datos</button>
            <button onclick="location.reload()">🔄 Recargar Página</button>
        </div>
        <button onclick="this.parentElement.remove()">Cerrar</button>
    `;
    
    panel.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border-radius: 15px;
        padding: 2rem;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 6000;
        max-width: 500px;
        max-height: 80vh;
        overflow-y: auto;
    `;
    
    document.body.appendChild(panel);
}

// Función que inicializa los sistemas base
function inicializarSistemasBase() {
    // Smooth scrolling para enlaces de navegación
    const enlaces = document.querySelectorAll('a[href^="#"]');
    
    enlaces.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Ajuste para header fijo
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animación de entrada para las tarjetas de servicios
    observerCards();
    
    // Validación del formulario de contacto
    validarFormulario();
    
    // Efecto parallax en el hero
    efectoParallax();
    
    // Animación del header al hacer scroll
    animarHeader();
}

// Observer para animar tarjetas cuando son visibles
function observerCards() {
    const cards = document.querySelectorAll('.card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
                entry.target.style.opacity = '1';
            }
        });
    }, {
        threshold: 0.1
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
}

// Validación del formulario de contacto
function validarFormulario() {
    const formulario = document.querySelector('.contacto form');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const mensaje = this.querySelector('textarea').value;
            
            // Validación básica
            if (!nombre || !email || !mensaje) {
                sistemaNotificaciones.mostrar('Error', 'Por favor completa todos los campos', 'error');
                return;
            }
            
            if (!validarEmail(email)) {
                sistemaNotificaciones.mostrar('Error', 'Por favor ingresa un email válido', 'error');
                return;
            }
            
            // Simulación de envío
            sistemaNotificaciones.mostrar('¡Éxito!', 'Mensaje enviado con éxito. Te contactaremos pronto.', 'exito');
            this.reset();
            gamificacion.agregarPuntos(15);
        });
    }
}

// Validación de email
function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Efecto parallax en el hero
function efectoParallax() {
    const hero = document.querySelector('.hero');
    const heroText = document.querySelector('.hero-text');
    
    if (hero && heroText) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            heroText.style.transform = `translateY(${rate}px)`;
            heroText.style.opacity = 1 - scrolled / 600;
        });
    }
}

// Animación del header al hacer scroll
function animarHeader() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// Añadir animaciones CSS adicionales
const animacionesAdicionales = `
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
}

@keyframes fadeOutDown {
    from {
        opacity: 1;
        transform: translate(-50%, -50%);
    }
    to {
        opacity: 0;
        transform: translate(-50%, -40%);
    }
}

@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOutRight {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(100%);
        opacity: 0;
    }
}

@keyframes expandirOnda {
    from {
        width: 20px;
        height: 20px;
        opacity: 1;
    }
    to {
        width: 100px;
        height: 100px;
        opacity: 0;
    }
}

@keyframes flotarArriba {
    from {
        transform: translateY(0);
        opacity: 1;
    }
    to {
        transform: translateY(-50px);
        opacity: 0;
    }
}

@keyframes caerConfeti {
    from {
        transform: translateY(0) rotate(0deg);
        opacity: 1;
    }
    to {
        transform: translateY(100vh) rotate(360deg);
        opacity: 0;
    }
}

@keyframes flotar {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-20px);
    }
}

@keyframes bounceIn {
    0% {
        transform: translate(-50%, -50%) scale(0.3);
        opacity: 0;
    }
    50% {
        transform: translate(-50%, -50%) scale(1.05);
    }
    70% {
        transform: translate(-50%, -50%) scale(0.9);
    }
    100% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
    }
}

.modo-oscuro {
    background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%) !important;
    color: #ecf0f1 !important;
}

.modo-oscuro .header {
    background: rgba(44, 62, 80, 0.95) !important;
}

.modo-oscuro .servicios {
    background: #34495e !important;
    color: #ecf0f1 !important;
}

.modo-oscuro .card {
    background: #2c3e50 !important;
    color: #ecf0f1 !important;
}

.modo-oscuro .contacto {
    background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%) !important;
}

.modal-contenido {
    background: white;
    border-radius: 20px;
    padding: 2rem;
    max-width: 500px;
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    animation: bounceIn 0.5s ease-out;
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid #f4e0c8;
}

.modal-header h3 {
    margin: 0;
    color: #8b7355;
}

.cerrar-modal {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #999;
    transition: color 0.3s ease;
}

.cerrar-modal:hover {
    color: #333;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: #333;
}

.form-group input,
.form-group select,
.form-group textarea {
    width: 100%;
    padding: 0.75rem;
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    outline: none;
    border-color: #d2b48c;
}

.btn-confirmar {
    background: linear-gradient(45deg, #d2b48c, #8b7355);
    color: white;
    border: none;
    padding: 1rem 2rem;
    font-size: 1.1rem;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 100%;
}

.btn-confirmar:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(139, 115, 85, 0.3);
}

.resumen-cita {
    background: #f9f9f9;
    padding: 1rem;
    border-radius: 8px;
    margin-top: 1rem;
}

.resumen-cita h4 {
    margin: 0 0 0.5rem 0;
    color: #8b7355;
}

.confirmacion-contenido {
    text-align: center;
}

.icono-exito {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.detalles-confirmacion {
    background: #f9f9f9;
    padding: 1rem;
    border-radius: 8px;
    margin: 1rem 0;
    text-align: left;
}

.detalles-confirmacion p {
    margin: 0.25rem 0;
}

.notificacion-icono {
    font-size: 1.5rem;
    flex-shrink: 0;
}

.notificacion-contenido h4 {
    margin: 0 0 0.25rem 0;
    font-size: 1rem;
}

.notificacion-contenido p {
    margin: 0;
    font-size: 0.9rem;
    opacity: 0.8;
}

.notificacion-cerrar {
    background: none;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    opacity: 0.6;
    transition: opacity 0.3s ease;
}

.notificacion-cerrar:hover {
    opacity: 1;
}

.gamificacion-info {
    text-align: center;
}

.nivel {
    font-size: 1.2rem;
    font-weight: bold;
    color: #8b7355;
    margin-bottom: 0.5rem;
}

.puntos {
    font-size: 1rem;
    color: #666;
    margin-bottom: 1rem;
}

.barra-progreso {
    width: 100%;
    height: 8px;
    background: #e0e0e0;
    border-radius: 4px;
    overflow: hidden;
}

.progreso {
    height: 100%;
    background: linear-gradient(45deg, #d2b48c, #8b7355);
    transition: width 0.3s ease;
}

.busqueda-contenido {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    width: 90%;
    max-width: 600px;
    animation: bounceIn 0.3s ease-out;
}

.busqueda-contenido input {
    width: 100%;
    padding: 1rem;
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    font-size: 1.1rem;
    margin-bottom: 1rem;
}

.resultados-busqueda {
    max-height: 300px;
    overflow-y: auto;
}

.resultado-item {
    padding: 1rem;
    border-bottom: 1px solid #e0e0e0;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.resultado-item:hover {
    background-color: #f9f9f9;
}

.resultado-item h4 {
    margin: 0 0 0.5rem 0;
    color: #8b7355;
}

.resultado-item p {
    margin: 0;
    color: #666;
    font-size: 0.9rem;
}

.btn-modo-oscuro:hover {
    transform: scale(1.1);
}

.panel-control h3 {
    margin: 0 0 1rem 0;
    color: #8b7355;
}

.panel-control pre {
    background: #f9f9f9;
    padding: 1rem;
    border-radius: 8px;
    overflow-x: auto;
    font-size: 0.8rem;
}

.panel-control .acciones {
    display: flex;
    gap: 1rem;
    margin: 1rem 0;
    flex-wrap: wrap;
}

.panel-control button {
    background: linear-gradient(45deg, #d2b48c, #8b7355);
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.panel-control button:hover {
    transform: translateY(-2px);
}
`;

// Crear y añadir las animaciones adicionales al head
const styleSheetAdicional = document.createElement('style');
styleSheetAdicional.textContent = animacionesAdicionales;
document.head.appendChild(styleSheetAdicional);
