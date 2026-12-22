# TIBOX Navigator — propuesta de implementación

## Objetivo
Evolucionar Navigator a una plataforma de habilitación y desarrollo comercial, sin perder el catálogo existente. Piloto KAM durante el primer semestre de 2027. El prototipo incluido es independiente; los datos, montos y fechas de muestra no representan resultados ni campañas aprobadas.

## Navegación del colaborador

| Orden | Módulo | Alcance |
|---|---|---|
| 1 | Mi espacio | Resumen personal, próximos vencimientos, cursos pendientes, desafíos y cubos. |
| 2 | Avisos y novedades | Destacados, últimos cinco avisos vigentes y acceso al historial con filtros por categoría. |
| 3 | Mi ruta | Actividades obligatorias asignadas: cursos y acreditaciones, fechas, estado y porcentaje de avance. |
| 4 | Aprende | Catálogo de cursos asignados y voluntarios por área y nivel; lectura, videos, enlaces y evaluación. |
| 5 | Soluciones | Conservar los servicios de Navigator actual, fichas, propuestas, videos y condiciones; agregar herramientas de venta y vínculos a cursos. |
| 6 | Desafíos | Campañas de ventas, metas, condiciones, vigencias, beneficio al cliente, incentivo y cubos. |
| 7 | Mis cubos | Historial, acumulación y desglose: Aprendizaje, Acreditaciones y Comercial. |

