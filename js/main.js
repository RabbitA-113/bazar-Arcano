
(function () {
    'use strict';
    const $ = (selector, raiz) => (raiz || document).querySelector(selector);
    const $$ = (selector, raiz) => Array.from((raiz || document).querySelectorAll(selector));
    const leer = (clave, porDefecto) => { try { const t = localStorage.getItem(clave); return t === null ? porDefecto : JSON.parse(t); } catch (e) { return porDefecto; } };
    const guardar = (clave, valor) => { try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* sin almacenamiento */ } };
    const borrar = clave => { try { localStorage.removeItem(clave); } catch (e) { /* sin almacenamiento */ } };
    const moneda = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const esc = texto => { const s = document.createElement('span'); s.textContent = texto; return s.innerHTML; };
    function notificar(html, tipo) {
        let caja = $('#notificaciones');
        if (!caja) {
            caja = document.createElement('div');
            caja.id = 'notificaciones';
            caja.setAttribute('role', 'status');
            caja.setAttribute('aria-live', 'polite');
            document.body.appendChild(caja);
        }
        const aviso = document.createElement('div');
        aviso.className = 'notificacion notificacion-' + (tipo || 'ok');
        aviso.innerHTML = html;
        caja.appendChild(aviso);
        requestAnimationFrame(() => aviso.classList.add('visible'));
        setTimeout(() => { aviso.classList.remove('visible'); setTimeout(() => aviso.remove(), 300); }, 3200);
    }

const COLORES = ['#5a2e4a', '#4f7a5e', '#e8d9e3', '#214734', '#f8c977'];
let cargandoConfeti = null;
const colaConfeti = [];

function cargarConfeti() {
    if (typeof window.confetti === 'function') return Promise.resolve();
    if (cargandoConfeti) return cargandoConfeti;

    cargandoConfeti = new Promise((resolve, reject) => {
        const existente = document.querySelector('script[data-canvas-confetti]');
        if (existente) {
            existente.addEventListener('load', resolve, { once: true });
            existente.addEventListener('error', reject, { once: true });
            return;
        }

        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js';
        s.async = true;
        s.dataset.canvasConfetti = 'true';
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('No se pudo cargar canvas-confetti desde el CDN'));
        document.head.appendChild(s);
    }).catch(err => {
        console.warn(err.message);
        cargandoConfeti = null;
    });

    return cargandoConfeti;
}

function origenDe(el) {
    if (!el || typeof el.getBoundingClientRect !== 'function') {
        return { x: 0.5, y: 0.6 };
    }
    const c = el.getBoundingClientRect();
    if (!window.innerWidth || !window.innerHeight) {
        return { x: 0.5, y: 0.6 };
    }
    return {
        x: Math.min(Math.max((c.left + c.width / 2) / window.innerWidth, 0), 1),
        y: Math.min(Math.max((c.top + c.height / 2) / window.innerHeight, 0), 0.95)
    };
}

function dispararAhora(tipo, el) {
    if (typeof window.confetti !== 'function') return;

    const base = {
        colors: COLORES,
        zIndex: 9999,
        disableForReducedMotion: false // cámbialo a true en producción si lo prefieres
    };
    const lanzar = opciones => window.confetti(Object.assign({}, base, opciones));

    if (tipo === 'compra') {
        lanzar({ particleCount: 90, angle: 60, spread: 70, origin: { x: 0, y: 0.75 } });
        lanzar({ particleCount: 90, angle: 120, spread: 70, origin: { x: 1, y: 0.75 } });
    } else if (tipo === 'sesion') {
        lanzar({ particleCount: 70, spread: 75, startVelocity: 35, origin: origenDe(el) });
    } else if (tipo === 'luna') {
        lanzar({ particleCount: 25, spread: 55, shapes: ['star'], scalar: 0.9, gravity: 0.7, origin: origenDe(el) });
    } else {
        lanzar({ particleCount: 40, spread: 60, startVelocity: 28, scalar: 0.8, ticks: 120, origin: origenDe(el) });
    }
}

