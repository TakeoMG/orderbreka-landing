/**
 * Orderbreka POS - Landing Page & Manual de Usuario Interactivo
 * JavaScript modular, reactivo, sin dependencias externas.
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. Catálogo Completo de Módulos para el Workspace del Manual de Usuario
     ========================================================================== */
  const manualModules = [
    {
      id: 'acceso',
      num: '01',
      title: 'Acceso y Cuentas',
      shortDesc: 'Inicio de sesión, registro con verificación por email y recuperación de clave.',
      fullDesc: 'Control de acceso seguro para todo el personal. Flujo riguroso: registro con correo, usuario y contraseña → verificación obligatoria mediante enlace enviado al correo → la cuenta queda inactiva hasta que un Administrador le asigna su rol operativo y la activa desde el panel de Usuarios.',
      roles: ['admin', 'cajero', 'mesero', 'cocina'],
      roleBadges: [
        { label: 'Todos los roles', color: 'bg-stone-100 text-stone-700 border-stone-200' }
      ],
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>`,
      devices: {
        desktop: {
          label: 'Escritorio POS',
          steps: [
            {
              num: 1,
              title: 'Inicio de Sesión Seguro',
              desc: 'Ingresa tu nombre de usuario y contraseña asignada. Marca "Mantener sesión iniciada" para evitar tener que volver a autenticarte durante la jornada laboral.',
              img: 'assets/pos-screenshot.png',
              caption: 'Pantalla de acceso estilo ticket térmico con persistencia de sesión opcional.'
            },
            {
              num: 2,
              title: 'Registro de Nuevo Personal con Verificación',
              desc: 'En el enlace "Regístrate aquí", el colaborador ingresa su correo electrónico, nombre de usuario y contraseña. El sistema envía automáticamente un enlace de verificación obligatorio a su correo para comprobar su identidad.',
              img: 'assets/pos-screenshot.png',
              caption: 'Formulario de registro con validación obligatoria de correo electrónico.'
            },
            {
              num: 3,
              title: 'Activación Obligatoria por Administrador',
              desc: 'Una vez verificado el correo, la cuenta permanece INACTIVA por seguridad. Ningún colaborador puede ingresar al sistema hasta que un Administrador ingrese al módulo de Usuarios, le asigne su rol operativo (Cajero, Mesero o Cocina) y active su perfil.',
              img: 'assets/pos-screenshot_8.png',
              caption: 'Panel administrativo de activación de personal y asignación de rol.'
            },
            {
              num: 4,
              title: 'Recuperación de Contraseña por Correo',
              desc: 'Si un empleado olvida su clave, pulsa "¿Olvidaste tu contraseña?" e introduce su correo registrado. Recibirá al instante un enlace seguro de restablecimiento para crear una nueva clave.',
              img: 'assets/pos-screenshot.png',
              caption: 'Recuperación autoservicio de contraseña mediante enlace al correo electrónico.'
            }
          ]
        }
      }
    },
    {
      id: 'menu',
      num: '02',
      title: 'Menú y Categorías',
      shortDesc: 'Gestión de categorías, creación de platos, edición de tarifas y disponibilidad.',
      fullDesc: 'Diseña y mantén al día la carta de tu restaurante. Crea, edita y organiza categorías de productos, ajusta tarifas en segundos y añade platos con actualización instantánea en los dispositivos de todos los meseros.',
      roles: ['admin'],
      roleBadges: [
        { label: 'Solo Administrador', color: 'bg-rose-50 text-[#FF5A5F] border-rose-200' }
      ],
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
      devices: {
        desktop: {
          label: 'Escritorio POS',
          steps: [
            {
              num: 1,
              title: 'Gestión Completa de Categorías',
              desc: 'Pulsa el botón "Gestionar categorías" para crear, renombrar o eliminar secciones de la carta (ej. Entradas, Platos Fuertes, Cortes, Bebidas, Postres). Las categorías ordenan el comandero para una atención veloz.',
              img: 'assets/pos-screenshot_9.png',
              caption: 'Panel de categorías con creación, edición de nombres y eliminación en 1 clic.'
            },
            {
              num: 2,
              title: 'Creación y Edición de Platos',
              desc: 'Con el botón "+ Nuevo plato", asigna el nombre, selecciona la categoría correspondiente, fija el precio de venta e ingresa una fotografía o descripción del plato.',
              img: 'assets/pos-screenshot_9.png',
              caption: 'Formulario de alta de platos con precio unitario y categoría asignada.'
            },
            {
              num: 3,
              title: 'Actualización Rápida de Precios',
              desc: 'Haz clic en el ícono del lápiz junto a cualquier plato para modificar su tarifa en segundos. Los cambios se sincronizan en vivo sin necesidad de recargar la aplicación en ningún dispositivo.',
              img: 'assets/pos-screenshot_9.png',
              caption: 'Edición inmediata de precios y tarifas sin interrupción del servicio.'
            }
          ]
        }
      }
    },
    {
      id: 'mesas',
      num: '03',
      title: 'Mesas y Salón',
      shortDesc: 'Control gráfico del salón, disponibilidad en tiempo real y consumo acumulado.',
      fullDesc: 'Visualiza la ocupación de todo el salón en un solo vistazo. El semáforo visual muestra con exactitud qué mesas están libres, cuáles tienen comandas en preparación y cuáles están listas para servir.',
      roles: ['admin', 'cajero', 'mesero'],
      roleBadges: [
        { label: 'Mesero', color: 'bg-blue-50 text-[#3366CC] border-blue-200' },
        { label: 'Cajero', color: 'bg-emerald-50 text-[#1E8F5B] border-emerald-200' },
        { label: 'Admin', color: 'bg-rose-50 text-[#FF5A5F] border-rose-200' }
      ],
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>`,
      devices: {
        desktop: {
          label: 'Escritorio POS',
          steps: [
            {
              num: 1,
              title: 'Semáforo Visual del Salón',
              desc: 'Identifica los estados con colores claros: Verde ("Libre", disponible para sentar clientes), Amarillo ("En cocina", platos en preparación) y Azul ("Listo", servido a mesa). Cada tarjeta refleja el saldo de consumo.',
              img: 'assets/pos-screenshot_10.png',
              caption: 'Cuadrícula del salón con estado de cada mesa, tiempo de ocupación y saldo acumulado.'
            },
            {
              num: 2,
              title: 'Abrir Comanda con un Clic',
              desc: 'Haz clic en "Ir a Pedido →" sobre cualquier mesa para abrir su carrito de consumo y registrar nuevas adiciones o pedir la cuenta.',
              img: 'assets/pos-screenshot_10.png',
              caption: 'Acceso directo a la orden activa de la mesa seleccionada.'
            },
            {
              num: 3,
              title: 'Configuración y Creación de Mesas',
              desc: 'El administrador puede agregar nuevas mesas con el botón "+ Nueva mesa", asignando números según la distribución real (Salón principal, Terraza, Barra).',
              img: 'assets/pos-screenshot_10.png',
              caption: 'Administración del plano de mesas y zonas del restaurante.'
            }
          ]
        },
        mobile: {
          label: 'App Móvil',
          steps: [
            {
              num: 1,
              title: 'Disponibilidad Táctil en Celular',
              desc: 'Los meseros revisan en su propio teléfono la disponibilidad de mesas antes de sentar comensales, optimizando la rotación del salón en horas de alta demanda.',
              img: 'assets/WhatsApp Image 2026-11-23 at 3.56.31 PM.jpeg',
              caption: 'Mapa de mesas táctil optimizado para smartphones y tablets.'
            }
          ]
        }
      }
    },
    {
      id: 'pedidos',
      num: '04',
      title: 'Toma de Pedidos',
      shortDesc: 'Comandero táctil para salón, pedidos para llevar y domicilios con dirección.',
      fullDesc: 'La herramienta central de atención al cliente. Toma pedidos a la velocidad de la luz, selecciona modificadores culinarios con un toque y despacha a cocina sin errores de caligrafía.',
      roles: ['mesero', 'cajero', 'admin'],
      roleBadges: [
        { label: 'Mesero', color: 'bg-blue-50 text-[#3366CC] border-blue-200' },
        { label: 'Cajero', color: 'bg-emerald-50 text-[#1E8F5B] border-emerald-200' }
      ],
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>`,
      devices: {
        desktop: {
          label: 'Escritorio POS',
          steps: [
            {
              num: 1,
              title: 'Comandero Rápido y Modificadores',
              desc: 'Navega por pestañas de categorías y agrega platos con contador numérico. Incluye chips de notas rápidas ("+ Sin cebolla", "+ Término medio", "+ Sin salsas", "+ Urgente") o escribe observaciones personalizadas.',
              img: 'assets/pos-screenshot_4.png',
              caption: 'Comandero en pantalla grande con modificadores rápidos y resumen en vivo del pedido.'
            },
            {
              num: 2,
              title: 'Módulo de Domicilios y Para Llevar',
              desc: 'Cambia a la modalidad "Domicilio" para registrar nombre del cliente, teléfono/WhatsApp, dirección de entrega y recargo de envío calculado automáticamente.',
              img: 'assets/pos-screenshot_5.png',
              caption: 'Formulario de domicilios con datos de contacto, dirección y costo de envío.'
            },
            {
              num: 3,
              title: 'Envío Instantáneo a Cocina',
              desc: 'Al pulsar "ENVIAR A COCINA", los platos se despachan directamente a la pantalla KDS con aviso sonoro inmediato sin pasar por papel.',
              img: 'assets/pos-screenshot_4.png',
              caption: 'Confirmación y despacho inmediato a la estación de cocina.'
            }
          ]
        },
        mobile: {
          label: 'App Móvil',
          steps: [
            {
              num: 1,
              title: 'Comanda al Pie de la Mesa en Móvil',
              desc: 'El mesero anota la orden directamente frente a los comensales desde su smartphone, usando el buscador instantáneo y categorías temáticas.',
              img: 'assets/WhatsApp Image 2026-11-23 at 3.56.31 PM (1).jpeg',
              caption: 'Interfaz móvil de meseros para captura ágil de pedidos en mesa.'
            }
          ]
        }
      }
    },
    {
      id: 'cocina',
      num: '05',
      title: 'Cocina KDS',
      shortDesc: 'Pantalla digital de preparación con semáforo de tiempos y alertas audibles.',
      fullDesc: 'Reemplazo total de impresoras térmicas y tickets de papel. Las órdenes se organizan automáticamente por hora de llegada con cronómetros semáforo que garantizan platos calientes y a tiempo.',
      roles: ['cocina', 'mesero'],
      roleBadges: [
        { label: 'Cocina / Chef', color: 'bg-amber-50 text-[#B7791F] border-amber-200' },
        { label: 'Mesero', color: 'bg-blue-50 text-[#3366CC] border-blue-200' }
      ],
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
      devices: {
        desktop: {
          label: 'Escritorio POS',
          steps: [
            {
              num: 1,
              title: 'Llegada Sonora y Cronómetro Activo',
              desc: 'Cada comanda entrante activa una notificación sonora. Los cocineros ven la mesa, platos solicitados, notas especiales y el cronómetro de minutos transcurridos.',
              img: 'assets/pos-screenshot_7.png',
              caption: 'Pantalla KDS con comandas en curso y cronómetro activo.'
            },
            {
              num: 2,
              title: 'Semáforo de Prioridad por Tiempos',
              desc: 'Verde (< 10 min), Amarillo (10 - 20 min) y Rojo (> 20 min). El semáforo permite priorizar visualmente qué mesa debe salir primero sin confusiones.',
              img: 'assets/pos-screenshot_7.png',
              caption: 'Semáforo de tiempos para control de calidad y velocidad en cocina.'
            },
            {
              num: 3,
              title: 'Despacho con "Marcar Listo"',
              desc: 'Al terminar de emplatar, el cocinero presiona "Marcar listo". La comanda viaja a Entregas y envía una campana móvil al mesero asignado para servirla de inmediato.',
              img: 'assets/pos-screenshot_7.png',
              caption: 'Botón de marcado listo con opción de deshacer en caso de error.'
            }
          ]
        },
        mobile: {
          label: 'App Móvil',
          steps: [
            {
              num: 1,
              title: 'KDS en Tablets y Teléfonos',
              desc: 'Resumen superior con tarjetas numéricas (en cocina, listos, demorados) y opción de despachar comensales desde pantallas táctiles de cocina.',
              img: 'assets/WhatsApp Image 2026-11-23 at 3.56.32 PM (1).jpeg',
              caption: 'Vista KDS móvil con resumen numérico de comandas.'
            },
            {
              num: 2,
              title: 'Detalle de Plato en Móvil',
              desc: 'Visualización clara de cada plato con indicador "A tiempo" y botón coral táctil para marcar entrega a los meseros.',
              img: 'assets/WhatsApp Image 2026-11-23 at 3.56.32 PM (2).jpeg',
              caption: 'Detalle táctil de platos listos para servir.'
            }
          ]
        }
      }
    },
    {
      id: 'entregas',
      num: '06',
      title: 'Entregas',
      shortDesc: 'Avisos de platos listos para servir y coordinación entre cocina y salón.',
      fullDesc: 'Evita que los platos pierdan temperatura en la barra de pase. Conecta la finalización del plato en cocina con el personal de sala mediante alertas y avisos móviles en tiempo real.',
      roles: ['mesero'],
      roleBadges: [
        { label: 'Mesero', color: 'bg-blue-50 text-[#3366CC] border-blue-200' }
      ],
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
      devices: {
        desktop: {
          label: 'Escritorio POS',
          steps: [
            {
              num: 1,
              title: 'Pantalla de Despacho y "Voy por él"',
              desc: 'Lista de comandas servidas por cocina con tiempo transcurrido. El mesero pulsa "Voy por él" para confirmar que retira el pedido de la barra de pase.',
              img: 'assets/pos-screenshot_6.png',
              caption: 'Módulo de entregas con botón Voy por él para trazabilidad del servicio.'
            },
            {
              num: 2,
              title: 'Sincronización Total con el Salón',
              desc: 'Al confirmar la recogida, el estado de la mesa se actualiza en el plano general, garantizando sincronía entre cocina, salón y caja.',
              img: 'assets/pos-screenshot_6.png',
              caption: 'Actualización en vivo del estado de servicio de la mesa.'
            }
          ]
        },
        mobile: {
          label: 'App Móvil',
          steps: [
            {
              num: 1,
              title: 'Campana de Aviso al Celular del Mesero',
              desc: 'El mesero recibe una campana dorada "Mesa lista" con vibración en su smartphone, indicando exactamente qué mesa debe llevar sin tener que hacer guardia en cocina.',
              img: 'assets/WhatsApp Image 2026-11-23 at 3.56.32 PM.jpeg',
              caption: 'Notificación móvil con campana que avisa al mesero cuando su comanda está servida.'
            }
          ]
        }
      }
    },
    {
      id: 'caja',
      num: '07',
      title: 'Caja y Cobros Wompi',
      shortDesc: 'Cobro mixto, división de cuentas por ítems, pagos QR Wompi y atajos de teclado.',
      fullDesc: 'El corazón financiero del restaurante. Resuelve el dolor de cabeza de dividir cuentas: separa ítems entre comensales, combina efectivo y QR Wompi (Nequi, Bancolombia, tarjetas), calcula cambio exacto y registra propinas sin calculadora.',
      roles: ['cajero', 'admin'],
      roleBadges: [
        { label: 'Cajero', color: 'bg-emerald-50 text-[#1E8F5B] border-emerald-200' },
        { label: 'Admin', color: 'bg-rose-50 text-[#FF5A5F] border-rose-200' }
      ],
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>`,
      shortcuts: [
        { key: 'F1', desc: 'Pago en Efectivo' },
        { key: 'F2', desc: 'Pago con QR Wompi' },
        { key: 'F3', desc: 'Pago Mixto (Efectivo + Wompi)' },
        { key: '1 - 5', desc: 'Billetes rápidos ($10k, $20k, $50k, $100k)' },
        { key: '0', desc: 'Pago con importe Exacto' },
        { key: 'Enter', desc: 'Procesar e imprimir ticket' },
        { key: 'Esc', desc: 'Cerrar ventana de cobro' }
      ],
      devices: {
        desktop: {
          label: 'Escritorio POS',
          steps: [
            {
              num: 1,
              title: 'Separar Cuentas por Ítems sin Enredos',
              desc: 'Selecciona "Cobrar por ítems (Separar cuenta)" y marca los platos o bebidas que pagará el primer cliente. El sistema liquida esa porción y mantiene el saldo restante de la mesa.',
              img: 'assets/pos-screenshot_3.png',
              caption: 'Liquidación por ítems con desglose de consumo individual y saldo restante.'
            },
            {
              num: 2,
              title: 'Cobro Mixto y Pasarela QR Wompi',
              desc: 'Combina métodos en un solo pago: por ejemplo, una parte en efectivo y el resto mediante código QR Wompi para pago inmediato con Nequi, Bancolombia o tarjeta.',
              img: 'assets/pos-screenshot_3.png',
              caption: 'Generación de QR dinámico y recepción de pagos virtuales en tiempo real.'
            },
            {
              num: 3,
              title: 'Pedidos Pendientes y Pantalla de Cliente',
              desc: 'Monitorea todas las mesas que solicitaron la cuenta y activa la pantalla secundaria orientada al cliente para mostrar el resumen de cobro con total transparencia.',
              img: 'assets/pos-screenshot_2.png',
              caption: 'Módulo de pedidos pendientes por liquidar con vista dual para el cliente.'
            }
          ]
        },
        mobile: {
          label: 'App Móvil',
          steps: [
            {
              num: 1,
              title: 'Cobro Móvil Directo en Mesa con Wompi QR',
              desc: 'El mesero o cajero puede acercar el teléfono a la mesa, mostrar el código QR de Wompi al cliente y confirmar la transacción sin necesidad de que el comensal se desplace a la caja.',
              img: 'assets/WhatsApp Image 2026-11-23 at 3.56.32 PM (3).jpeg',
              caption: 'Cobro en mesa con QR Wompi directamente en la app del mesero.'
            }
          ]
        }
      }
    },
    {
      id: 'usuarios',
      num: '08',
      title: 'Usuarios y Roles',
      shortDesc: 'Control de accesos, activación de cuentas nuevas y asignación de permisos.',
      fullDesc: 'Garantiza la seguridad y confidencialidad en tu negocio. Administra las cuentas del personal, activa o suspende accesos y asigna roles operativos para que cada trabajador acceda únicamente a sus herramientas.',
      roles: ['admin'],
      roleBadges: [
        { label: 'Solo Administrador', color: 'bg-rose-50 text-[#FF5A5F] border-rose-200' }
      ],
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`,
      devices: {
        desktop: {
          label: 'Escritorio POS',
          steps: [
            {
              num: 1,
              title: 'Bandeja de Usuarios Registrados',
              desc: 'Revisa la lista completa de colaboradores que se han registrado con su correo verificado. Identifica fácilmente los usuarios que están pendientes de activación.',
              img: 'assets/pos-screenshot_8.png',
              caption: 'Listado administrativo de cuentas de usuario con estado de activación.'
            },
            {
              num: 2,
              title: 'Asignación de Rol Operativo',
              desc: 'Selecciona el perfil adecuado para cada empleado: Administrador (control global), Cajero (cobros y facturación), Mesero (toma de comandas y entregas) o Cocina (pantalla KDS de preparación).',
              img: 'assets/pos-screenshot_8.png',
              caption: 'Selector de permisos por rol operativo.'
            },
            {
              num: 3,
              title: 'Activación y Bloqueo Inmediato',
              desc: 'Activa la cuenta para que el colaborador pueda iniciar sesión en el punto de venta o en la app móvil. Si un trabajador deja de laborar, puedes desactivar su cuenta al instante.',
              img: 'assets/pos-screenshot_8.png',
              caption: 'Interruptor de activación inmediata para control de turnos y seguridad.'
            }
          ]
        }
      }
    },
    {
      id: 'historial',
      num: '09',
      title: 'Historial y Estadísticas',
      shortDesc: 'Cortes X y Z en PDF, ranking de platos más vendidos y auditoría de comandas.',
      fullDesc: 'Inteligencia de negocios para tomar decisiones informadas. Descarga el balance diario (Corte Z), audita pagos pasados, identifica tus horarios de mayor venta y premia a tus mejores meseros.',
      roles: ['admin', 'cajero'],
      roleBadges: [
        { label: 'Admin', color: 'bg-rose-50 text-[#FF5A5F] border-rose-200' },
        { label: 'Cajero', color: 'bg-emerald-50 text-[#1E8F5B] border-emerald-200' }
      ],
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`,
      devices: {
        desktop: {
          label: 'Escritorio POS',
          steps: [
            {
              num: 1,
              title: 'Reportes Financieros y Exportación a PDF',
              desc: 'Visualiza ventas totales del turno, desglose exacto entre efectivo y pagos virtuales por Wompi, propinas acumuladas y genera el documento oficial de Corte Z en PDF con 1 clic.',
              img: 'assets/pos-screenshot_11.png',
              caption: 'Panel de estadísticas con resumen de recaudación y botón para exportar a PDF.'
            },
            {
              num: 2,
              title: 'Ranking de Platos y Desempeño por Mesero',
              desc: 'Conoce los 5 platos favoritos de tus clientes, el volumen monetario generado por cada ítem y las propinas generadas por cada integrante del equipo.',
              img: 'assets/pos-screenshot_12.png',
              caption: 'Gráficos de ventas por plato y balance por mesero.'
            },
            {
              num: 3,
              title: 'Auditoría de Comandas y Reimpresión de Tickets',
              desc: 'Busca comandas anteriores por número de orden o mesa, verifica métodos de pago y reimprime recibos en cualquier momento.',
              img: 'assets/pos-screenshot_8.png',
              caption: 'Historial completo de pedidos con filtro de búsqueda por mesa o fecha.'
            }
          ]
        },
        mobile: {
          label: 'App Móvil',
          steps: [
            {
              num: 1,
              title: 'Corte X y Corte Z en el Celular',
              desc: 'Genera el arqueo parcial durante el turno (Corte X) o el cierre definitivo de caja al finalizar la jornada (Corte Z) directamente desde el smartphone del administrador.',
              img: 'assets/WhatsApp Image 2026-11-23 at 3.56.32 PM (4).jpeg',
              caption: 'Resumen financiero móvil con generación de informe de cierre en PDF.'
            },
            {
              num: 2,
              title: 'Análisis de Horas Pico e Insights de Turnos',
              desc: 'Gráfica interactiva por franja horaria que identifica picos de demanda (ej. almuerzo a las 14:00) para planificar horarios del personal con precisión.',
              img: 'assets/WhatsApp Image 2026-11-23 at 3.56.33 PM.jpeg',
              caption: 'Gráfico de curva de demanda por hora del día.'
            }
          ]
        }
      }
    }
  ];

  /* Estado del Workspace del Manual */
  let activeModuleId = 'acceso';
  let activeDevice = 'desktop';
  let activeStepIndex = 0;
  let activeRoleFilter = 'all';
  let searchQuery = '';

  /* Inicialización General al Cargar el DOM */
  document.addEventListener('DOMContentLoaded', () => {
    initNavbarToggle();
    initFlowStepper();
    initManualWorkspace();
    initSingleImageViewer();
    initRolesSection();
    initFaqAccordion();
  });

  /* ==========================================================================
     2. Menú Móvil Navbar
     ========================================================================== */
  function initNavbarToggle() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => menu.classList.add('hidden'));
    });
  }

  /* ==========================================================================
     3. Flujo Operativo Interactivo (Stepper)
     ========================================================================== */
  function initFlowStepper() {
    const flowSteps = [
      {
        id: 0,
        title: 'Paso 1: Toma de Comanda en Mesa o Domicilio',
        tag: 'Mesero / Cajero',
        tagColor: 'bg-blue-100 text-blue-800 border-blue-200',
        desc: 'El mesero abre la mesa desde el mapa interactivo (o registra un cliente con dirección para domicilios). Añade platos con notas rápidas ("sin cebolla", "término 3/4") y presiona Enviar a Cocina.',
        badge: 'Tiempo récord: < 30s por comanda',
        img: 'assets/pos-screenshot_4.png',
        subImg: 'assets/WhatsApp Image 2026-11-23 at 3.56.31 PM (1).jpeg',
        actionLabel: 'Ver pantalla de Comandero'
      },
      {
        id: 1,
        title: 'Paso 2: Cocina Digital (KDS) & Notificación Sonora',
        tag: 'Cocina',
        tagColor: 'bg-amber-100 text-amber-800 border-amber-200',
        desc: 'La comanda aparece en pantalla grande o tablet de cocina en menos de 400 milisegundos con una alerta sonora. Los cocineros ven el cronómetro semáforo (verde, amarillo, rojo) y presionan "Marcar listo" al emplatar.',
        badge: 'Cero papel térmico · Cero confusiones',
        img: 'assets/pos-screenshot_7.png',
        subImg: 'assets/WhatsApp Image 2026-11-23 at 3.56.32 PM (1).jpeg',
        actionLabel: 'Ver pantalla KDS'
      },
      {
        id: 2,
        title: 'Paso 3: Entregas y Servicio Inmediato a Mesa',
        tag: 'Mesero',
        tagColor: 'bg-blue-100 text-blue-800 border-blue-200',
        desc: 'El mesero recibe una campana en su celular indicando qué mesa está lista. En la estación de despacho pulsa "Voy por él", garantizando que los platos lleguen calientes y sin demoras.',
        badge: 'Platos servidos en su punto óptimo',
        img: 'assets/pos-screenshot_6.png',
        subImg: 'assets/WhatsApp Image 2026-11-23 at 3.56.32 PM.jpeg',
        actionLabel: 'Ver pantalla de Entregas'
      },
      {
        id: 3,
        title: 'Paso 4: Cobro en Caja y División Mixta Wompi',
        tag: 'Cajero',
        tagColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        desc: 'Los comensales piden la cuenta. En caja se puede cobrar el total o separar por ítems. El cliente puede pagar una parte en efectivo y otra con QR Wompi (Nequi / Bancolombia / Tarjeta) en una sola transacción.',
        badge: 'Cuentas divididas sin calculadora en 1 clic',
        img: 'assets/pos-screenshot_3.png',
        subImg: 'assets/WhatsApp Image 2026-11-23 at 3.56.32 PM (3).jpeg',
        actionLabel: 'Ver pantalla de Cobro'
      },
      {
        id: 4,
        title: 'Paso 5: Historial, Arqueo Z y Analítica Gerencial',
        tag: 'Administrador',
        tagColor: 'bg-rose-100 text-rose-800 border-rose-200',
        desc: 'Al terminar el turno o el día, el administrador genera el Corte Z en PDF con 1 clic. El sistema desglosa ingresos por método de pago, propinas voluntarias y platos más vendidos con 0 descuadres.',
        badge: 'Conciliación bancaria exacta garantizada',
        img: 'assets/pos-screenshot_11.png',
        subImg: 'assets/WhatsApp Image 2026-11-23 at 3.56.32 PM (4).jpeg',
        actionLabel: 'Ver Estadísticas y PDF'
      }
    ];

    const stepButtons = document.querySelectorAll('.flow-step-btn');
    const flowTitle = document.getElementById('flow-step-title');
    const flowTag = document.getElementById('flow-step-tag');
    const flowDesc = document.getElementById('flow-step-desc');
    const flowBadge = document.getElementById('flow-step-badge');
    const flowMainImg = document.getElementById('flow-main-img');
    const flowSubImg = document.getElementById('flow-sub-img');
    const flowActionBtn = document.getElementById('flow-action-btn');

    if (!stepButtons.length) return;

    function renderStep(index) {
      const data = flowSteps[index];
      if (!data) return;

      stepButtons.forEach((btn, i) => {
        if (i === index) {
          btn.className = 'flow-step-btn text-left p-4 rounded-2xl bg-white border-2 border-[#FF5A5F] shadow-md transition-all duration-200 flex items-start gap-3 w-full cursor-pointer';
          const indicator = btn.querySelector('.step-num');
          if (indicator) {
            indicator.className = 'step-num w-8 h-8 rounded-xl bg-[#FF5A5F] text-white flex items-center justify-center font-extrabold text-sm shrink-0 shadow-sm';
          }
        } else {
          btn.className = 'flow-step-btn text-left p-4 rounded-2xl bg-white/70 hover:bg-white border border-stone-200 shadow-sm transition-all duration-200 flex items-start gap-3 w-full cursor-pointer';
          const indicator = btn.querySelector('.step-num');
          if (indicator) {
            indicator.className = 'step-num w-8 h-8 rounded-xl bg-stone-100 text-stone-600 flex items-center justify-center font-bold text-sm shrink-0';
          }
        }
      });

      if (flowTitle) flowTitle.textContent = data.title;
      if (flowTag) {
        flowTag.textContent = data.tag;
        flowTag.className = `inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${data.tagColor}`;
      }
      if (flowDesc) flowDesc.textContent = data.desc;
      if (flowBadge) flowBadge.textContent = data.badge;

      if (flowMainImg) {
        flowMainImg.src = data.img;
        flowMainImg.alt = data.title;
      }
      if (flowSubImg) {
        flowSubImg.src = data.subImg;
        flowSubImg.alt = data.title + ' Móvil';
      }
      if (flowActionBtn) {
        flowActionBtn.textContent = data.actionLabel;
        flowActionBtn.onclick = () => window.openSingleImageViewer(data.img, data.title, data.desc);
      }
    }

    stepButtons.forEach((btn, index) => {
      btn.addEventListener('click', () => renderStep(index));
    });

    renderStep(0);
  }

  /* ==========================================================================
     4. Workspace Interactivo del Manual de Usuario (2 Paneles)
     ========================================================================== */
  function initManualWorkspace() {
    const searchInput = document.getElementById('manual-search');
    const roleTabs = document.querySelectorAll('.manual-role-tab');
    const modulesListContainer = document.getElementById('manual-modules-list');
    const detailsContainer = document.getElementById('manual-details-container');
    const resultsCountEl = document.getElementById('manual-results-count');
    const emptyStateEl = document.getElementById('manual-no-results');

    if (!modulesListContainer || !detailsContainer) return;

    // Obtener módulos filtrados por rol y término de búsqueda
    function getFilteredModules() {
      const q = searchQuery.toLowerCase().trim();
      return manualModules.filter(mod => {
        const matchesRole = (activeRoleFilter === 'all') || mod.roles.includes(activeRoleFilter);
        if (!matchesRole) return false;

        if (!q) return true;

        // Comprobación de palabras clave en título, descripción y pasos
        const inTitle = mod.title.toLowerCase().includes(q);
        const inDesc = mod.shortDesc.toLowerCase().includes(q) || mod.fullDesc.toLowerCase().includes(q);
        
        let inSteps = false;
        Object.values(mod.devices).forEach(dev => {
          dev.steps.forEach(st => {
            if (st.title.toLowerCase().includes(q) || st.desc.toLowerCase().includes(q)) {
              inSteps = true;
            }
          });
        });

        return inTitle || inDesc || inSteps;
      });
    }

    // Renderizar lista lateral de módulos (Panel Izquierdo)
    function renderModulesList() {
      const filtered = getFilteredModules();

      if (resultsCountEl) {
        resultsCountEl.textContent = `${filtered.length} módulo${filtered.length === 1 ? '' : 's'} disponible${filtered.length === 1 ? '' : 's'}`;
      }

      if (filtered.length === 0) {
        modulesListContainer.innerHTML = '';
        if (emptyStateEl) emptyStateEl.classList.remove('hidden');
        detailsContainer.innerHTML = '';
        return;
      }

      if (emptyStateEl) emptyStateEl.classList.add('hidden');

      // Si el módulo activo ya no está en la lista filtrada, cambiar al primero disponible
      const currentActiveStillPresent = filtered.some(m => m.id === activeModuleId);
      if (!currentActiveStillPresent) {
        activeModuleId = filtered[0].id;
        activeStepIndex = 0;
        activeDevice = Object.keys(filtered[0].devices)[0];
      }

      modulesListContainer.innerHTML = '';

      filtered.forEach(mod => {
        const isActive = (mod.id === activeModuleId);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.moduleId = mod.id;
        btn.className = `w-full text-left p-3.5 sm:p-4 rounded-2xl transition-all duration-200 flex items-start gap-3.5 cursor-pointer border ${
          isActive 
            ? 'bg-rose-50/70 border-[#FF5A5F] shadow-sm' 
            : 'bg-white hover:bg-stone-50 border-stone-200 hover:border-stone-300'
        }`;

        const iconContainerClass = isActive
          ? 'w-10 h-10 rounded-xl bg-[#FF5A5F] text-white flex items-center justify-center shrink-0 shadow-sm'
          : 'w-10 h-10 rounded-xl bg-stone-100 text-stone-600 flex items-center justify-center shrink-0';

        btn.innerHTML = `
          <div class="${iconContainerClass}">
            ${mod.icon}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-mono font-bold ${isActive ? 'text-[#FF5A5F]' : 'text-stone-400'}">
                ${mod.num}
              </span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${mod.roleBadges[0].color} truncate max-w-[130px]">
                ${mod.roleBadges[0].label}
              </span>
            </div>
            <h4 class="text-sm font-bold text-stone-900 mt-1 truncate">
              ${mod.title}
            </h4>
            <p class="text-xs text-stone-500 mt-0.5 line-clamp-1">
              ${mod.shortDesc}
            </p>
          </div>
        `;

        btn.addEventListener('click', () => {
          if (activeModuleId !== mod.id) {
            activeModuleId = mod.id;
            activeStepIndex = 0;
            // Asegurar que activeDevice sea compatible
            if (!mod.devices[activeDevice]) {
              activeDevice = Object.keys(mod.devices)[0];
            }
            renderModulesList();
            renderModuleDetail();
          }
        });

        modulesListContainer.appendChild(btn);
      });
    }

    // Renderizar vista de detalle del módulo (Panel Derecho)
    function renderModuleDetail() {
      const mod = manualModules.find(m => m.id === activeModuleId);
      if (!mod) {
        detailsContainer.innerHTML = '';
        return;
      }

      // Validar dispositivo activo
      if (!mod.devices[activeDevice]) {
        activeDevice = Object.keys(mod.devices)[0];
      }

      const deviceData = mod.devices[activeDevice];
      const steps = deviceData.steps || [];
      if (activeStepIndex >= steps.length) activeStepIndex = 0;
      const currentStep = steps[activeStepIndex] || steps[0];

      // Determinar si hay dispositivos múltiples
      const hasMultipleDevices = Object.keys(mod.devices).length > 1;

      // Badges de roles
      const roleBadgesHtml = mod.roleBadges.map(b => `
        <span class="px-2.5 py-1 rounded-full text-xs font-bold border ${b.color}">
          ${b.label}
        </span>
      `).join(' ');

      // Device switchers HTML
      let deviceTabsHtml = '';
      if (hasMultipleDevices) {
        deviceTabsHtml = `
          <div class="inline-flex p-1 rounded-2xl bg-stone-100 border border-stone-200">
            <button type="button" class="dev-switch-btn px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeDevice === 'desktop' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'
            }" data-dev="desktop">
              <svg class="w-4 h-4 text-[#FF5A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              Escritorio POS
            </button>
            <button type="button" class="dev-switch-btn px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeDevice === 'mobile' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'
            }" data-dev="mobile">
              <svg class="w-4 h-4 text-[#FF5A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
              App Móvil
            </button>
          </div>
        `;
      }

      // Bloque de Atajos de Teclado (Si aplica para Caja)
      let shortcutsBlockHtml = '';
      if (mod.shortcuts && mod.shortcuts.length) {
        const shortcutsItems = mod.shortcuts.map(sc => `
          <div class="flex items-center justify-between p-2 rounded-xl bg-white/80 border border-stone-200/80 shadow-xs">
            <kbd class="px-2.5 py-1 text-xs font-mono font-extrabold text-stone-800 bg-stone-100 border border-stone-300 rounded-lg shadow-2xs">${sc.key}</kbd>
            <span class="text-xs font-medium text-stone-600 text-right">${sc.desc}</span>
          </div>
        `).join('');

        shortcutsBlockHtml = `
          <div class="mt-6 p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80">
            <div class="flex items-center gap-2 mb-3">
              <svg class="w-4 h-4 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              <h5 class="text-xs font-extrabold uppercase tracking-wider text-amber-900 font-mono">Atajos de Teclado Rápidos en Caja</h5>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${shortcutsItems}
            </div>
          </div>
        `;
      }

      // Step Tabs Buttons
      const stepTabsHtml = steps.map((st, idx) => {
        const isCurrent = (idx === activeStepIndex);
        return `
          <button type="button" class="step-tab-btn text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
            isCurrent
              ? 'bg-white border-[#FF5A5F] shadow-sm ring-1 ring-[#FF5A5F]/20'
              : 'bg-stone-50 hover:bg-white border-stone-200 text-stone-600'
          }" data-step-idx="${idx}">
            <div class="flex items-center gap-2 mb-1">
              <span class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                isCurrent ? 'bg-[#FF5A5F] text-white' : 'bg-stone-200 text-stone-600'
              }">${st.num}</span>
              <span class="text-xs font-bold text-stone-900 truncate">${st.title}</span>
            </div>
            <p class="text-[11px] text-stone-500 line-clamp-2 leading-relaxed pl-7">
              ${st.desc}
            </p>
          </button>
        `;
      }).join('');

      // Navegación Inferior: Módulo Anterior / Siguiente
      const allFiltered = getFilteredModules();
      const currentIndexInFiltered = allFiltered.findIndex(m => m.id === mod.id);
      const prevMod = (currentIndexInFiltered > 0) ? allFiltered[currentIndexInFiltered - 1] : null;
      const nextMod = (currentIndexInFiltered < allFiltered.length - 1) ? allFiltered[currentIndexInFiltered + 1] : null;

      detailsContainer.innerHTML = `
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md">
          
          <!-- Encabezado del Módulo -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100">
            <div>
              <div class="flex items-center gap-2.5 mb-2">
                <span class="text-xs font-bold tracking-widest text-[#FF5A5F] uppercase font-mono">
                  MÓDULO ${mod.num}
                </span>
                <span class="text-stone-300">•</span>
                <div class="flex flex-wrap items-center gap-1.5">
                  ${roleBadgesHtml}
                </div>
              </div>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-brand">
                ${mod.title}
              </h3>
              <p class="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed max-w-2xl">
                ${mod.fullDesc}
              </p>
            </div>

            ${deviceTabsHtml ? `<div>${deviceTabsHtml}</div>` : ''}
          </div>

          <!-- Pasos Interactivos -->
          <div class="mt-6">
            <h4 class="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 font-mono">
              PASO A PASO INTERACTIVO (${steps.length} PASOS)
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-${Math.min(steps.length, 3)} gap-3">
              ${stepTabsHtml}
            </div>
          </div>

          <!-- Visor Integrado de la Pantalla del Paso Activo -->
          <div class="mt-8 bg-stone-50 p-4 sm:p-6 rounded-3xl border border-stone-200/90">
            
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <span class="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF5A5F] uppercase tracking-wide">
                  <span>Paso ${currentStep.num} de ${steps.length}</span>
                </span>
                <h5 class="text-base sm:text-lg font-bold text-stone-900">
                  ${currentStep.title}
                </h5>
                <p class="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                  ${currentStep.desc}
                </p>
              </div>

              <!-- Botón Discreto para Ampliar Pantalla -->
              <button type="button" class="zoom-single-btn shrink-0 px-4 py-2 rounded-xl text-xs font-bold text-stone-700 bg-white hover:bg-stone-100 border border-stone-200 shadow-xs flex items-center gap-2 cursor-pointer transition-all hover:border-stone-300" data-img-src="${currentStep.img}" data-img-title="${mod.title} - ${currentStep.title}" data-img-desc="${currentStep.caption}">
                <svg class="w-4 h-4 text-[#FF5A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"/></svg>
                Ampliar pantalla
              </button>
            </div>

            <!-- Contenedor Visual de la Captura -->
            <div class="relative bg-stone-900/5 rounded-2xl overflow-hidden border border-stone-200 shadow-inner group">
              <img 
                src="${currentStep.img}" 
                alt="${currentStep.title}" 
                class="w-full max-h-[460px] object-contain mx-auto block rounded-2xl transition-transform duration-300 group-hover:scale-[1.01]" 
                loading="lazy"
              />
              <div class="absolute bottom-3 left-3 bg-stone-900/80 backdrop-blur-md px-3 py-1 rounded-xl text-[11px] font-medium text-white flex items-center gap-2 shadow">
                <span>${currentStep.caption}</span>
              </div>
            </div>

          </div>

          <!-- Atajos de Teclado si aplica -->
          ${shortcutsBlockHtml}

          <!-- Navegación Inferior: Módulo Anterior y Siguiente -->
          <div class="mt-8 pt-6 border-t border-stone-200 flex items-center justify-between gap-4">
            ${
              prevMod 
                ? `<button type="button" class="nav-prev-mod-btn px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-stone-700 bg-stone-50 hover:bg-stone-100 border border-stone-200 flex items-center gap-2 cursor-pointer transition-all" data-mod-id="${prevMod.id}">
                    &larr; Módulo anterior: ${prevMod.title}
                   </button>` 
                : `<span class="text-xs text-stone-400 font-medium">Primer módulo del sistema</span>`
            }

            ${
              nextMod 
                ? `<button type="button" class="nav-next-mod-btn px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-white bg-[#FF5A5F] hover:bg-rose-500 shadow-sm flex items-center gap-2 cursor-pointer transition-all" data-mod-id="${nextMod.id}">
                    Siguiente módulo: ${nextMod.title} &rarr;
                   </button>` 
                : `<span class="text-xs text-emerald-600 font-bold">¡Has completado todos los módulos!</span>`
            }
          </div>

        </div>
      `;

      // Vincular eventos de pestañas de paso
      detailsContainer.querySelectorAll('.step-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeStepIndex = parseInt(btn.dataset.stepIdx, 10);
          renderModuleDetail();
        });
      });

      // Vincular eventos de cambio de dispositivo
      detailsContainer.querySelectorAll('.dev-switch-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeDevice = btn.dataset.dev;
          activeStepIndex = 0;
          renderModuleDetail();
        });
      });

      // Vincular botón de zoom individual
      const zoomBtn = detailsContainer.querySelector('.zoom-single-btn');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', () => {
          window.openSingleImageViewer(zoomBtn.dataset.imgSrc, zoomBtn.dataset.imgTitle, zoomBtn.dataset.imgDesc);
        });
      }

      // Vincular botones de navegación anterior / siguiente
      const prevBtn = detailsContainer.querySelector('.nav-prev-mod-btn');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          activeModuleId = prevBtn.dataset.modId;
          activeStepIndex = 0;
          renderModulesList();
          renderModuleDetail();
          detailsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }

      const nextBtn = detailsContainer.querySelector('.nav-next-mod-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          activeModuleId = nextBtn.dataset.modId;
          activeStepIndex = 0;
          renderModulesList();
          renderModuleDetail();
          detailsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    }

    // Buscador en tiempo real
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderModulesList();
        renderModuleDetail();
      });
    }

    // Filtros de Rol con Íconos Lineales SVG
    roleTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const role = tab.dataset.role || 'all';
        setRoleFilter(role);
      });
    });

    window.setManualRoleFilter = function (role) {
      setRoleFilter(role);
    };

    function setRoleFilter(role) {
      activeRoleFilter = role;
      roleTabs.forEach(t => {
        if (t.dataset.role === role) {
          t.className = 'manual-role-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#FF5A5F] text-white border border-[#FF5A5F] shadow-sm cursor-pointer flex items-center gap-2';
        } else {
          t.className = 'manual-role-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-stone-600 hover:bg-stone-50 border border-stone-200 cursor-pointer flex items-center gap-2';
        }
      });

      renderModulesList();
      renderModuleDetail();
    }

    // Render Inicial
    renderModulesList();
    renderModuleDetail();
  }

  /* ==========================================================================
     5. Visor Minimalista de Pantalla Individual (SIN Carrusel ni Flechas)
     ========================================================================== */
  function initSingleImageViewer() {
    const modal = document.getElementById('single-viewer-modal');
    const modalImg = document.getElementById('single-viewer-img');
    const modalTitle = document.getElementById('single-viewer-title');
    const modalCaption = document.getElementById('single-viewer-caption');
    const closeBtn = document.getElementById('single-viewer-close');

    if (!modal) return;

    window.openSingleImageViewer = function (src, title, caption) {
      if (!modalImg) return;
      modalImg.src = src;
      modalImg.alt = title || 'Captura de pantalla';
      if (modalTitle) modalTitle.textContent = title || 'Orderbreka POS';
      if (modalCaption) modalCaption.textContent = caption || 'Interfaz oficial en producción.';

      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    };

    function closeModal() {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      if (modalImg) modalImg.src = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('single-viewer-backdrop')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('hidden') && e.key === 'Escape') {
        closeModal();
      }
    });

    // Delegación para elementos con clase .single-viewer-trigger
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.single-viewer-trigger');
      if (trigger) {
        const src = trigger.dataset.viewerSrc || trigger.getAttribute('src');
        const title = trigger.dataset.viewerTitle || 'Vista de Orderbreka';
        const desc = trigger.dataset.viewerDesc || '';
        if (src) {
          window.openSingleImageViewer(src, title, desc);
        }
      }
    });
  }

  /* ==========================================================================
     6. Sección de Roles - Botón "Ver guía de este rol →"
     ========================================================================== */
  function initRolesSection() {
    const roleGuideButtons = document.querySelectorAll('.role-guide-btn');
    roleGuideButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetRole = btn.dataset.targetRole;
        if (!targetRole) return;

        // Cambiar filtro del manual
        if (window.setManualRoleFilter) {
          window.setManualRoleFilter(targetRole);
        }

        // Scroll suave al manual
        const manualSection = document.getElementById('manual');
        if (manualSection) {
          manualSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ==========================================================================
     7. Preguntas Frecuentes (FAQ Accordion)
     ========================================================================== */
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
      const btn = item.querySelector('.faq-btn');
      const body = item.querySelector('.faq-body');
      const icon = item.querySelector('.faq-icon');

      if (!btn || !body) return;

      btn.addEventListener('click', () => {
        const isOpen = !body.classList.contains('hidden');

        // Cerrar otros ítems
        faqItems.forEach(other => {
          if (other !== item) {
            const otherBody = other.querySelector('.faq-body');
            const otherIcon = other.querySelector('.faq-icon');
            if (otherBody) otherBody.classList.add('hidden');
            if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
          }
        });

        if (isOpen) {
          body.classList.add('hidden');
          if (icon) icon.style.transform = 'rotate(0deg)';
        } else {
          body.classList.remove('hidden');
          if (icon) icon.style.transform = 'rotate(180deg)';
        }
      });
    });
  }

})();