## Diseño y catálogo
- Identidad visual propia de Titrack Navigator: preservar el patrón funcional de sistemas TIBOX sin replicar el aspecto de Gestión TI. Barra superior y menú lateral desplegable sobre grafito neutro, fondo blanco y gris muy claro, con los colores extraídos del logo: cian (#02DAF8), azul turquesa (#00A4CD), amarillo (#FCD513), naranja (#FF9D05) y naranja intenso (#FD5412). Usar cian/azul turquesa para la navegación y acciones principales, amarillo y naranja para los acentos; reservar los tonos oscuros y el blanco para contraste y legibilidad. Diseño editorial inspirado en Pinterest: catálogo de cursos en columnas tipo mosaico, portadas de diferentes alturas, tarjetas redondeadas, espacios generosos y jerarquía visual liviana; modo claro/oscuro y buscador global. Mantener tipografía Titillium Web (usa fuente del sistema si la descarga externa no está disponible).
- Aplicar el logo Titrack Navigator entregado por Mercado y Producto, con fondo transparente, sin alterar su diseño; en la demo está en assets/navigator-logo.webp. Usar un sistema coherente de iconos lineales: tablero (Mi espacio), megáfono (Avisos), recorrido (Mi ruta), libro (Aprende), capas (Soluciones), bandera (Desafíos), cubo de marca (Mis cubos) y controles (Administración). Sustituir todos los indicadores de cubos por el ícono multicolor suministrado por Paula, conservando el arte original y eliminando el fondo negro mediante un filtro de transparencia en assets/cubo.svg. Las tres categorías se distinguen por su etiqueta.
- Soluciones genera el menú de forma dinámica con dos niveles: Área → Servicio. Al crear o editar un área o servicio en administración, actualizar automáticamente el menú. Cada servicio mantiene las pestañas Resumen, Qué vender, Cómo vender, Pricing, Experiencia y Material comercial; vincular los cursos relacionados sin duplicar recursos.
- El repositorio consultado es [Sales-Hub](https://github.com/paulafarias0104/Sales-Hub), que se describe como un prototipo previo de TIBOX Navigator. Se reutilizaron sus áreas (Cloud, Microsoft 365, Ciberseguridad, Infraestructura TI, IA y Automatización, Datos y Analítica, Soporte y Operaciones TI y TIBOX Cloud) y avisos de muestra; no equivalen al catálogo productivo. El sistema real requiere inicio de sesión con Microsoft.
- Avisos y novedades: historial, búsqueda, filtro Oferta / Nuevo servicio / Noticia / Interno, detalle y vigencia; máximo 2 destacados y últimos 5 publicados vigentes en Mi espacio. Los avisos vencidos conservan su estado en el historial; borradores reservados para administración. Editor con título, resumen, cuerpo enriquecido, portada, imágenes, tabla, enlace, resaltado y estado.

## Administración (rol autorizado)
- Áreas y servicios: mantener áreas dinámicas, fichas detalladas, materiales y enlaces a cursos.
- Avisos y novedades: crear, editar, publicar, programar, destacar y controlar vigencia; proteger y sanitizar HTML y recursos subidos.
- Catálogo: crear, editar, dejar en borrador, publicar y retirar cursos. Campos: código único, nombre, categoría, nivel, descripción, duración estimada, aprobación mínima, cubos.
- Lecciones: título, orden, contenido de lectura, PDF de estudio y enlace oficial complementario a video o documento. Permitir ingresar manualmente contenido enriquecido, cargar un PDF o combinar ambos. Cada lección debe contar con material de estudio.
- Editor enriquecido: formato de párrafo/títulos, tipografía, tamaño, colores, resaltado, negrita/cursiva/subrayado/tachado, alineación izquierda/centrada/derecha/justificada, listas, sangría, enlaces, tablas editables, imágenes, deshacer/rehacer, copiar y pegar desde documentos. Sanitizar HTML, validar archivos y alojar imágenes en almacenamiento seguro en producción.
- PDF: subir y reemplazar archivos, visualizarlos completos dentro de la lección con visor y opción de abrir/descargar; no exigir convertir el documento en campos de texto. En la demo se guardan archivos de hasta 20 MB en IndexedDB local (si no está disponible, solo durante la sesión); las imágenes del editor se limitan a 600 KB por archivo y 2 MB de contenido por lección. En producción utilizar almacenamiento servidor, controles de acceso y límites configurables.
- Vista previa de lección para Administración antes de publicar.
- Banco de preguntas: pregunta de selección única, alternativas, respuesta correcta, retroalimentación, orden, estado y versión. El MVP puede usar todas las preguntas; posteriormente permitir selección aleatoria de un banco y barajado.
- Carga masiva en tres hojas/plantillas vinculadas por código de curso. Primera fase: CSV UTF-8; segunda fase: Excel .xlsx con hojas Cursos, Lecciones y Preguntas. Validar columnas, campos requeridos, códigos duplicados, referencias y alternativas, mostrar errores por fila y previsualizar antes de confirmar. Importar como borrador. Evitar sobrescrituras accidentales. Mantener log de quién y cuándo importó.
- Mi ruta: asignación individual o por cargo/grupo, fecha límite, periodo, tipo (curso o acreditación), obligatoriedad, estado y porcentaje de avance. Asignar un mismo curso a varios colaboradores sin copiar su contenido.
- Credenciales: fabricante, nombre, ID o evidencia, fecha de obtención/vencimiento, asignación vinculada, estado pendiente/aprobado/rechazado, revisor y observación. Validar en el portal oficial si corresponde. Evitar acreditar el mismo logro dos veces; definir cómo tratar renovaciones.
- Desafíos: nombre, condición medible, universo elegible, servicio/área, fecha de inicio y término, incentivos autorizados, beneficio cliente y cubos variables. Estado borrador/publicado/cerrado, revisión de resultados y referencias CRM.
- Cubos y metas: libro de movimientos con origen, colaborador, categoría, fecha, puntos y clave única. Reportes por persona, categoría y periodo. Correcciones mediante movimientos auditados, no modificación silenciosa de premios anteriores.

## Flujo de evaluación
1. El colaborador ingresa a cada lección desde el curso. No puede marcarla como completada desde el listado. En contenido enriquecido debe llegar al final del lector y confirmar que revisó toda la lectura; si incluye PDF, el documento debe estar disponible en el visor y debe confirmar que lo revisó por completo. Si hay ambos, se exigen ambas confirmaciones. Registrar avance, fecha y estado. El visor nativo en la demo no permite verificar página por página ni demostrar lectura atenta; en producción, si se requiere seguimiento de páginas, implementar un visor PDF controlado (por ejemplo, PDF.js) y registrar avance por página, sin tratarlo como prueba de comprensión.
2. Se habilita la evaluación final. La propuesta inicial es selección única con 4 alternativas, 5–10 preguntas por curso, aprobación configurable (80% sugerido). 
3. En producción el servidor genera un intento que referencia una versión del examen y no envía claves correctas al cliente.
4. El servidor calcula aciertos, nota y aprobación al recibir el envío; guarda preguntas, respuestas, resultado, fecha, número de intento y versión.
5. Si reprueba, puede volver al contenido e intentar nuevamente; definir con José si habrá límite, espera y tipo de retroalimentación. Si aprueba, finaliza Mi ruta y se registra el logro de forma idempotente. Un curso voluntario también puede completar la asignación del mismo curso.
6. Si se actualiza un curso publicado, versionar contenido y prueba: historial de aprobaciones inmutable; definir si una nueva versión exige recertificación.
   
El prototipo usa todas las preguntas y muestra la retroalimentación al enviar. Es demostrativo: no mide consumo real de videos, no prueba comprensión a partir de desplazamiento o confirmación del PDF, ni protege respuestas de forma segura. La producción debe validar permisos y resultados en servidor.

## SSO, permisos y CRM
- Conservar el SSO actual: revisar primero proveedor, flujo, identificador estable de persona (p. ej., subject + issuer), asignación de cuentas y gestión de roles vigente. No crear otro login ni pedir otra contraseña.
- Autorización en servidor: KAM solo accede a su avance, credenciales, intentos e historial; administración autorizada gestiona contenidos y datos del equipo. No confiar en funciones de interfaz o selección de perfil.
- Usar un identificador interno estable de colaborador; relacionar la identidad de Navigator con el identificador del CRM. No usar el nombre como clave.
- Dejar catálogo y recursos existentes en su repositorio/base de datos actual. Vincular soluciones a cursos por ID, sin duplicar documentos.
- El MVP puede validar cumplimiento comercial manualmente con un ID de cotización/prospecto/negocio y registro de aprobación. La fase de integración debe consultar eventos oficiales del CRM y definir reglas por desafío: estado del negocio, fecha, KAM, servicio, vigencia, duplicidades, anulaciones y meta del periodo. Separar la recompensa registrada de su eventual liquidación por Finanzas.
- No exponer documentos de acreditaciones públicamente. Almacenar evidencia con acceso restringido, validación de archivos, límites de tamaño y política de conservación. Logs de cambios y revisiones.
- SSO, integración CRM, persistencia real, almacenamiento de archivos y auditoría requieren revisar repositorio, modelo de datos y entorno de pruebas de Navigator antes de desarrollar.

## Entidades sugeridas
- Usuario (identidad SSO, nombre, permisos, vínculo CRM)
- Curso y versión; Lección; Pregunta y alternativas
- Asignación de ruta (usuario/grupo, curso o credencial, periodo, vencimiento)
- Progreso de lección; Intento y respuestas de evaluación
- Credencial (marca, evidencia, fechas, estado/revisor)
- Desafío y participación (condiciones, cumplimiento, referencia CRM, revisión)
- Meta mensual (usuario, periodo, objetivo, resultado y validación)
- Movimiento de cubos (origen, categoría, valor, clave idempotente)
- Vínculo curso-servicio existente

## Reglas iniciales por validar
- Curso aprobado: 1 cubo, configurable.
- Acreditación aprobada: 3 cubos; solo tras revisión.
- Desafío comercial cumplido: cubos configurables y beneficio independiente.
- Meta mensual: 3 cubos al 100% propuestos; criterios y ponderaciones por confirmar.
- La misma aprobación de curso, credencial, desafío o meta de usuario-periodo genera un único premio.
- Ranking y reconocimientos: criterios, periodo e incentivos por definir con José. No implican pagos automáticos.

## Implementación por etapas
1. Navegación, roles, avisos y novedades, menú jerárquico dinámico y migración visual del catálogo actual a Soluciones. Identificar repositorio, ambiente y pruebas sin tocar producción.
2. Aprende + Mi ruta + administración de cursos y evaluaciones + importación masiva + cubos de aprendizaje.
3. Credenciales de fabricantes + cubos por acreditaciones.
4. Desafíos + metas + validación comercial + reporte de cubos.
5. Integración automatizada CRM y tableros de seguimiento. Definir política comercial y de premios aprobada.

## Criterios de aceptación principales
- El catálogo existente sigue accesible y mantiene sus recursos.
- Un administrador crea curso, lo carga masivamente, añade preguntas y lo publica; usuarios sin permiso no pueden modificarlo.
- Un KAM ve su propia ruta, abre cada lección, llega al final y confirma el contenido completo; solo después de completar todas las lecciones se habilita la evaluación. No puede marcar una lección directamente desde el listado ni ver datos privados de otros.
- Administrador puede crear una lección con texto enriquecido, PDF o ambos; el KAM puede visualizar el contenido completo dentro de la lección y la evaluación permanece bloqueada hasta completar todos los contenidos.
- Una prueba reprobada no entrega cubos; al aprobar se entrega una sola recompensa aun si se reintenta o se repite la petición.
- El administrador valida una acreditación, desafío o meta, y un único movimiento queda auditable.
- Un proceso de carga con datos inválidos no publica ni sobrescribe registros y muestra los errores.
- Los premios monetarios no se generan ni se pagan automáticamente sin el flujo autorizado de validación y Finanzas.
