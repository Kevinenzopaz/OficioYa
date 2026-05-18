/**
 * Script de Seed para poblar Oficios, Usuarios, Trabajadores y Servicios en MongoDB.
 * 
 * Uso:
 *   npm run seed:all o node src/seeds/seedAll.js
 * 
 * Este script conecta a la DB, limpia las colecciones e inserta 
 * gran cantidad de datos de prueba coherentes para probar la app.
 */

const mongoose = require('mongoose');
const Usuario = require('../modelos/Usuario');
const Trabajador = require('../modelos/Trabajador');
const Servicio = require('../modelos/Servicio');
const Oficio = require('../modelos/Oficio');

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
    { nombre: 'Laura', apellido: 'Fernandez', email: 'laura@cliente.com', password: '123' }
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
    { nombre: 'Valeria', apellido: 'Paz', email: 'valeria@tapicero.com', password: '123', oficios: ['tapicero'] }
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
        console.log('🗑️  Colecciones limpiadas (Oficios, Usuarios, Trabajadores, Servicios)');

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

            // Roberto (Flete)
            { titulo: 'Mudanzas chicas y fletes', oficio: 'flete', descripcion: 'Fletes y mini mudanzas en toda la capital y GBA. Camioneta espaciosa y peones opcionales.', trabajadorId: workersInserted[6]._id.toString() },

            // Jorge (Cerrajero)
            { titulo: 'Apertura de puertas 24hs', oficio: 'cerrajero', descripcion: 'Servicio de cerrajería de urgencia las 24 horas. Trabajos sin romper.', trabajadorId: workersInserted[7]._id.toString() },
            { titulo: 'Cambio de combinaciones', oficio: 'cerrajero', descripcion: 'Cambio de combinaciones y tambores para puertas de seguridad.', trabajadorId: workersInserted[7]._id.toString() },

            // Miguel (Mecanico)
            { titulo: 'Mecánica ligera a domicilio', oficio: 'mecanico', descripcion: 'Cambio de aceite, filtros, pastillas de freno, revisión general para VTV. Voy a tu casa.', trabajadorId: workersInserted[8]._id.toString() },

            // Marta (Limpieza)
            { titulo: 'Limpieza de oficinas', oficio: 'limpieza', descripcion: 'Servicio de limpieza recurrente para oficinas y locales comerciales.', trabajadorId: workersInserted[9]._id.toString() },

            // Diego (Albañil, Pintor)
            { titulo: 'Construcción de parrillas', oficio: 'albañil', descripcion: 'Armado de parrillas a medida con ladrillo a la vista y tejados.', trabajadorId: workersInserted[10]._id.toString() },
            { titulo: 'Pintura exterior e impermeabilización', oficio: 'pintor', descripcion: 'Trabajos de altura, impermeabilización de frentes y pintura exterior.', trabajadorId: workersInserted[10]._id.toString() },

            // Valeria (Tapicero)
            { titulo: 'Tapizado de sillas y sillones', oficio: 'tapicero', descripcion: 'Renovamos tus muebles con las mejores telas. Presupuestos por WhatsApp con foto.', trabajadorId: workersInserted[11]._id.toString() }
        ];

        const servicesInserted = await Servicio.insertMany(SERVICIOS_SEED);
        console.log(`✅ ${servicesInserted.length} Servicios insertados`);

    } catch (error) {
        console.error('❌ Error en el seed:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('🔴 Desconectado de MongoDB');
        process.exit(0);
    }
};

seedAll();