function confeti(tipo, el) {
    if (typeof window.confetti === 'function') {
        dispararAhora(tipo, el);
        return;
    }
    colaConfeti.push({ tipo, el });
    cargarConfeti().then(() => {
        while (colaConfeti.length > 0 && typeof window.confetti === 'function') {
            const item = colaConfeti.shift();
            dispararAhora(item.tipo, item.el);
        }
    });
}

    const PRODUCTOS = [
        ['r01', 'ropa', 'Capa de invisibilidad', 'capa-invisibilidad', 1800, 0, 'Tejida con hilo de luna para pasar inadvertido.'],
        ['r02', 'ropa', 'Sombrero de bruja clásico', 'sombrero-bruja', 650, 15, 'Ala ancha y copa alta, el clásico de toda hechicera.'],
        ['r03', 'ropa', 'Botas de siete leguas', 'botas-siete-leguas', 1200, 0, 'Cada paso te lleva siete leguas más lejos.'],
        ['r04', 'ropa', 'Túnica de mago aprendiz', 'tunica-aprendiz', 900, 20, 'Cómoda y resistente a los hechizos fallidos.'],
        ['r05', 'ropa', 'Guantes de piel de dragón', 'guantes-dragon', 560, 0, 'Resisten el fuego y los calderos más calientes.'],
        ['r06', 'ropa', 'Bufanda de aurora boreal', 'bufanda-aurora', 380, 10, 'Cambia de color como el cielo del norte.'],
        ['r07', 'ropa', 'Capucha de sombras', 'capucha-sombras', 720, 25, 'Te envuelve en sombras cuando la necesitas.'],
        ['r08', 'ropa', 'Cinturón de herbolario', 'cinturon-herbolario', 420, 0, 'Con bolsillos para guardar tus hierbas.'],
        ['r09', 'ropa', 'Capa de terciopelo estelar', 'capa-estelar', 1650, 0, 'Terciopelo azul oscuro con un cielo de estrellas en el forro.'],
        ['r10', 'ropa', 'Sombrero de mago estrellado', 'sombrero-estrellado', 780, 15, 'Ala ancha y estrellas bordadas que brillan al caer la noche.'],
        ['r11', 'ropa', 'Mandil de alquimista', 'mandil-alquimista', 520, 0, 'Protege tu ropa de las salpicaduras de pociones.'],
        ['r12', 'ropa', 'Calcetines de nube', 'calcetines-nube', 190, 20, 'Tan suaves que casi flotas al caminar.'],
        ['i01', 'ingredientes', 'Raíz de mandrágora', 'raiz-mandragora', 150, 0, 'Una raíz clásica para pociones de sueño y fuerza.'],
        ['i02', 'ingredientes', 'Polvo de estrella fugaz', 'polvo-estrella', 320, 25, 'Un toque de brillo para hechizos de deseos.'],
        ['i03', 'ingredientes', 'Lágrimas de fénix', 'lagrimas-fenix', 2500, 0, 'El ingrediente más raro, para curar casi cualquier mal.'],
        ['i04', 'ingredientes', 'Ojo de tritón', 'ojo-triton', 90, 10, 'Pequeño y económico, ideal para pociones básicas.'],
        ['i05', 'ingredientes', 'Pétalos de luna', 'petalos-luna', 130, 0, 'Se recogen de noche y huelen a lluvia.'],
        ['i06', 'ingredientes', 'Cola de salamandra', 'cola-salamandra', 210, 15, 'Da calor a cualquier brebaje.'],
        ['i07', 'ingredientes', 'Esencia de trueno', 'esencia-trueno', 340, 0, 'Una chispa embotellada para hechizos de energía.'],
        ['i08', 'ingredientes', 'Hongo brillante del bosque', 'hongo-brillante', 95, 20, 'Ilumina tu laboratorio sin necesidad de velas.'],
        ['i09', 'ingredientes', 'Escamas de sirena', 'escamas-sirena', 260, 0, 'Brillan como el mar y dan fuerza a los encantamientos de agua.'],
        ['i10', 'ingredientes', 'Miel de abeja dorada', 'miel-dorada', 175, 10, 'Endulza las pociones y calma a las criaturas inquietas.'],
        ['i11', 'ingredientes', 'Ceniza de volcán', 'ceniza-volcan', 120, 0, 'Para hechizos de fuego y protección.'],
        ['i12', 'ingredientes', 'Flor de loto nocturna', 'flor-loto', 230, 25, 'Se abre solo con la luna y perfuma cualquier poción.'],
        ['o01', 'objetos', 'Varita de roble', 'varita-roble', 850, 0, 'Varita de 30 cm con núcleo de pluma de fénix.'],
        ['o02', 'objetos', 'Grimorio de hechizos', 'grimorio-hechizos', 1500, 10, 'Más de 200 hechizos con ilustraciones hechas a mano.'],
        ['o03', 'objetos', 'Bola de cristal', 'bola-cristal', 2200, 0, 'Muestra lo que ocurrirá, o al menos lo intenta.'],
        ['o04', 'objetos', 'Caldero de cobre', 'caldero-cobre', 700, 30, 'Reparte el calor de forma pareja para pociones perfectas.'],
        ['o05', 'objetos', 'Amuleto de protección', 'amuleto-proteccion', 480, 0, 'Aleja la mala suerte y los hechizos ajenos.'],
        ['o06', 'objetos', 'Péndulo de cuarzo', 'pendulo-cuarzo', 390, 20, 'Responde sí o no con un suave balanceo.'],
        ['o07', 'objetos', 'Escoba de ceniza', 'escoba-ceniza', 1100, 0, 'Ligera, estable y fácil de maniobrar.'],
        ['o08', 'objetos', 'Reloj de arena del tiempo', 'reloj-arena', 950, 15, 'Detiene un minuto cada vez que lo volteas.'],
        ['o09', 'objetos', 'Libro de pociones', 'libro-pociones', 980, 0, 'Más de cien recetas explicadas paso a paso.'],
        ['o10', 'objetos', 'Linterna de luciérnagas', 'linterna-luciernagas', 560, 20, 'Luz cálida y viva que el viento no apaga.'],
        ['o11', 'objetos', 'Mapa de constelaciones', 'mapa-constelaciones', 340, 0, 'Muestra las estrellas de cualquier noche del año.'],
        ['o12', 'objetos', 'Báculo de cristal', 'baculo-cristal', 1900, 15, 'Un báculo con núcleo de cuarzo que amplifica cada hechizo.']
    ].map(p => ({ id: p[0], categoria: p[1], nombre: p[2], imagen: p[3], precio: p[4], descuento: p[5], descripcion: p[6] }));

    const productoPorId = id => PRODUCTOS.find(p => p.id === id);
    const precioFinal = p => Math.round(p.precio * (100 - p.descuento)) / 100;
    const EN = {
        'Inicio': 'Home', 'Catálogo': 'Catalog', 'Categorías': 'Categories', 'Ropa': 'Clothing', 'Ingredientes': 'Ingredients', 'Objetos': 'Objects',
        'Descuentos': 'Discounts', 'Visión': 'Vision', 'Ayuda': 'Help', 'Preguntas frecuentes': 'FAQ', 'Contacto': 'Contact',
        'Términos y Condiciones': 'Terms and Conditions', 'Términos': 'Terms', 'Carrito (': 'Cart (', 'Modo oscuro': 'Dark mode', 'Modo claro': 'Light mode',
        'Mi cuenta': 'My account', 'Mi perfil': 'My profile', 'Configuración': 'Settings', 'Iniciar sesión': 'Log in', 'Registrarse': 'Sign up',
        'Cerrar sesión': 'Log out', 'Hola,': 'Hi,', 'Cerrar aviso': 'Close notice',
        'Envío gratis en pedidos de más de $1,000.00 mientras dure la luna llena.': 'Free shipping on orders over $1,000.00 while the full moon lasts.',
        'Objetos mágicos para todo hechicero.': 'Magic objects for every sorcerer.', 'Región': 'Region', 'México': 'Mexico', 'España': 'Spain', 'Estados Unidos': 'United States',
        'Conoce nuestra visión': 'Learn about our vision', 'Tienda': 'Shop', 'Tu cuenta': 'Your account', 'Redes sociales': 'Social media',
        '© 2026 Bazar Arcano. Todos los derechos reservados.': '© 2026 Bazar Arcano. All rights reserved.', 'Cambiar de cuenta': 'Switch account',
        'Tu cuenta en Bazar Arcano. Tus datos se guardan solo en este equipo.': 'Your Bazar Arcano account. Your data is saved only on this device.',
        'Tienda de objetos mágicos': 'Magic objects shop', 'Magia a un hechizo de distancia': 'Magic is one spell away', 'Descubre': 'Discover', 'varitas encantadas': 'enchanted wands',
        'Explora por categoría': 'Explore by category', 'Ver ropa': 'View clothing', 'Ver ingredientes': 'View ingredients', 'Ver objetos': 'View objects',
        'Novedades': 'New arrivals', 'Ropa destacada': 'Featured clothing', 'Ingredientes destacados': 'Featured ingredients', 'Objetos destacados': 'Featured objects',
        'Agregar al carrito': 'Add to cart', 'Ver más ropa': 'See more clothing', 'Ver más ingredientes': 'See more ingredients', 'Ver más objetos': 'See more objects',
        'Anterior': 'Previous', 'Siguiente': 'Next', 'Ir a la diapositiva 1': 'Go to slide 1', 'Ir a la diapositiva 2': 'Go to slide 2', 'Ir a la diapositiva 3': 'Go to slide 3',
        'Ir a la diapositiva 4': 'Go to slide 4', 'Ir a la diapositiva 5': 'Go to slide 5', 'Ir a la diapositiva 6': 'Go to slide 6',
        'Ordenar por...': 'Sort by...', 'Ordenar productos': 'Sort products', 'Precio: menor a mayor': 'Price: low to high', 'Precio: mayor a menor': 'Price: high to low',
        'Nombre (A-Z)': 'Name (A-Z)', 'Mostrando': 'Showing', 'de': 'of', 'productos': 'products', 'Filtros': 'Filters', 'Categoría': 'Category',
        'Precio mínimo': 'Minimum price', 'Precio máximo': 'Maximum price', 'Aplicar': 'Apply', 'Limpiar': 'Clear',
        'No encontramos productos con esos filtros.': 'We found no products with those filters.',
        'Los mejores precios de cada categoría.': 'The best prices in every category.', 'Ropa con descuento': 'Clothing on sale',
        'Ingredientes con descuento': 'Ingredients on sale', 'Objetos con descuento': 'Objects on sale',
        'Ropa mágica': 'Magic clothing', 'Capas, sombreros y botas con encantamientos.': 'Cloaks, hats and boots with enchantments.',
        'Raíces, polvos y lágrimas para tus pociones.': 'Roots, powders and tears for your potions.', 'Objetos encantados': 'Enchanted objects',
        'Varitas, grimorios, cristales y calderos.': 'Wands, grimoires, crystals and cauldrons.', 'Ver en el catálogo con filtros': 'View in the catalog with filters',
        'Carrito de compras': 'Shopping cart', 'Producto': 'Product', 'Precio': 'Price', 'Cantidad': 'Quantity', 'Subtotal': 'Subtotal', 'Quitar': 'Remove', 'Envío': 'Shipping',
        'Total': 'Total', 'Seguir comprando': 'Keep shopping', 'Vaciar carrito': 'Empty cart', 'Realizar pedido': 'Place order', 'Gratis': 'Free',
        'Tu carrito está vacío. Explora el catálogo para encontrar algo mágico.': 'Your cart is empty. Browse the catalog to find something magical.',
        'Disminuir cantidad': 'Decrease quantity', 'Aumentar cantidad': 'Increase quantity', 'Disminuir': 'Decrease', 'Aumentar': 'Increase',
        'Datos de envío': 'Shipping details', 'Nombre de quien recibe': 'Recipient name', 'Calle y número': 'Street and number', 'Ciudad': 'City',
        'Código postal': 'Postal code', 'Teléfono': 'Phone', 'Método de envío': 'Shipping method', 'Estándar (3 a 7 días): $99.00': 'Standard (3 to 7 days): $99.00',
        'Exprés (1 a 2 días): $199.00': 'Express (1 to 2 days): $199.00', 'Recoger en tienda: gratis': 'Store pickup: free',
        'Pago con tarjeta (simulado, no uses una tarjeta real)': 'Card payment (simulated, do not use a real card)', 'Nombre en la tarjeta': 'Name on card',
        'Número de tarjeta': 'Card number', 'Vencimiento': 'Expiration', 'Código de seguridad': 'Security code', 'Total a pagar': 'Total to pay',
        'Volver al carrito': 'Back to cart', 'Confirmar pedido': 'Confirm order', '¡Pedido confirmado! Tu número de pedido es': 'Order confirmed! Your order number is',
        'MM/AA': 'MM/YY', 'Procesando pago...': 'Processing payment...',
        'Bienvenido a Bazar Arcano': 'Welcome to Bazar Arcano', 'Ya tengo una cuenta': 'I already have an account', 'Soy nuevo': "I'm new",
        'Correo electrónico': 'Email', 'Contraseña': 'Password', 'Recordarme en este equipo': 'Remember me on this device', '¿Olvidaste tu contraseña?': 'Forgot your password?',
        'Entraste a tu cuenta.': 'You are now logged in.', 'Crea tu cuenta gratis para guardar tus datos y seguir tus pedidos.': 'Create a free account to save your details and track your orders.',
        'Registrarme por primera vez': 'Sign up for the first time', 'Mostrar': 'Show', 'Ocultar': 'Hide', 'Entrando...': 'Logging in...',
        'Demostración: usa cualquier correo válido y una contraseña de 6 o más caracteres.': 'Demo: use any valid email and a password of 6 or more characters.',
        'Sesión iniciada como': 'Logged in as', 'Crear cuenta': 'Create account', 'Nombre completo': 'Full name', 'Confirmar contraseña': 'Confirm password',
        'Mínimo 8 caracteres y un número': 'At least 8 characters and one number', 'Acepto los': 'I accept the', 'Crear Cuenta': 'Create Account',
        '¿Ya tienes cuenta? Inicia sesión': 'Already have an account? Log in', '¡Tu cuenta se creó con éxito!': 'Your account was created successfully!',
        'Seguridad: débil': 'Strength: weak', 'Seguridad: media': 'Strength: medium', 'Seguridad: fuerte': 'Strength: strong', 'Seguridad: muy fuerte': 'Strength: very strong',
        'Datos personales': 'Personal details', 'Género': 'Gender', 'Femenino': 'Female', 'Masculino': 'Male', 'No binario': 'Non-binary', 'Prefiero no decirlo': 'Prefer not to say',
        'Fecha de nacimiento': 'Date of birth', 'Dirección': 'Address', 'Colonia': 'Neighborhood', 'Estado': 'State', 'País': 'Country',
        'Tarjeta de pago (simulada, no uses una tarjeta real)': 'Payment card (simulated, do not use a real card)', 'Sesión y cuenta': 'Session and account',
        'Eliminar cuenta': 'Delete account', 'Guardar cambios': 'Save changes', 'Tus datos se guardaron.': 'Your details were saved.',
        '¿Seguro que quieres eliminar tu cuenta? No se puede deshacer.': 'Are you sure you want to delete your account? This cannot be undone.',
        'Cancelar': 'Cancel', 'Sí, eliminar': 'Yes, delete', 'Tu cuenta se eliminó.': 'Your account was deleted.',
        'Fuente de letra': 'Font', 'Predeterminada': 'Default', 'Simple': 'Simple', 'Tamaño de letra': 'Font size', 'Tema': 'Theme', 'Idioma': 'Language',
        'Español': 'Español', 'English': 'English', 'Guardar': 'Save', 'Restablecer': 'Reset', 'Configuración guardada.': 'Settings saved.', 'Configuración restablecida.': 'Settings reset.',
        'Así se verá el texto de la tienda con tu configuración.': 'This is how the store text will look with your settings.',
        'Centro de ayuda': 'Help center', '¿Cómo hago un pedido?': 'How do I place an order?',
        'Agrega productos al carrito, entra al carrito y pulsa "Realizar pedido".': 'Add products to your cart, open the cart and press "Place order".',
        '¿Necesito una cuenta para comprar?': 'Do I need an account to buy?', 'Sí. Así guardamos tu dirección y puedes seguir tus pedidos.': 'Yes. That way we save your address and you can track your orders.',
        '¿Qué formas de pago aceptan?': 'What payment methods do you accept?', 'Tarjetas de crédito y débito. Los pagos de este sitio son simulados.': 'Credit and debit cards. Payments on this site are simulated.',
        '¿Puedo cambiar el idioma?': 'Can I change the language?', 'Sí, en Configuración eliges entre español e inglés.': 'Yes, in Settings you can choose between Spanish and English.',
        'Envíos': 'Shipping', 'Enviamos en 3 a 7 días. Cuesta $99.00 y es gratis en pedidos de más de $1,000.00.': 'We ship in 3 to 7 days. It costs $99.00 and is free on orders over $1,000.00.',
        'Devoluciones': 'Returns', 'Tienes 30 días para devolver tu pedido sin uso y en su empaque. Los ingredientes frescos no tienen devolución.': 'You have 30 days to return your unused order in its packaging. Fresh ingredients cannot be returned.',
        'Contáctanos para iniciarla': 'Contact us to start one', 'Nombre': 'Name', 'Asunto': 'Subject', 'Consulta general': 'General inquiry', 'Mi pedido': 'My order',
        'Devolución': 'Return', 'Sugerencia': 'Suggestion', 'Mensaje': 'Message', 'Enviar mensaje': 'Send message', 'Recibimos tu mensaje.': 'We received your message.',
        'Visítanos': 'Visit us', 'Correo': 'Email', 'Callejón de las Brujas 13, Barrio Antiguo': 'Callejón de las Brujas 13, Barrio Antiguo',
        'Última actualización: noviembre de 2026.': 'Last updated: November 2026.', '1. Aceptación': '1. Acceptance', 'Al crear una cuenta o comprar aceptas estos términos.': 'By creating an account or buying you accept these terms.',
        '2. Tu cuenta': '2. Your account', 'Eres responsable de tus datos y de tu contraseña. Puedes eliminar tu cuenta cuando quieras.': 'You are responsible for your data and your password. You can delete your account whenever you want.',
        '3. Compras y precios': '3. Purchases and prices', 'Los precios están en pesos mexicanos e incluyen impuestos. Pueden cambiar, pero nunca después de confirmar tu pedido.': 'Prices are in Mexican pesos and include taxes. They may change, but never after you confirm your order.',
        '4. Envíos y devoluciones': '4. Shipping and returns', 'Los plazos y condiciones están en el Centro de ayuda.': 'Deadlines and conditions are in the Help center.',
        '5. Uso responsable': '5. Responsible use', 'Los objetos mágicos se venden para colección y entretenimiento. No nos hacemos responsables por hechizos mal ejecutados.': 'Magic objects are sold for collecting and entertainment. We are not responsible for badly cast spells.',
        '6. Privacidad': '6. Privacy', 'Usamos tus datos solo para procesar tus pedidos. No los compartimos con terceros.': 'We use your data only to process your orders. We do not share it with third parties.',
        'Nuestra visión': 'Our vision', 'Propósito': 'Purpose', 'Nuestros objetivos': 'Our goals', 'Objetivo': 'Goal', 'Qué significa para ti': 'What it means for you',
        'Bazar Arcano existe para acercar la magia cotidiana a todas las personas. Reunimos ropa, ingredientes y objetos mágicos seleccionados con cuidado para que cada cliente pueda vivir su fantasía con productos de calidad.': 'Bazar Arcano exists to bring everyday magic to everyone. We gather carefully selected clothing, ingredients and magic objects so every customer can live their fantasy with quality products.',
        'Ser la tienda en línea de referencia de objetos mágicos en el mundo hispano: un bazar donde la fantasía se siente real, cuidada y accesible, y que inspire a nuevas generaciones a imaginar.': 'To be the leading online store for magic objects in the Spanish-speaking world: a bazaar where fantasy feels real, cared for and accessible, and that inspires new generations to imagine.',
        'Variedad': 'Variety', 'Reunir en un solo lugar ropa, ingredientes y objetos mágicos para todo tipo de hechicero.': 'Bring clothing, ingredients and magic objects together in one place for every kind of sorcerer.',
        'Calidad': 'Quality', 'Elegir cada producto con cuidado y explicar con claridad qué es y para qué sirve.': 'Choose each product carefully and explain clearly what it is and what it is for.',
        'Facilidad': 'Ease', 'Ofrecer una tienda sencilla de usar, con carrito, descuentos y un pedido en pocos pasos.': 'Offer an easy-to-use store with a cart, discounts and an order in a few steps.',
        'Comunidad': 'Community', 'Crear un espacio donde las personas aficionadas a la fantasía descubran, aprendan y compartan.': 'Create a space where fantasy fans can discover, learn and share.',
        'Agregaste': 'You added', 'al carrito': 'to your cart', 'Eliminaste': 'You removed', 'del carrito': 'from your cart', 'Vaciaste tu carrito.': 'You emptied your cart.',
        'Bienvenido,': 'Welcome,', 'Cerraste sesión.': 'You logged out.', 'Tu carrito está vacío.': 'Your cart is empty.', '¡Pedido confirmado!': 'Order confirmed!',
        'Revisa los campos marcados.': 'Please check the highlighted fields.', 'Toca para ver más': 'Tap to see more',
        'Este campo es obligatorio': 'This field is required', 'Escribe tu nombre completo (mínimo 3 letras)': 'Enter your full name (at least 3 letters)',
        'Escribe tu correo electrónico': 'Enter your email', 'Escribe un correo válido, por ejemplo nombre@correo.com': 'Enter a valid email, for example name@email.com',
        'Escribe tu contraseña': 'Enter your password', 'La contraseña debe tener al menos 6 caracteres': 'The password must have at least 6 characters',
        'La contraseña debe tener al menos 8 caracteres y un número': 'The password must have at least 8 characters and a number', 'Las contraseñas no coinciden': 'Passwords do not match',
        'Debes aceptar los términos y condiciones': 'You must accept the terms and conditions', 'Escribe un teléfono válido (mínimo 8 dígitos)': 'Enter a valid phone number (at least 8 digits)',
        'El código postal debe tener 5 dígitos': 'The postal code must have 5 digits', 'El número de tarjeta debe tener entre 13 y 19 dígitos': 'The card number must have 13 to 19 digits',
        'Usa el formato MM/AA': 'Use the MM/YY format', 'La tarjeta está vencida': 'The card is expired', 'El código debe tener 3 o 4 dígitos': 'The code must have 3 or 4 digits',
        'Escribe tu mensaje (mínimo 10 caracteres)': 'Write your message (at least 10 characters)',
        'Capa de invisibilidad': 'Invisibility cloak', 'Sombrero de bruja clásico': 'Classic witch hat', 'Botas de siete leguas': 'Seven-league boots', 'Túnica de mago aprendiz': 'Apprentice wizard robe',
        'Guantes de piel de dragón': 'Dragon-skin gloves', 'Bufanda de aurora boreal': 'Northern lights scarf', 'Capucha de sombras': 'Hood of shadows', 'Cinturón de herbolario': 'Herbalist belt',
        'Capa de terciopelo estelar': 'Starry velvet cloak', 'Sombrero de mago estrellado': 'Starry wizard hat', 'Mandil de alquimista': 'Alchemist apron', 'Calcetines de nube': 'Cloud socks',
        'Raíz de mandrágora': 'Mandrake root', 'Polvo de estrella fugaz': 'Shooting star dust', 'Lágrimas de fénix': 'Phoenix tears', 'Ojo de tritón': 'Newt eye', 'Pétalos de luna': 'Moon petals',
        'Cola de salamandra': 'Salamander tail', 'Esencia de trueno': 'Thunder essence', 'Hongo brillante del bosque': 'Glowing forest mushroom', 'Escamas de sirena': 'Mermaid scales',
        'Miel de abeja dorada': 'Golden bee honey', 'Ceniza de volcán': 'Volcano ash', 'Flor de loto nocturna': 'Night lotus flower', 'Varita de roble': 'Oak wand', 'Grimorio de hechizos': 'Spell grimoire',
        'Bola de cristal': 'Crystal ball', 'Caldero de cobre': 'Copper cauldron', 'Amuleto de protección': 'Protection amulet', 'Péndulo de cuarzo': 'Quartz pendulum', 'Escoba de ceniza': 'Ash broom',
        'Reloj de arena del tiempo': 'Hourglass of time', 'Libro de pociones': 'Potion book', 'Linterna de luciérnagas': 'Firefly lantern', 'Mapa de constelaciones': 'Constellation map', 'Báculo de cristal': 'Crystal staff',
        'Tejida con hilo de luna para pasar inadvertido.': 'Woven with moon thread to go unnoticed.', 'Ala ancha y copa alta, el clásico de toda hechicera.': 'Wide brim and tall crown, the classic of every sorceress.',
        'Cada paso te lleva siete leguas más lejos.': 'Every step takes you seven leagues farther.', 'Cómoda y resistente a los hechizos fallidos.': 'Comfortable and resistant to failed spells.',
        'Resisten el fuego y los calderos más calientes.': 'They resist fire and the hottest cauldrons.', 'Cambia de color como el cielo del norte.': 'It changes color like the northern sky.',
        'Te envuelve en sombras cuando la necesitas.': 'It wraps you in shadows when you need it.', 'Con bolsillos para guardar tus hierbas.': 'With pockets to keep your herbs.',
        'Terciopelo azul oscuro con un cielo de estrellas en el forro.': 'Dark blue velvet with a starry sky in the lining.', 'Ala ancha y estrellas bordadas que brillan al caer la noche.': 'Wide brim and embroidered stars that shine at nightfall.',
        'Protege tu ropa de las salpicaduras de pociones.': 'Protects your clothes from potion splashes.', 'Tan suaves que casi flotas al caminar.': 'So soft you almost float when you walk.',
        'Una raíz clásica para pociones de sueño y fuerza.': 'A classic root for sleep and strength potions.', 'Un toque de brillo para hechizos de deseos.': 'A touch of sparkle for wish spells.',
        'El ingrediente más raro, para curar casi cualquier mal.': 'The rarest ingredient, to cure almost any ailment.', 'Pequeño y económico, ideal para pociones básicas.': 'Small and affordable, ideal for basic potions.',
        'Se recogen de noche y huelen a lluvia.': 'Picked at night, they smell like rain.', 'Da calor a cualquier brebaje.': 'Adds heat to any brew.', 'Una chispa embotellada para hechizos de energía.': 'A bottled spark for energy spells.',
        'Ilumina tu laboratorio sin necesidad de velas.': 'Lights up your lab without candles.', 'Brillan como el mar y dan fuerza a los encantamientos de agua.': 'They shine like the sea and strengthen water enchantments.',
        'Endulza las pociones y calma a las criaturas inquietas.': 'Sweetens potions and calms restless creatures.', 'Para hechizos de fuego y protección.': 'For fire and protection spells.',
        'Se abre solo con la luna y perfuma cualquier poción.': 'It opens only under the moon and perfumes any potion.', 'Varita de 30 cm con núcleo de pluma de fénix.': '30 cm wand with a phoenix feather core.',
        'Más de 200 hechizos con ilustraciones hechas a mano.': 'Over 200 spells with hand-made illustrations.', 'Muestra lo que ocurrirá, o al menos lo intenta.': 'It shows what will happen, or at least it tries.',
        'Reparte el calor de forma pareja para pociones perfectas.': 'Spreads heat evenly for perfect potions.', 'Aleja la mala suerte y los hechizos ajenos.': "Wards off bad luck and other people's spells.",
        'Responde sí o no con un suave balanceo.': 'Answers yes or no with a gentle swing.', 'Ligera, estable y fácil de maniobrar.': 'Light, stable and easy to steer.', 'Detiene un minuto cada vez que lo volteas.': 'Stops a minute each time you turn it.',
        'Más de cien recetas explicadas paso a paso.': 'Over a hundred recipes explained step by step.', 'Luz cálida y viva que el viento no apaga.': 'Warm, lively light the wind cannot put out.',
        'Muestra las estrellas de cualquier noche del año.': 'Shows the stars of any night of the year.', 'Un báculo con núcleo de cuarzo que amplifica cada hechizo.': 'A staff with a quartz core that amplifies every spell.'
    };

    let idioma = 'es';
    const originalesTexto = new WeakMap();
    const originalesAttr = new WeakMap();
    const ATRIBUTOS = ['aria-label', 'placeholder', 'alt', 'title'];
    const normalizar = t => t.replace(/\s+/g, ' ').trim();

    function traducirTexto(nodo) {
        const original = originalesTexto.has(nodo) ? originalesTexto.get(nodo) : nodo.nodeValue;
        const clave = normalizar(original);
        if (idioma === 'en' && EN[clave]) {
            originalesTexto.set(nodo, original);
            nodo.nodeValue = original.match(/^\s*/)[0] + EN[clave] + original.match(/\s*$/)[0];
        } else if (idioma === 'es' && originalesTexto.has(nodo)) {
            nodo.nodeValue = originalesTexto.get(nodo);
            originalesTexto.delete(nodo);
        }
    }

    function traducirAtributos(el) {
        const guardados = originalesAttr.get(el) || {};
        ATRIBUTOS.forEach(nombre => {
            if (!el.hasAttribute(nombre)) return;
            const original = nombre in guardados ? guardados[nombre] : el.getAttribute(nombre);
            const clave = normalizar(original);
            if (idioma === 'en' && EN[clave]) {
                guardados[nombre] = original;
                el.setAttribute(nombre, EN[clave]);
            } else if (idioma === 'es' && nombre in guardados) {
                el.setAttribute(nombre, guardados[nombre]);
                delete guardados[nombre];
            }
        });
        originalesAttr.set(el, guardados);
    }

    function traducir(raiz) {
        if (raiz.nodeType === Node.TEXT_NODE) { if (raiz.nodeValue.trim()) traducirTexto(raiz); return; }
        if (raiz.nodeType !== Node.ELEMENT_NODE) return;
        const recorrido = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
            acceptNode: n => (n.nodeValue.trim() && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
        });
        while (recorrido.nextNode()) traducirTexto(recorrido.currentNode);
        traducirAtributos(raiz);
        raiz.querySelectorAll('[aria-label],[placeholder],[alt],[title]').forEach(traducirAtributos);
    }

    const tituloOriginal = document.title;

    function establecerIdioma(nuevo) {
        idioma = nuevo;
        document.documentElement.lang = nuevo;
        document.title = nuevo === 'en' ? tituloOriginal.split(' | ').map(p => EN[p] || p).join(' | ') : tituloOriginal;
        traducir(document.body);
    }

    function vigilarIdioma() {
        new MutationObserver(cambios => {
            if (idioma === 'es') return;
            cambios.forEach(c => c.addedNodes.forEach(traducir));
        }).observe(document.body, { childList: true, subtree: true });
    }

    
    const PREDETERMINADAS = { tema: 'claro', fuente: 'predeterminada', tamano: 16, idioma: 'es' };
    let prefs = Object.assign({}, PREDETERMINADAS, leer('preferencias', {}));

    function aplicarPreferencias() {
        document.body.classList.toggle('modo-oscuro', prefs.tema === 'oscuro');
        document.body.classList.toggle('fuente-simple', prefs.fuente === 'simple');
        document.body.style.fontSize = prefs.tamano + 'px';
        const boton = $('#boton-tema');
        if (boton) boton.textContent = prefs.tema === 'oscuro' ? 'Modo claro' : 'Modo oscuro';
    }

    function cambiarPreferencias(cambios) {
        Object.assign(prefs, cambios);
        guardar('preferencias', prefs);
        aplicarPreferencias();
        if ('idioma' in cambios) establecerIdioma(prefs.idioma);
    }

    function iniciarTema() {
       
        document.body.classList.add('sin-transicion');
        aplicarPreferencias();
        requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('sin-transicion')));
        const boton = $('#boton-tema');
        if (!boton) return;
        boton.addEventListener('click', () => {
            const oscuro = prefs.tema !== 'oscuro';
            cambiarPreferencias({ tema: oscuro ? 'oscuro' : 'claro' });
            if (oscuro) confeti('luna', boton);
            const radio = $('input[name="tema"][value="' + prefs.tema + '"]');
            if (radio) radio.checked = true;
        });
    }

    function iniciarConfiguracion() {
        const form = $('#form-configuracion');
        if (!form) return;
        const rango = $('#tamano-letra'), salida = $('#tamano-valor'), selectorIdioma = $('#idioma');
        const mostrarValores = () => {
            $('input[name="fuente"][value="' + prefs.fuente + '"]').checked = true;
            $('input[name="tema"][value="' + prefs.tema + '"]').checked = true;
            rango.value = prefs.tamano;
            salida.textContent = prefs.tamano + ' px';
            selectorIdioma.value = prefs.idioma;
        };
        mostrarValores();
        $$('input[name="fuente"]').forEach(r => r.addEventListener('change', () => cambiarPreferencias({ fuente: r.value })));
        $$('input[name="tema"]').forEach(r => r.addEventListener('change', () => cambiarPreferencias({ tema: r.value })));
        rango.addEventListener('input', () => { salida.textContent = rango.value + ' px'; cambiarPreferencias({ tamano: Number(rango.value) }); });
        selectorIdioma.addEventListener('change', () => cambiarPreferencias({ idioma: selectorIdioma.value }));
        form.addEventListener('submit', e => { e.preventDefault(); notificar('Configuración guardada.', 'ok'); });
        form.addEventListener('reset', e => {
            e.preventDefault();
            cambiarPreferencias(PREDETERMINADAS);
            mostrarValores();
            notificar('Configuración restablecida.', 'info');
        });
    }

    const REGLAS = {
        requerido: v => v.trim() ? '' : 'Este campo es obligatorio',
        nombre: v => v.trim().length >= 3 ? '' : 'Escribe tu nombre completo (mínimo 3 letras)',
        correo: v => !v.trim() ? 'Escribe tu correo electrónico' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Escribe un correo válido, por ejemplo nombre@correo.com',
        passLogin: v => !v ? 'Escribe tu contraseña' : v.length >= 6 ? '' : 'La contraseña debe tener al menos 6 caracteres',
        passNueva: v => v.length >= 8 && /\d/.test(v) ? '' : 'La contraseña debe tener al menos 8 caracteres y un número',
        telefono: v => v.replace(/\D/g, '').length >= 8 ? '' : 'Escribe un teléfono válido (mínimo 8 dígitos)',
        cp: v => /^\d{5}$/.test(v.trim()) ? '' : 'El código postal debe tener 5 dígitos',
        tarjeta: v => /^\d{13,19}$/.test(v.replace(/\s/g, '')) ? '' : 'El número de tarjeta debe tener entre 13 y 19 dígitos',
        vencimiento: v => {
            const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v.trim());
            if (!m) return 'Usa el formato MM/AA';
            return new Date(2000 + Number(m[2]), Number(m[1]), 1) > new Date() ? '' : 'La tarjeta está vencida';
        },
        cvv: v => /^\d{3,4}$/.test(v.trim()) ? '' : 'El código debe tener 3 o 4 dígitos',
        mensaje: v => v.trim().length >= 10 ? '' : 'Escribe tu mensaje (mínimo 10 caracteres)'
    };

   
    function marcar(id, error) {
        const campo = document.getElementById(id), ayuda = document.getElementById('ayuda-' + id);
        if (!campo) return !error;
        if (ayuda && ayuda.dataset.original === undefined) ayuda.dataset.original = ayuda.textContent;
        campo.classList.toggle('error', Boolean(error));
        campo.classList.toggle('correcto', !error);
        campo.setAttribute('aria-invalid', error ? 'true' : 'false');
        if (ayuda) { ayuda.textContent = error || ayuda.dataset.original; ayuda.classList.toggle('texto-error', Boolean(error)); }
        return !error;
    }


    function validar(lista) {
        let primero = null;
        lista.forEach(([id, regla, opcional]) => {
            const campo = document.getElementById(id);
            if (!campo) return;
            const valor = campo.value;
            const error = (opcional && !valor.trim()) ? '' : REGLAS[regla](valor);
            if (error && !primero) primero = campo;
            marcar(id, error);
            if (!campo.dataset.vigilado) {   // después del primer intento, se revalida al escribir
                campo.dataset.vigilado = 'si';
                campo.addEventListener('input', () => marcar(id, (opcional && !campo.value.trim()) ? '' : REGLAS[regla](campo.value)));
            }
        });
        if (primero) primero.focus();
        return !primero;
    }

    function cargando(boton, activo, texto) {
        if (activo) { boton.dataset.original = boton.textContent; boton.disabled = true; boton.classList.add('cargando'); boton.textContent = texto; }
        else { boton.disabled = false; boton.classList.remove('cargando'); boton.textContent = boton.dataset.original || boton.textContent; }
    }

    function mostrarMensaje(id, html, error) {
        const p = document.getElementById(id);
        if (!p) return;
        p.innerHTML = html;
        p.hidden = false;
        p.classList.toggle('texto-error', Boolean(error));
        p.classList.toggle('texto-correcto', !error);
    }

    const irA = (pagina, espera) => setTimeout(() => { location.href = pagina; }, espera);

    const sesionActual = () => leer('sesion', null);

    function nombreDeCorreo(correo) {
        const registrado = leer('usuarios', []).find(u => u.correo === correo);
        if (registrado) return registrado.nombre;
        const base = correo.split('@')[0].replace(/[._-]+/g, ' ');
        return base.charAt(0).toUpperCase() + base.slice(1);
    }

    function iniciarSesion(correo, nombre) { guardar('sesion', { correo: correo, nombre: nombre || nombreDeCorreo(correo) }); }
    function cerrarSesion() { borrar('sesion'); }

    function actualizarCabecera() {
        const s = sesionActual();
        const boton = $('#boton-cuenta'), lista = $('#lista-cuenta');
        if (!boton || !lista) return;
        if (s) boton.innerHTML = '<span>Hola,</span> <strong>' + esc(s.nombre) + '</strong>';
        else boton.textContent = 'Mi cuenta';
        $$('[formaction="login.html"], [formaction="registro.html"]', lista).forEach(b => { b.closest('li').hidden = Boolean(s); });
        let salir = $('#item-salir');
        if (!salir) {
            salir = document.createElement('li');
            salir.id = 'item-salir';
            salir.innerHTML = '<button type="button" class="suave">Cerrar sesión</button>';
            lista.appendChild(salir);
            salir.querySelector('button').addEventListener('click', () => {
                cerrarSesion();
                actualizarCabecera();
                notificar('Cerraste sesión.', 'info');
                if ($('#form-cuenta')) irA('index.html', 900);
            });
        }
        salir.hidden = !s;
    }

    function iniciarLogin() {
        const form = $('#form-login');
        if (!form) return;
        const pass = $('#login-contrasena'), boton = $('button[type="submit"]:not([form])', form);
        // Botón para ver u ocultar la contraseña y aviso de demostración
        const ver = document.createElement('button');
        ver.type = 'button'; ver.className = 'suave ver-contrasena'; ver.textContent = 'Mostrar';
        pass.insertAdjacentElement('afterend', ver);
        ver.addEventListener('click', () => {
            const oculta = pass.type === 'password';
            pass.type = oculta ? 'text' : 'password';
            ver.textContent = oculta ? 'Ocultar' : 'Mostrar';
        });
        form.insertAdjacentHTML('beforeend', '<p><small>Demostración: usa cualquier correo válido y una contraseña de 6 o más caracteres.</small></p>');
        const s = sesionActual();
        if (s) mostrarMensaje('mensaje-login', 'Sesión iniciada como <strong>' + esc(s.nombre) + '</strong>', false);
        form.addEventListener('submit', e => {
            e.preventDefault();
            if (!validar([['login-correo', 'correo'], ['login-contrasena', 'passLogin']])) { mostrarMensaje('mensaje-login', 'Revisa los campos marcados.', true); return; }
            cargando(boton, true, 'Entrando...');
            setTimeout(() => {
                cargando(boton, false);
                iniciarSesion($('#login-correo').value.trim());
                const nombre = sesionActual().nombre;
                mostrarMensaje('mensaje-login', 'Entraste a tu cuenta.', false);
                notificar('Bienvenido, <strong>' + esc(nombre) + '</strong>', 'ok');
                confeti('sesion', boton);
                actualizarCabecera();
                irA('index.html', 1600);
            }, 900);
        });
    }

    function iniciarRegistro() {
        const form = $('#form-registro');
        if (!form) return;
        const pass = $('#contrasena'), medidor = $('#fuerza-contrasena'), ayuda = $('#ayuda-contrasena'), boton = $('button[type="submit"]:not([form])', form);
        pass.addEventListener('input', () => {
            const v = pass.value;
            const puntos = (v.length >= 8) + /\d/.test(v) + (/[a-z]/.test(v) && /[A-Z]/.test(v)) + (/[^A-Za-z0-9]/.test(v) || v.length >= 12);
            medidor.value = v ? puntos : 0;
            ayuda.classList.remove('texto-error');
            ayuda.textContent = v ? ['Seguridad: débil', 'Seguridad: débil', 'Seguridad: media', 'Seguridad: fuerte', 'Seguridad: muy fuerte'][puntos] : ayuda.dataset.original || 'Mínimo 8 caracteres y un número';
        });
        form.addEventListener('submit', e => {
            e.preventDefault();
            let bien = validar([['nombre', 'nombre'], ['correo', 'correo'], ['contrasena', 'passNueva']]);
            const iguales = $('#confirmar').value === pass.value && pass.value !== '';
            bien = marcar('confirmar', iguales ? '' : 'Las contraseñas no coinciden') && bien;
            bien = marcar('terminos', $('#terminos').checked ? '' : 'Debes aceptar los términos y condiciones') && bien;
            if (!bien) return;
            cargando(boton, true, 'Entrando...');
            setTimeout(() => {
                cargando(boton, false);
                const correo = $('#correo').value.trim(), nombre = $('#nombre').value.trim();
                const usuarios = leer('usuarios', []).filter(u => u.correo !== correo);
                usuarios.push({ correo: correo, nombre: nombre });   // no se guarda la contraseña
                guardar('usuarios', usuarios);
                iniciarSesion(correo, nombre);
                mostrarMensaje('mensaje-registro', '¡Tu cuenta se creó con éxito!', false);
                confeti('sesion', boton);
                actualizarCabecera();
                irA('index.html', 1800);
            }, 900);
        });
    }
    function iniciarCuenta() {
        const form = $('#form-cuenta');
        if (!form) return;
        const campos = ['nombre', 'genero', 'nacimiento', 'calle', 'colonia', 'ciudad', 'estado', 'cp', 'pais'];
        const perfil = leer('perfil', {}), s = sesionActual();
        campos.forEach(c => { const el = $('#cuenta-' + c); if (el && perfil[c]) el.value = perfil[c]; });
        if (s) { $('#cuenta-correo').value = s.correo; if (!perfil.nombre) $('#cuenta-nombre').value = s.nombre; }
        if (perfil.titular) $('#tarjeta-titular').value = perfil.titular;
        if (perfil.vencimiento) $('#tarjeta-vencimiento').value = perfil.vencimiento;
        if (perfil.ultimos4) $('#tarjeta-numero').placeholder = '•••• •••• •••• ' + perfil.ultimos4;
        form.addEventListener('submit', e => {
            e.preventDefault();
            const ok = validar([['cuenta-nombre', 'requerido'], ['cuenta-cp', 'cp', true], ['tarjeta-numero', 'tarjeta', true], ['tarjeta-vencimiento', 'vencimiento', true], ['tarjeta-cvv', 'cvv', true]]);
            if (!ok) return;
            const nuevo = {};
            campos.forEach(c => { nuevo[c] = $('#cuenta-' + c).value; });
            nuevo.titular = $('#tarjeta-titular').value;
            nuevo.vencimiento = $('#tarjeta-vencimiento').value;
            const numero = $('#tarjeta-numero').value.replace(/\s/g, '');
            nuevo.ultimos4 = numero ? numero.slice(-4) : perfil.ultimos4 || '';
            guardar('perfil', nuevo);
            if (sesionActual()) iniciarSesion(sesionActual().correo, nuevo.nombre);
            actualizarCabecera();
            $('#tarjeta-numero').value = ''; $('#tarjeta-cvv').value = '';
            if (nuevo.ultimos4) $('#tarjeta-numero').placeholder = '•••• •••• •••• ' + nuevo.ultimos4;
            mostrarMensaje('mensaje-cuenta', 'Tus datos se guardaron.', false);
            notificar('Tus datos se guardaron.', 'ok');
        });
        $('#cambiar-cuenta').addEventListener('click', cerrarSesion);
        const dialogo = $('#dialogo-eliminar');
        $('#abrir-eliminar').addEventListener('click', () => dialogo.showModal());
        dialogo.addEventListener('close', () => {
            if (dialogo.returnValue !== 'confirmar') return;
            const actual = sesionActual();
            if (actual) guardar('usuarios', leer('usuarios', []).filter(u => u.correo !== actual.correo));
            cerrarSesion(); borrar('perfil');
            notificar('Tu cuenta se eliminó.', 'info');
            irA('index.html', 1200);
        });
    }

    function iniciarContacto() {
        const form = $('#form-contacto');
        if (!form) return;
        form.addEventListener('submit', e => {
            e.preventDefault();
            if (!validar([['contacto-nombre', 'requerido'], ['contacto-correo', 'correo'], ['contacto-mensaje', 'mensaje']])) return;
            mostrarMensaje('mensaje-contacto', 'Recibimos tu mensaje.', false);
            notificar('Recibimos tu mensaje.', 'ok');
            form.reset();
            $$('.correcto, .error', form).forEach(c => c.classList.remove('correcto', 'error'));
        });
    }

    
    let carrito = leer('carrito', []).filter(i => productoPorId(i.id));   // [{ id, cantidad }]

    const unidades = () => carrito.reduce((t, i) => t + i.cantidad, 0);
    const subtotal = () => carrito.reduce((t, i) => t + precioFinal(productoPorId(i.id)) * i.cantidad, 0);
    const envioEstandar = sub => (sub === 0 || sub > 1000) ? 0 : 99;
    const limitar = n => Math.max(1, Math.min(99, parseInt(n, 10) || 1));

    function guardarCarrito() {
        guardar('carrito', carrito);
        const c = $('#contador-carrito');
        if (c) c.textContent = unidades();
        dibujarCarrito();
        calcularPedido();
    }

    function agregar(id, cantidad, origen) {
        const p = productoPorId(id);
        const existente = carrito.find(i => i.id === id);
        if (existente) existente.cantidad = limitar(existente.cantidad + cantidad); else carrito.push({ id: id, cantidad: limitar(cantidad) });
        guardarCarrito();
        notificar('Agregaste ' + (cantidad > 1 ? '<span>' + cantidad + ' ×</span> ' : '') + '<strong>' + esc(p.nombre) + '</strong> al carrito', 'ok');
        confeti('pequeno', origen);
    }

    function quitar(id) {
        const p = productoPorId(id);
        carrito = carrito.filter(i => i.id !== id);
        guardarCarrito();
        notificar('Eliminaste <strong>' + esc(p.nombre) + '</strong> del carrito', 'info');
    }

    function dibujarCarrito() {
        const cuerpo = $('#carrito-lineas');
        if (!cuerpo) return;
        cuerpo.innerHTML = carrito.map(i => {
            const p = productoPorId(i.id), unitario = precioFinal(p);
            return '<tr data-id="' + p.id + '"><th scope="row"><img class="mini-carrito" src="images/' + p.imagen + '.jpg" alt="' + esc(p.nombre) + '">' + esc(p.nombre) + '</th>' +
                '<td>' + moneda(unitario) + '</td>' +
                '<td><div class="cantidad-control"><button type="button" class="menos" aria-label="Disminuir cantidad">−</button>' +
                '<input type="number" class="cantidad-linea" min="1" max="99" value="' + i.cantidad + '" aria-label="Cantidad">' +
                '<button type="button" class="mas" aria-label="Aumentar cantidad">+</button></div></td>' +
                '<td>' + moneda(unitario * i.cantidad) + '</td>' +
                '<td><button type="button" class="peligro quitar">Quitar</button></td></tr>';
        }).join('');
        const sub = subtotal(), envio = envioEstandar(sub);
        $('#carrito-vacio').hidden = carrito.length > 0;
        $('#resumen-subtotal').textContent = moneda(sub);
        $('#resumen-envio').textContent = envio === 0 && sub > 0 ? 'Gratis' : moneda(envio);
        $('#resumen-total').textContent = moneda(sub + envio);
        $('#vaciar-carrito').disabled = carrito.length === 0;
        $('button[formaction="checkout.html"]').disabled = carrito.length === 0;
    }

    function iniciarPaginaCarrito() {
        const cuerpo = $('#carrito-lineas');
        if (!cuerpo) return;
        cuerpo.addEventListener('click', e => {
            const fila = e.target.closest('tr');
            if (!fila) return;
            const item = carrito.find(i => i.id === fila.dataset.id);
            if (e.target.closest('.quitar')) quitar(fila.dataset.id);
            else if (e.target.closest('.menos') && item.cantidad > 1) { item.cantidad--; guardarCarrito(); }
            else if (e.target.closest('.mas') && item.cantidad < 99) { item.cantidad++; guardarCarrito(); }
        });
        cuerpo.addEventListener('change', e => {
            const entrada = e.target.closest('.cantidad-linea');
            if (!entrada) return;
            carrito.find(i => i.id === entrada.closest('tr').dataset.id).cantidad = limitar(entrada.value);
            guardarCarrito();
        });
        $('#vaciar-carrito').addEventListener('click', () => { carrito = []; guardarCarrito(); notificar('Vaciaste tu carrito.', 'info'); });
        dibujarCarrito();
    }


    function costoEnvio(sub) {
        const metodo = $('input[name="envio"]:checked');
        const valor = metodo ? metodo.value : 'estandar';
        return valor === 'express' ? 199 : valor === 'tienda' ? 0 : envioEstandar(sub);
    }

    function calcularPedido() {
        if (!$('#form-pedido')) return;
        const sub = subtotal(), envio = costoEnvio(sub);
        $('#resumen-subtotal').textContent = moneda(sub);
        $('#resumen-envio').textContent = envio === 0 && sub > 0 ? 'Gratis' : moneda(envio);
        $('#resumen-total').textContent = moneda(sub + envio);
    }

    function iniciarPedido() {
        const form = $('#form-pedido');
        if (!form) return;
        $('#resumen-total').closest('tr').insertAdjacentHTML('beforebegin',
            '<tr><th>Subtotal</th><td id="resumen-subtotal"></td></tr><tr><th>Envío</th><td id="resumen-envio"></td></tr>');
        const perfil = leer('perfil', {}), s = sesionActual();
        const previo = { 'pedido-nombre': perfil.nombre || (s && s.nombre), 'pedido-calle': perfil.calle, 'pedido-ciudad': perfil.ciudad, 'pedido-cp': perfil.cp, 'pago-titular': perfil.titular, 'pago-vencimiento': perfil.vencimiento };
        Object.keys(previo).forEach(id => { if (previo[id]) $('#' + id).value = previo[id]; });
        const marcarEnvio = () => $$('label.objeto-normal', form).forEach(l => l.classList.toggle('con-marco-color', l.querySelector('input').checked));
        $$('input[name="envio"]').forEach(r => r.addEventListener('change', () => { marcarEnvio(); calcularPedido(); }));
        marcarEnvio();
        calcularPedido();
        const boton = $('button[type="submit"]:not([form])', form);
        form.addEventListener('submit', e => {
            e.preventDefault();
            if (carrito.length === 0) { notificar('Tu carrito está vacío.', 'error'); return; }
            const ok = validar([['pedido-nombre', 'requerido'], ['pedido-calle', 'requerido'], ['pedido-ciudad', 'requerido'], ['pedido-cp', 'cp'], ['pedido-telefono', 'telefono'],
                ['pago-titular', 'requerido'], ['pago-numero', 'tarjeta'], ['pago-vencimiento', 'vencimiento'], ['pago-cvv', 'cvv']]);
            if (!ok) return;
            cargando(boton, true, 'Procesando pago...');
            setTimeout(() => {   // simulación del pago
                cargando(boton, false);
                $('#numero-pedido').textContent = 'BA-' + String(Math.floor(Math.random() * 9000) + 1000);
                mostrarMensaje('pedido-confirmado', '¡Pedido confirmado! Tu número de pedido es <strong>' + $('#numero-pedido').textContent + '</strong>.', false);
                $$('input, button[type="submit"]', form).forEach(el => { el.disabled = true; });
                carrito = [];
                guardarCarrito();
                notificar('¡Pedido confirmado!', 'ok');
                confeti('compra');
                $('#pedido-confirmado').scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1500);
        });
    }
    const hayHover = window.matchMedia('(hover: hover)').matches;

    function prepararTarjeta(tarjeta) {
        const p = productoPorId(tarjeta.dataset.id);
        const boton = $('.agregar', tarjeta), precio = $$('p', tarjeta).find(x => x.textContent.includes('$'));
        if (!p || !boton || !precio) return;
        const panel = document.createElement('div');
        panel.className = 'tarjeta-detalle';
        panel.innerHTML = '<p class="detalle-descripcion">' + esc(p.descripcion) + '</p><p class="detalle-precio">' + precio.innerHTML + '</p>' +
            '<div class="cantidad-control"><button type="button" class="menos" aria-label="Disminuir cantidad">−</button>' +
            '<input type="number" class="cantidad-tarjeta" min="1" max="99" value="1" aria-label="Cantidad">' +
            '<button type="button" class="mas" aria-label="Aumentar cantidad">+</button></div>';
        panel.appendChild(boton);   // el mismo botón "Agregar al carrito" pasa al panel
        tarjeta.appendChild(panel);
        if (!hayHover) tarjeta.insertAdjacentHTML('beforeend', '<span class="tarjeta-pista">Toca para ver más</span>');

        const abrir = () => { tarjeta.classList.add('tarjeta-abierta'); if (hayHover) tarjeta.classList.add('tarjeta-sobresaliente'); };
        const cerrar = () => { tarjeta.classList.remove('tarjeta-abierta', 'tarjeta-sobresaliente'); };
        if (hayHover) {
            tarjeta.addEventListener('mouseenter', abrir);
            tarjeta.addEventListener('mouseleave', () => { if (!tarjeta.contains(document.activeElement)) cerrar(); });
            tarjeta.addEventListener('focusout', e => { if (!tarjeta.contains(e.relatedTarget) && !tarjeta.matches(':hover')) cerrar(); });
        } else {
            tarjeta.addEventListener('click', e => {
                if (e.target.closest('.tarjeta-detalle')) return;
                const estaba = tarjeta.classList.contains('tarjeta-abierta');
                $$('.tarjeta-abierta').forEach(t => t.classList.remove('tarjeta-abierta'));
                if (!estaba) abrir();
            });
        }
        tarjeta.addEventListener('focusin', abrir);
        tarjeta.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
    }

    function iniciarTarjetas() {
        $$('.tarjeta[data-id]').forEach(prepararTarjeta);
        document.addEventListener('click', e => {
            
            const paso = e.target.closest('.cantidad-control .menos, .cantidad-control .mas');
            const entrada = paso && paso.parentElement.querySelector('.cantidad-tarjeta');
            if (entrada) entrada.value = limitar(Number(entrada.value) + (paso.classList.contains('mas') ? 1 : -1));
           
            const agregarBtn = e.target.closest('.agregar');
            if (agregarBtn) {
                const caja = agregarBtn.closest('[data-id]');
                const cant = caja ? $('.cantidad-tarjeta', caja) : null;
                if (caja) { agregar(caja.dataset.id, cant ? limitar(cant.value) : 1, agregarBtn); if (cant) cant.value = 1; }
            }
           
            if (!hayHover && !e.target.closest('.tarjeta')) $$('.tarjeta-abierta').forEach(t => t.classList.remove('tarjeta-abierta'));
        });
    }

    function iniciarCatalogo() {
        const cuadricula = $('#grilla-productos'), form = $('#form-filtros');
        if (!cuadricula || !form) return;
        const tarjetas = $$('.tarjeta', cuadricula);
        tarjetas.forEach((t, i) => { t.dataset.orden = i; });
        const categorias = $$('input[name="categoria"]', form), minimo = $('#precio-minimo'), maximo = $('#precio-maximo'), orden = $('#orden');
        new URLSearchParams(location.search).getAll('categoria').forEach(c => { const caja = categorias.find(x => x.value === c); if (caja) caja.checked = true; });
        const nombreVisible = t => $('h3', t).textContent;

        function aplicar() {
            const elegidas = categorias.filter(c => c.checked).map(c => c.value);
            const min = minimo.value === '' ? 0 : Number(minimo.value), max = maximo.value === '' ? Infinity : Number(maximo.value);
            let visibles = 0;
            tarjetas.forEach(t => {
                const precio = Number(t.dataset.precio);
                const coincide = (!elegidas.length || elegidas.includes(t.dataset.categoria)) && precio >= min && precio <= max;
                t.hidden = !coincide;
                if (coincide) visibles++;
            });
            const criterio = {
                'precio-asc': (a, b) => Number(a.dataset.precio) - Number(b.dataset.precio),
                'precio-desc': (a, b) => Number(b.dataset.precio) - Number(a.dataset.precio),
                'nombre': (a, b) => nombreVisible(a).localeCompare(nombreVisible(b), idioma)
            }[orden.value] || ((a, b) => a.dataset.orden - b.dataset.orden);
            tarjetas.slice().sort(criterio).forEach(t => cuadricula.appendChild(t));
            $('#cantidad-mostrada').textContent = visibles;
            $('#cantidad-total').textContent = tarjetas.length;
            $('#sin-resultados').hidden = visibles > 0;
        }

        form.addEventListener('submit', e => { e.preventDefault(); aplicar(); });
        form.addEventListener('reset', () => setTimeout(aplicar, 0));
        form.addEventListener('input', aplicar);
        orden.addEventListener('change', aplicar);
        aplicar();
    }

    function iniciarInterfaz() {

        const boton = $('#boton-cuenta'), lista = $('#lista-cuenta');
        if (boton && lista) {
            boton.addEventListener('click', e => { e.stopPropagation(); lista.classList.toggle('lista-visible'); });
            lista.addEventListener('click', e => { if (e.target.closest('button')) lista.classList.remove('lista-visible'); });
        }
 
        document.addEventListener('click', e => {
            if (lista && !e.target.closest('.menu-cuenta')) lista.classList.remove('lista-visible');
            $$('details.desplegable[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
        });
        document.addEventListener('keydown', e => {
            if (e.key !== 'Escape') return;
            if (lista) lista.classList.remove('lista-visible');
            $$('details.desplegable[open]').forEach(d => { d.open = false; });
        });
        const cerrarAviso = $('#cerrar-aviso');
        if (cerrarAviso) cerrarAviso.addEventListener('click', () => $('#barra-aviso').remove());
    }

   
    const ESTILOS = `
.sin-transicion, .sin-transicion * { transition: none !important; }
#notificaciones { position: fixed; right: 16px; bottom: 16px; z-index: 10000; display: flex; flex-direction: column; gap: 8px; max-width: min(360px, calc(100vw - 32px)); }
.notificacion { padding: 12px 16px; border: 2px solid var(--c-borde); border-left-width: 6px; border-radius: 8px; background-color: var(--c-superficie); color: var(--c-texto); box-shadow: 0 4px 14px rgba(11, 26, 20, 0.35); opacity: 0; transform: translateY(10px); transition: opacity 0.3s ease, transform 0.3s ease; }
.notificacion.visible { opacity: 1; transform: none; }
.notificacion-ok { border-left-color: var(--correcto); }
.notificacion-error { border-left-color: var(--error); }
.tarjeta[data-id] { position: relative; overflow: hidden; }
.tarjeta-detalle { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; padding: 12px 14px; background-color: var(--c-superficie); border-top: 2px solid var(--c-borde); text-align: center; opacity: 0; transform: translateY(105%); pointer-events: none; transition: transform 0.3s ease, opacity 0.25s ease; }
.tarjeta-detalle p { margin: 0 0 8px; font-size: 0.9em; }
.tarjeta-detalle .agregar { width: 100%; }
.tarjeta-abierta { z-index: 5; }
.tarjeta-abierta .tarjeta-detalle { opacity: 1; transform: none; pointer-events: auto; }
.cantidad-control { display: flex; justify-content: center; align-items: center; gap: 6px; margin-bottom: 8px; }
.cantidad-control button { width: 34px; height: 34px; padding: 0; }
.cantidad-control input { width: 60px; text-align: center; }
.tarjeta-pista { position: absolute; top: 8px; right: 8px; padding: 2px 8px; border-radius: 10px; background-color: var(--c-boton); color: var(--c-boton-texto); font-size: 0.75em; }
button.cargando { cursor: wait; opacity: 0.75; }
.ver-contrasena { margin-top: 6px; }
.mini-carrito { display: inline-block; width: 40px; height: 40px; margin: 0 8px 0 0; vertical-align: middle; object-fit: cover; }
`;
    document.addEventListener('DOMContentLoaded', () => {
        const estilo = document.createElement('style');
        estilo.textContent = ESTILOS;
        document.head.appendChild(estilo);
        cargarConfeti();
        iniciarTema();
        iniciarConfiguracion();
        iniciarInterfaz();
        iniciarLogin();
        iniciarRegistro();
        iniciarCuenta();
        iniciarContacto();
        actualizarCabecera();
        iniciarPaginaCarrito();
        iniciarPedido();
        iniciarTarjetas();
        iniciarCatalogo();
        guardarCarrito();           
        vigilarIdioma();
        establecerIdioma(prefs.idioma);
        window.addEventListener('storage', () => { carrito = leer('carrito', []).filter(i => productoPorId(i.id)); guardarCarrito(); });
    });
})();
