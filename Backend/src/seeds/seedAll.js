/**
 * Script de Seed para poblar Oficios, Usuarios, Trabajadores, Servicios, Contratos y Reseñas en MongoDB.
 * 
 * Uso:
 *   npm run seed:all o node src/seeds/seedAll.js
 */

const mongoose = require('mongoose');
const Usuario = require('../modelos/Usuario');
const Trabajador = require('../modelos/Trabajador');
const Servicio = require('../modelos/Servicio');
const Oficio = require('../modelos/Oficio');
const Contrato = require('../modelos/Contrato');
const Resenia = require('../modelos/Resenia');

const OFICIOS_SEED = [
    { titulo: 'electricista', imagenUrl: 'https://cursodeinstalador.com/wp-content/uploads/2023/11/electricista-de-confianza-1.jpg' },
    { titulo: 'plomero', imagenUrl: 'https://st2.depositphotos.com/1031551/6979/i/450/depositphotos_69797965-stock-photo-plumber-at-work.jpg' },
    { titulo: 'carpintero', imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc7TYVA-JOYcQ0wZZTjFabes-gHgaiCwR18A&s' },
    { titulo: 'pintor', imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-mpqvJX-c_bT-akQrl0zSxMdc603hx4B5jw&s' },
    { titulo: 'albañil', imagenUrl: 'https://agusgarama.com/wp-content/uploads/2022/05/las-herramientas-de-trabajo-habituales-de-un-albanil-en-san-sebastian-scaled.jpeg' },
    { titulo: 'gasista', imagenUrl: 'https://www.clarin.com/2024/05/16/24Jgdy6t6_2000x1500__1.jpg' },
    { titulo: 'techista', imagenUrl: 'https://techistayzingueria.com.ar/wp-content/uploads/2025/04/techista-gualeguaychu-entre-rios.webp' },
    { titulo: 'tecnico de pc', imagenUrl: 'https://img.magnific.com/foto-gratis/joven-tecnico-masculino-instalando-nuevos-componentes-cpu-rota-cliente-hombre-latino-que-dirige-taller-reparaciones_662251-21.jpg?semt=ais_hybrid&w=740&q=80' },
    { titulo: 'jardinero', imagenUrl: 'https://cursos.com/wp-content/uploads/2020/12/funciones-de-un-jardinero.jpg' },
    { titulo: 'herrero', imagenUrl: 'https://facoherrerianeuquen.com/wp-content/uploads/2022/03/soldadura-acero-curso-de-herrero.jpg' },
    { titulo: 'cerrajero', imagenUrl: 'https://ovacen.com/wp-content/uploads/2025/08/cerrajeros-profesionales.jpg' },
    { titulo: 'limpieza', imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD5TklTsxbnNn-l_k6UlXcEkL8KOb0dAKTFg&s' },
    { titulo: 'flete', imagenUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop' },
    { titulo: 'mecanico', imagenUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800&auto=format&fit=crop' },
    { titulo: 'tapicero', imagenUrl: 'https://www.oimsa.com/wp-content/uploads/2022/10/tapicero-muebles-oimsa.jpg' }
];

const USUARIOS_SEED = [
    { nombre: 'Juan', apellido: 'Perez', email: 'juan@cliente.com', password: '123' },
    { nombre: 'Maria', apellido: 'Gomez', email: 'maria@cliente.com', password: '123' },
    { nombre: 'Pedro', apellido: 'Alvarez', email: 'pedro@cliente.com', password: '123' },
    { nombre: 'Laura', apellido: 'Fernandez', email: 'laura@cliente.com', password: '123' },
    // NUEVOS USUARIOS @gmail.com
    { nombre: 'Facundo', apellido: 'Medina', email: 'facundo.medina@gmail.com', password: '123' },
    { nombre: 'Camila', apellido: 'Soto', email: 'camila.soto@gmail.com', password: '123' },
    { nombre: 'Tomas', apellido: 'Herrera', email: 'tomas.herrera@gmail.com', password: '123' },
    { nombre: 'Valentina', apellido: 'Castro', email: 'valentina.castro@gmail.com', password: '123' },
    { nombre: 'Nicolas', apellido: 'Aguirre', email: 'nicolas.aguirre@gmail.com', password: '123' },
    { nombre: 'Florencia', apellido: 'Molina', email: 'florencia.molina@gmail.com', password: '123' }
];

const TRABAJADORES_SEED = [
    { nombre: 'Carlos', apellido: 'Lopez', email: 'carlos@electricista.com', password: '123', oficios: ['electricista', 'tecnico de pc'] },
    { nombre: 'Ana', apellido: 'Martinez', email: 'ana@plomero.com', password: '123', oficios: ['plomero', 'gasista'] },
    { nombre: 'Luis', apellido: 'Diaz', email: 'luis@gasista.com', password: '123', oficios: ['gasista', 'plomero', 'albañil'] },
    { nombre: 'Sofia', apellido: 'Romero', email: 'sofia@carpintero.com', password: '123', oficios: ['carpintero', 'pintor'] },
    { nombre: 'Mario', apellido: 'Santos', email: 'mario@herrero.com', password: '123', oficios: ['herrero', 'techista'] },
    { nombre: 'Lucia', apellido: 'Gimenez', email: 'lucia@jardinero.com', password: '123', oficios: ['jardinero', 'limpieza'] },
    { nombre: 'Roberto', apellido: 'Gomez', email: 'roberto@flete.com', password: '123', oficios: ['flete'] },
    { nombre: 'Jorge', apellido: 'Rios', email: 'jorge@cerrajero.com', password: '123', oficios: ['cerrajero'] },
    { nombre: 'Miguel', apellido: 'Torres', email: 'miguel@mecanico.com', password: '123', oficios: ['mecanico'] },
    { nombre: 'Marta', apellido: 'Ruiz', email: 'marta@limpieza.com', password: '123', oficios: ['limpieza'] },
    { nombre: 'Diego', apellido: 'Silva', email: 'diego@albañil.com', password: '123', oficios: ['albañil', 'pintor'] },
    { nombre: 'Valeria', apellido: 'Paz', email: 'valeria@tapicero.com', password: '123', oficios: ['tapicero'] },
    // NUEVOS TRABAJADORES
    { nombre: 'Fernando', apellido: 'Peralta', email: 'fernando@pintor.com', password: '123', oficios: ['pintor', 'albañil'] },
    { nombre: 'Clara', apellido: 'Villalba', email: 'clara@tecnico.com', password: '123', oficios: ['tecnico de pc', 'electricista'] },
    { nombre: 'Hugo', apellido: 'Sosa', email: 'hugo@herrero.com', password: '123', oficios: ['herrero'] },
    { nombre: 'Patricia', apellido: 'Blanco', email: 'patricia@jardinero.com', password: '123', oficios: ['jardinero', 'limpieza'] },
    { nombre: 'Ricardo', apellido: 'Cruz', email: 'ricardo@mecanico.com', password: '123', oficios: ['mecanico', 'flete'] },
    // NUEVOS TRABAJADORES @gmail.com
    { nombre: 'Gonzalo', apellido: 'Navarro', email: 'gonzalo.navarro@gmail.com', password: '123', oficios: ['electricista', 'gasista', 'techista'] },
    { nombre: 'Agustina', apellido: 'Campos', email: 'agustina.campos@gmail.com', password: '123', oficios: ['plomero', 'gasista'] },
    { nombre: 'Matias', apellido: 'Vega', email: 'matias.vega@gmail.com', password: '123', oficios: ['carpintero', 'herrero', 'pintor'] },
    { nombre: 'Julieta', apellido: 'Rojas', email: 'julieta.rojas@gmail.com', password: '123', oficios: ['limpieza', 'jardinero'] },
    { nombre: 'Sebastian', apellido: 'Luna', email: 'sebastian.luna@gmail.com', password: '123', oficios: ['mecanico', 'cerrajero', 'flete'] },
    { nombre: 'Carolina', apellido: 'Ibarra', email: 'carolina.ibarra@gmail.com', password: '123', oficios: ['tecnico de pc', 'electricista', 'tapicero'] }
];

const seedAll = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/oficioYA');
        console.log('🟢 Conectado a MongoDB');

        // Limpiar colecciones
        await Usuario.deleteMany({});
        await Trabajador.deleteMany({});
        await Servicio.deleteMany({});
        await Oficio.deleteMany({});
        await Contrato.deleteMany({});
        await Resenia.deleteMany({});
        console.log('🗑️  Colecciones limpiadas (Oficios, Usuarios, Trabajadores, Servicios, Contratos, Reseñas)');

        // Insertar Oficios
        const oficiosInserted = await Oficio.insertMany(OFICIOS_SEED);
        console.log(`✅ ${oficiosInserted.length} Oficios insertados`);

        // Insertar usuarios
        const usersInserted = await Usuario.insertMany(USUARIOS_SEED);
        console.log(`✅ ${usersInserted.length} Usuarios insertados`);

        // Insertar trabajadores
        const workersInserted = await Trabajador.insertMany(TRABAJADORES_SEED);
        console.log(`✅ ${workersInserted.length} Trabajadores insertados`);

        // Crear servicios variados
        const SERVICIOS_SEED = [
            // Carlos (Electricista, Tecnico PC)
            { titulo: 'Reparación de cortocircuitos y tableros', oficio: 'electricista', descripcion: 'Instalaciones eléctricas completas, cableado, tableros y arreglos de cortocircuitos. Trabajo garantizado.', trabajadorId: workersInserted[0]._id.toString() },
            { titulo: 'Instalación de luminarias LED', oficio: 'electricista', descripcion: 'Cambio de iluminación tradicional a LED en hogares y comercios. Presupuestos sin cargo.', trabajadorId: workersInserted[0]._id.toString() },
            { titulo: 'Mantenimiento de computadoras', oficio: 'tecnico de pc', descripcion: 'Limpieza física y lógica, instalación de Windows, limpieza de virus. Voy a domicilio.', trabajadorId: workersInserted[0]._id.toString() },

            // Ana (Plomero, Gasista)
            { titulo: 'Destapación y arreglo de cañerías', oficio: 'plomero', descripcion: 'Destapación de cañerías, arreglo de pérdidas, instalación de griferías y reparación de termotanques.', trabajadorId: workersInserted[1]._id.toString() },
            { titulo: 'Instalación de termotanques', oficio: 'gasista', descripcion: 'Instalación de termotanques a gas y eléctricos. Firma de matrícula habilitante.', trabajadorId: workersInserted[1]._id.toString() },

            // Luis (Gasista, Plomero, Albañil)
            { titulo: 'Instalación de estufas', oficio: 'gasista', descripcion: 'Instalación de estufas, cocinas. Detección y reparación de fugas. Gasista matriculado.', trabajadorId: workersInserted[2]._id.toString() },
            { titulo: 'Arreglo de filtraciones', oficio: 'plomero', descripcion: 'Solución definitiva a filtraciones en baños y cocinas.', trabajadorId: workersInserted[2]._id.toString() },
            { titulo: 'Revoques y contrapisos', oficio: 'albañil', descripcion: 'Trabajos de albañilería en general, paredes, revoques gruesos y finos, carpetas.', trabajadorId: workersInserted[2]._id.toString() },

            // Sofia (Carpintero, Pintor)
            { titulo: 'Armado de muebles a medida', oficio: 'carpintero', descripcion: 'Muebles a medida, arreglo de puertas, ventanas, y restauración de muebles antiguos de madera.', trabajadorId: workersInserted[3]._id.toString() },
            { titulo: 'Pintura de interiores', oficio: 'pintor', descripcion: 'Pintura látex en paredes interiores, enduido, lijado y terminaciones de primera calidad.', trabajadorId: workersInserted[3]._id.toString() },

            // Mario (Herrero, Techista)
            { titulo: 'Rejas para ventanas', oficio: 'herrero', descripcion: 'Diseño e instalación de rejas de seguridad para ventanas y puertas. Soldaduras especiales.', trabajadorId: workersInserted[4]._id.toString() },
            { titulo: 'Reparación de techos de chapa', oficio: 'techista', descripcion: 'Cambio de chapas, sellado de zinguería y solución a goteras persistentes.', trabajadorId: workersInserted[4]._id.toString() },

            // Lucia (Jardinero, Limpieza)
            { titulo: 'Mantenimiento de jardines', oficio: 'jardinero', descripcion: 'Corte de pasto, poda de cercos, diseño de jardines y control de plagas.', trabajadorId: workersInserted[5]._id.toString() },
            { titulo: 'Limpieza post-obra', oficio: 'limpieza', descripcion: 'Servicio de limpieza profunda para casas recién construidas o remodeladas.', trabajadorId: workersInserted[5]._id.toString() },

            // Fernando (NUEVO)
            { titulo: 'Pintura exterior e interior', oficio: 'pintor', descripcion: 'Pintura general de casas y departamentos.', trabajadorId: workersInserted[12]._id.toString() },
            { titulo: 'Colocación de cerámicos', oficio: 'albañil', descripcion: 'Colocación de pisos y revestimientos cerámicos y porcelanatos.', trabajadorId: workersInserted[12]._id.toString() },
            
            // Clara (NUEVO)
            { titulo: 'Armado de PC Gamer', oficio: 'tecnico de pc', descripcion: 'Asesoramiento, ensamble y configuración de PC.', trabajadorId: workersInserted[13]._id.toString() },

            // Hugo (NUEVO)
            { titulo: 'Soldaduras a domicilio', oficio: 'herrero', descripcion: 'Reparación de rejas, portones y estructuras metálicas.', trabajadorId: workersInserted[14]._id.toString() },

            // Patricia (NUEVO)
            { titulo: 'Poda en altura', oficio: 'jardinero', descripcion: 'Servicio de poda y mantenimiento de árboles.', trabajadorId: workersInserted[15]._id.toString() },

            // Ricardo (NUEVO)
            { titulo: 'Fletes y auxilio mecánico', oficio: 'mecanico', descripcion: 'Traslado de vehículos y auxilio ligero en ruta.', trabajadorId: workersInserted[16]._id.toString() },

            // Roberto (6) - Flete
            { titulo: 'Mudanzas completas', oficio: 'flete', descripcion: 'Flete con peones, embalaje, carga y descarga. Camioneta cubierta.', trabajadorId: workersInserted[6]._id.toString() },
            { titulo: 'Envío de electrodomésticos', oficio: 'flete', descripcion: 'Retiro y entrega de heladeras, lavarropas, cocinas. Cuidamos tus cosas.', trabajadorId: workersInserted[6]._id.toString() },

            // Jorge (7) - Cerrajero
            { titulo: 'Apertura de puertas', oficio: 'cerrajero', descripcion: 'Apertura de puertas blindadas y convencionales sin daño. Servicio 24hs.', trabajadorId: workersInserted[7]._id.toString() },
            { titulo: 'Cambio de cerraduras', oficio: 'cerrajero', descripcion: 'Instalación de cerraduras de seguridad, trabex y multipunto.', trabajadorId: workersInserted[7]._id.toString() },

            // Miguel (8) - Mecanico
            { titulo: 'Service completo', oficio: 'mecanico', descripcion: 'Cambio de aceite, filtros, bujías y revisión general del motor.', trabajadorId: workersInserted[8]._id.toString() },
            { titulo: 'Frenos y suspensión', oficio: 'mecanico', descripcion: 'Cambio de pastillas, discos, amortiguadores y tren delantero.', trabajadorId: workersInserted[8]._id.toString() },

            // Marta (9) - Limpieza
            { titulo: 'Limpieza de oficinas', oficio: 'limpieza', descripcion: 'Servicio de limpieza diario o semanal para oficinas y consultorios.', trabajadorId: workersInserted[9]._id.toString() },

            // Diego (10) - Albañil, Pintor
            { titulo: 'Construcción de paredes', oficio: 'albañil', descripcion: 'Levantamiento de paredes de ladrillo, bloques y durlock.', trabajadorId: workersInserted[10]._id.toString() },
            { titulo: 'Pintura de fachadas', oficio: 'pintor', descripcion: 'Pintura exterior con productos impermeabilizantes y alta durabilidad.', trabajadorId: workersInserted[10]._id.toString() },

            // Valeria (11) - Tapicero
            { titulo: 'Retapizado de sillones', oficio: 'tapicero', descripcion: 'Retapizado completo de sillones, sillas y banquetas con telas a elección.', trabajadorId: workersInserted[11]._id.toString() },

            // --- NUEVOS TRABAJADORES @gmail.com ---

            // Gonzalo (17) - Electricista, Gasista, Techista
            { titulo: 'Instalación eléctrica domiciliaria', oficio: 'electricista', descripcion: 'Instalación completa desde tablero a bocas de luz. Trabajo con materiales de primera.', trabajadorId: workersInserted[17]._id.toString() },
            { titulo: 'Conexión de gas natural', oficio: 'gasista', descripcion: 'Alta y baja de medidores, tendido de cañerías internas. Gasista matriculado.', trabajadorId: workersInserted[17]._id.toString() },
            { titulo: 'Colocación de techos nuevos', oficio: 'techista', descripcion: 'Techos de chapa, tejas y membrana. Presupuesto sin cargo.', trabajadorId: workersInserted[17]._id.toString() },

            // Agustina (18) - Plomero, Gasista
            { titulo: 'Reparación de calefones', oficio: 'gasista', descripcion: 'Service y reparación de calefones a gas. Repuestos originales.', trabajadorId: workersInserted[18]._id.toString() },
            { titulo: 'Instalación de baños completos', oficio: 'plomero', descripcion: 'Conexión de sanitarios, grifería, bañeras e hidromasajes.', trabajadorId: workersInserted[18]._id.toString() },

            // Matias (19) - Carpintero, Herrero, Pintor
            { titulo: 'Puertas y ventanas de madera', oficio: 'carpintero', descripcion: 'Fabricación e instalación de aberturas de madera maciza. Diseños personalizados.', trabajadorId: workersInserted[19]._id.toString() },
            { titulo: 'Portones corredizos', oficio: 'herrero', descripcion: 'Fabricación de portones de hierro y chapa, corredizos o batientes.', trabajadorId: workersInserted[19]._id.toString() },
            { titulo: 'Alisado y pintura de paredes', oficio: 'pintor', descripcion: 'Preparación de superficies, enduido plástico y pintura de terminación premium.', trabajadorId: workersInserted[19]._id.toString() },

            // Julieta (20) - Limpieza, Jardinero
            { titulo: 'Limpieza profunda de hogares', oficio: 'limpieza', descripcion: 'Limpieza general, desinfección, vidrios y alfombras. Productos incluidos.', trabajadorId: workersInserted[20]._id.toString() },
            { titulo: 'Diseño de parques y jardines', oficio: 'jardinero', descripcion: 'Diseño paisajístico, plantación y sistema de riego automático.', trabajadorId: workersInserted[20]._id.toString() },

            // Sebastian (21) - Mecanico, Cerrajero, Flete
            { titulo: 'Diagnóstico electrónico automotor', oficio: 'mecanico', descripcion: 'Scanner OBD2, diagnóstico de fallas electrónicas y mecánicas.', trabajadorId: workersInserted[21]._id.toString() },
            { titulo: 'Cerrajería automotor', oficio: 'cerrajero', descripcion: 'Copia de llaves codificadas, apertura de autos y programación de controles.', trabajadorId: workersInserted[21]._id.toString() },
            { titulo: 'Flete con grúa', oficio: 'flete', descripcion: 'Servicio de grúa para traslado de vehículos. Cobertura GBA y CABA.', trabajadorId: workersInserted[21]._id.toString() },

            // Carolina (22) - Tecnico de PC, Electricista, Tapicero
            { titulo: 'Reparación de notebooks', oficio: 'tecnico de pc', descripcion: 'Cambio de pantallas, teclados, carga de sistemas y recuperación de datos.', trabajadorId: workersInserted[22]._id.toString() },
            { titulo: 'Cableado estructurado y redes', oficio: 'electricista', descripcion: 'Instalación de puntos de red, racks, y configuración de routers y switches.', trabajadorId: workersInserted[22]._id.toString() },
            { titulo: 'Tapizado de sillas de oficina', oficio: 'tapicero', descripcion: 'Retapizado de sillas ergonómicas y de escritorio con telas premium.', trabajadorId: workersInserted[22]._id.toString() },
        ];

        const servicesInserted = await Servicio.insertMany(SERVICIOS_SEED);
        console.log(`✅ ${servicesInserted.length} Servicios insertados`);

        // Crear Contratos
        const CONTRATOS_SEED = [
            // Carlos (0)
            { usuarioId: usersInserted[0]._id.toString(), trabajadorId: workersInserted[0]._id.toString(), servicioTitulo: 'Reparación de cortocircuitos y tableros', titulo: 'Arreglar tablero', descripcion: 'Se cortó la luz en media casa', telefono: '1122334455', ubicacion: 'CABA', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10) },
            { usuarioId: usersInserted[1]._id.toString(), trabajadorId: workersInserted[0]._id.toString(), servicioTitulo: 'Instalación de luminarias LED', titulo: 'Cambiar luces local', descripcion: 'Tengo 10 dicroicas para cambiar a led', telefono: '1122334455', ubicacion: 'CABA', estado: 'pendiente', fechaCreacion: new Date() },
            
            // Ana (1)
            { usuarioId: usersInserted[2]._id.toString(), trabajadorId: workersInserted[1]._id.toString(), servicioTitulo: 'Destapación y arreglo de cañerías', titulo: 'Destapar bacha', descripcion: 'La bacha de la cocina está tapada hace dos días', telefono: '1122334455', ubicacion: 'Quilmes', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5) },
            { usuarioId: usersInserted[3]._id.toString(), trabajadorId: workersInserted[1]._id.toString(), servicioTitulo: 'Instalación de termotanques', titulo: 'Instalar termo Rheem', descripcion: 'Compré uno nuevo y necesito sacarlo e instalar', telefono: '1122334455', ubicacion: 'Avellaneda', estado: 'rechazado', fechaCreacion: new Date() },
            
            // Sofia (3)
            { usuarioId: usersInserted[0]._id.toString(), trabajadorId: workersInserted[3]._id.toString(), servicioTitulo: 'Armado de muebles a medida', titulo: 'Armar ropero', descripcion: 'Es un ropero de pino grande', telefono: '1122334455', ubicacion: 'CABA', estado: 'revision', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2) },
            
            // Fernando (12)
            { usuarioId: usersInserted[1]._id.toString(), trabajadorId: workersInserted[12]._id.toString(), servicioTitulo: 'Pintura exterior e interior', titulo: 'Pintar living', descripcion: 'Paredes y techo de living de 4x4', telefono: '1122334455', ubicacion: 'Lanus', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30) },
            
            // Clara (13)
            { usuarioId: usersInserted[2]._id.toString(), trabajadorId: workersInserted[13]._id.toString(), servicioTitulo: 'Armado de PC Gamer', titulo: 'Armar PC nueva', descripcion: 'Tengo los componentes en caja', telefono: '1122334455', ubicacion: 'CABA', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60) },
            
            // Hugo (14)
            { usuarioId: usersInserted[3]._id.toString(), trabajadorId: workersInserted[14]._id.toString(), servicioTitulo: 'Soldaduras a domicilio', titulo: 'Soldar reja', descripcion: 'Se desoldó una bisagra', telefono: '1122334455', ubicacion: 'CABA', estado: 'pendiente', fechaCreacion: new Date() },

            // --- NUEVOS CONTRATOS con usuarios @gmail.com ---

            // Facundo (user 4) -> Gonzalo (17) Electricista
            { usuarioId: usersInserted[4]._id.toString(), trabajadorId: workersInserted[17]._id.toString(), servicioTitulo: 'Instalación eléctrica domiciliaria', titulo: 'Hacer instalación eléctrica', descripcion: 'Casa nueva, necesito toda la instalación desde cero', telefono: '1155667788', ubicacion: 'Moreno', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20) },

            // Camila (user 5) -> Agustina (18) Plomero
            { usuarioId: usersInserted[5]._id.toString(), trabajadorId: workersInserted[18]._id.toString(), servicioTitulo: 'Instalación de baños completos', titulo: 'Renovar baño', descripcion: 'Quiero cambiar todo el baño, sanitarios y grifería', telefono: '1144556677', ubicacion: 'San Justo', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15) },

            // Tomas (user 6) -> Matias (19) Carpintero
            { usuarioId: usersInserted[6]._id.toString(), trabajadorId: workersInserted[19]._id.toString(), servicioTitulo: 'Puertas y ventanas de madera', titulo: 'Hacer puerta principal', descripcion: 'Puerta de entrada de madera maciza con vidrio', telefono: '1133445566', ubicacion: 'Merlo', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45) },

            // Valentina (user 7) -> Julieta (20) Limpieza
            { usuarioId: usersInserted[7]._id.toString(), trabajadorId: workersInserted[20]._id.toString(), servicioTitulo: 'Limpieza profunda de hogares', titulo: 'Limpieza mudanza', descripcion: 'Me mudo y necesito dejar el depto impecable', telefono: '1166778899', ubicacion: 'Palermo', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7) },

            // Nicolas (user 8) -> Sebastian (21) Mecanico
            { usuarioId: usersInserted[8]._id.toString(), trabajadorId: workersInserted[21]._id.toString(), servicioTitulo: 'Diagnóstico electrónico automotor', titulo: 'Revisar auto', descripcion: 'El auto tira check engine y no sé qué es', telefono: '1177889900', ubicacion: 'Lomas de Zamora', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12) },

            // Florencia (user 9) -> Carolina (22) Tecnico PC
            { usuarioId: usersInserted[9]._id.toString(), trabajadorId: workersInserted[22]._id.toString(), servicioTitulo: 'Reparación de notebooks', titulo: 'Arreglar notebook', descripcion: 'La pantalla está rota y necesito cambiarla', telefono: '1199001122', ubicacion: 'Belgrano', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 25) },

            // Facundo (user 4) -> Roberto (6) Flete
            { usuarioId: usersInserted[4]._id.toString(), trabajadorId: workersInserted[6]._id.toString(), servicioTitulo: 'Mudanzas completas', titulo: 'Mudanza completa', descripcion: 'Mudarme de Moreno a CABA, depto 2 ambientes', telefono: '1155667788', ubicacion: 'Moreno', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 35) },

            // Camila (user 5) -> Jorge (7) Cerrajero
            { usuarioId: usersInserted[5]._id.toString(), trabajadorId: workersInserted[7]._id.toString(), servicioTitulo: 'Apertura de puertas', titulo: 'Me quedé afuera', descripcion: 'Perdí las llaves y no puedo entrar a mi casa', telefono: '1144556677', ubicacion: 'San Justo', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3) },

            // Tomas (user 6) -> Miguel (8) Mecanico
            { usuarioId: usersInserted[6]._id.toString(), trabajadorId: workersInserted[8]._id.toString(), servicioTitulo: 'Service completo', titulo: 'Service 10000km', descripcion: 'Cambio de aceite y filtros, auto con 10000km', telefono: '1133445566', ubicacion: 'Merlo', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40) },

            // Valentina (user 7) -> Diego (10) Albañil
            { usuarioId: usersInserted[7]._id.toString(), trabajadorId: workersInserted[10]._id.toString(), servicioTitulo: 'Construcción de paredes', titulo: 'Dividir ambiente', descripcion: 'Necesito levantar una pared de durlock para dividir un ambiente grande', telefono: '1166778899', ubicacion: 'Palermo', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 50) },

            // Nicolas (user 8) -> Valeria (11) Tapicero
            { usuarioId: usersInserted[8]._id.toString(), trabajadorId: workersInserted[11]._id.toString(), servicioTitulo: 'Retapizado de sillones', titulo: 'Retapizar sillón', descripcion: 'Sillón de 3 cuerpos, quiero cambiar la tela por eco cuero', telefono: '1177889900', ubicacion: 'Lomas de Zamora', estado: 'aceptado', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18) },

            // Florencia (user 9) -> Marta (9) Limpieza
            { usuarioId: usersInserted[9]._id.toString(), trabajadorId: workersInserted[9]._id.toString(), servicioTitulo: 'Limpieza de oficinas', titulo: 'Limpiar consultorio', descripcion: 'Consultorio odontológico, 2 veces por semana', telefono: '1199001122', ubicacion: 'Belgrano', estado: 'revision', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1) },

            // Contratos pendientes adicionales
            // Facundo (user 4) -> Matias (19) Herrero
            { usuarioId: usersInserted[4]._id.toString(), trabajadorId: workersInserted[19]._id.toString(), servicioTitulo: 'Portones corredizos', titulo: 'Hacer portón', descripcion: 'Portón corredizo para garage de 3 metros', telefono: '1155667788', ubicacion: 'Moreno', estado: 'pendiente', fechaCreacion: new Date() },

            // Camila (user 5) -> Gonzalo (17) Gasista
            { usuarioId: usersInserted[5]._id.toString(), trabajadorId: workersInserted[17]._id.toString(), servicioTitulo: 'Conexión de gas natural', titulo: 'Conectar gas', descripcion: 'Necesito hacer la conexión de gas natural en casa nueva', telefono: '1144556677', ubicacion: 'San Justo', estado: 'pendiente', fechaCreacion: new Date() }
        ];

        const contratosInserted = await Contrato.insertMany(CONTRATOS_SEED);
        console.log(`✅ ${contratosInserted.length} Contratos insertados`);

        // Crear Reseñas (sólo para contratos aceptados)
        const RESENIAS_SEED = [
            // Carlos (Contrato 0)
            { contratoId: contratosInserted[0]._id.toString(), trabajadorId: workersInserted[0]._id.toString(), usuarioId: usersInserted[0]._id.toString(), puntaje: 5, descripcion: 'Carlos vino puntual y arregló el tablero súper rápido. Muy amable y profesional, explicó todo lo que hizo. Lo recomiendo 100%.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8) },
            
            // Ana (Contrato 2)
            { contratoId: contratosInserted[2]._id.toString(), trabajadorId: workersInserted[1]._id.toString(), usuarioId: usersInserted[2]._id.toString(), puntaje: 4, descripcion: 'Destapó la bacha perfecto. Cobró lo acordado. La única crítica es que llegó unos minutos tarde, pero el trabajo excelente.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4) },
            
            // Fernando (Contrato 5)
            { contratoId: contratosInserted[5]._id.toString(), trabajadorId: workersInserted[12]._id.toString(), usuarioId: usersInserted[1]._id.toString(), puntaje: 5, descripcion: 'El living quedó hermoso, súper prolijo y no manchó nada el piso. Fernando es un crack.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 28) },
            
            // Clara (Contrato 6)
            { contratoId: contratosInserted[6]._id.toString(), trabajadorId: workersInserted[13]._id.toString(), usuarioId: usersInserted[2]._id.toString(), puntaje: 5, descripcion: 'Me armó la PC en un par de horas, instaló Windows y todo quedó volando. Excelente predisposición.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 55) },

            // --- NUEVAS RESEÑAS ---

            // Gonzalo - Contrato 8 (Facundo -> Gonzalo electricista)
            { contratoId: contratosInserted[8]._id.toString(), trabajadorId: workersInserted[17]._id.toString(), usuarioId: usersInserted[4]._id.toString(), puntaje: 5, descripcion: 'Gonzalo hizo toda la instalación eléctrica de mi casa nueva. Impecable, todo a norma y con materiales de primera. Muy recomendable.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18) },

            // Agustina - Contrato 9 (Camila -> Agustina plomero)
            { contratoId: contratosInserted[9]._id.toString(), trabajadorId: workersInserted[18]._id.toString(), usuarioId: usersInserted[5]._id.toString(), puntaje: 4, descripcion: 'Agustina renovó todo el baño, quedó divino. Tardó un poco más de lo estimado pero el resultado valió la pena. Muy prolija.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12) },

            // Matias - Contrato 10 (Tomas -> Matias carpintero)
            { contratoId: contratosInserted[10]._id.toString(), trabajadorId: workersInserted[19]._id.toString(), usuarioId: usersInserted[6]._id.toString(), puntaje: 5, descripcion: 'La puerta que hizo Matías es una obra de arte. Madera maciza, terminación perfecta. Todos me preguntan dónde la mandé a hacer.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40) },

            // Julieta - Contrato 11 (Valentina -> Julieta limpieza)
            { contratoId: contratosInserted[11]._id.toString(), trabajadorId: workersInserted[20]._id.toString(), usuarioId: usersInserted[7]._id.toString(), puntaje: 5, descripcion: 'Julieta dejó el departamento brillando. Se nota que es muy detallista y responsable. Lo recomiendo sin dudas para mudanzas.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5) },

            // Sebastian - Contrato 12 (Nicolas -> Sebastian mecanico)
            { contratoId: contratosInserted[12]._id.toString(), trabajadorId: workersInserted[21]._id.toString(), usuarioId: usersInserted[8]._id.toString(), puntaje: 4, descripcion: 'Sebastián encontró la falla al toque con el scanner. Resultó ser un sensor de oxígeno. Buen precio y rápido. Volvería a llamarlo.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10) },

            // Carolina - Contrato 13 (Florencia -> Carolina tecnico)
            { contratoId: contratosInserted[13]._id.toString(), trabajadorId: workersInserted[22]._id.toString(), usuarioId: usersInserted[9]._id.toString(), puntaje: 5, descripcion: 'Carolina me cambió la pantalla de la notebook en el día. Además me recuperó archivos que creía perdidos. Genia total.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 22) },

            // Roberto - Contrato 14 (Facundo -> Roberto flete)
            { contratoId: contratosInserted[14]._id.toString(), trabajadorId: workersInserted[6]._id.toString(), usuarioId: usersInserted[4]._id.toString(), puntaje: 3, descripcion: 'El flete estuvo bien pero llegaron un poco tarde y faltó un peón. Igual las cosas llegaron todas en buen estado.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 32) },

            // Jorge - Contrato 15 (Camila -> Jorge cerrajero)
            { contratoId: contratosInserted[15]._id.toString(), trabajadorId: workersInserted[7]._id.toString(), usuarioId: usersInserted[5]._id.toString(), puntaje: 5, descripcion: 'Jorge vino en 20 minutos a las 11 de la noche y abrió la puerta sin romper nada. Un genio, servicio impecable.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2) },

            // Miguel - Contrato 16 (Tomas -> Miguel mecanico)
            { contratoId: contratosInserted[16]._id.toString(), trabajadorId: workersInserted[8]._id.toString(), usuarioId: usersInserted[6]._id.toString(), puntaje: 4, descripcion: 'Buen service, Miguel fue honesto con lo que había que cambiar y lo que podía esperar. Precios justos y trabajo limpio.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 38) },

            // Diego - Contrato 17 (Valentina -> Diego albañil)
            { contratoId: contratosInserted[17]._id.toString(), trabajadorId: workersInserted[10]._id.toString(), usuarioId: usersInserted[7]._id.toString(), puntaje: 5, descripcion: 'Diego levantó la pared de durlock perfecta, bien nivelada y terminada. Limpió todo antes de irse. Excelente profesional.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 47) },

            // Valeria - Contrato 18 (Nicolas -> Valeria tapicero)
            { contratoId: contratosInserted[18]._id.toString(), trabajadorId: workersInserted[11]._id.toString(), usuarioId: usersInserted[8]._id.toString(), puntaje: 5, descripcion: 'El sillón quedó como nuevo con el eco cuero. Valeria tiene muy buen gusto para recomendar telas y colores. Trabajo de primera.', fechaCreacion: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15) }
        ];

        const reseniasInserted = await Resenia.insertMany(RESENIAS_SEED);
        console.log(`✅ ${reseniasInserted.length} Reseñas insertadas`);

    } catch (error) {
        console.error('❌ Error en el seed:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('🔴 Desconectado de MongoDB');
        process.exit(0);
    }
};

seedAll();
