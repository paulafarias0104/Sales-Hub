# Navigator V2 — propuesta funcional para TIBOX

**Prototipo para revisión de Cristóbal.** Esta carpeta es independiente de la plataforma actual y del index de Sales-Hub. No modifica producción, no contiene credenciales y no sustituye SSO, base de datos o CRM.

## Probar en local

- Descargar o clonar la rama `navigator-v2`.
- Abrir `navigator-v2/index.html` en un navegador moderno, o servir la carpeta mediante un servidor local (ej.: `python3 -m http.server 8000` desde esta carpeta y abrir http://localhost:8000).
- Alternar entre KAM 1, KAM 2 y Administración comercial desde el selector superior. Los datos son ilustrativos; se guardan localmente por navegador. No cargar información confidencial.

## Archivos para reutilizar

| Archivo | Contenido |
|---|---|
| index.html | Estructura, inicio del prototipo y referencias a recursos. |
| styles.css | Diseño claro/oscuro, identidad del logo, mosaicos de cursos, lectura, editor y navegación. |
| app.js | Navegación, catálogos, roles de demostración, avance, evaluaciones, cubos, desafíos, importación CSV y gestión de contenidos. |
| assets/ | Logo y cubo de marca con fondo transparente mediante composición SVG; se conserva el bitmap original. |
| ESPECIFICACION.md | Requisitos, reglas sugeridas, criterios de aceptación y etapas de implementación. |

## Flujo de prueba sugerido

1. En KAM, abrir **Mi ruta** o **Aprende** y entrar a un curso; revisar cada lección y confirmar su lectura.
2. Verificar que no se puede finalizar una lección desde el listado ni rendir la evaluación con lecciones pendientes; aprobar la prueba para obtener cubos.
3. En Administración, crear un curso en borrador, agregar lecciones con texto enriquecido, PDF o ambos, agregar preguntas, previsualizar y publicar.
4. Revisar acreditaciones, desafíos, metas y movimientos de cubos.

## Qué debe implementar Cristóbal para producción

- Reutilizar el SSO y permisos existentes; mover usuarios, datos, progreso, evaluaciones, importaciones, archivos y cubos al backend y a almacenamiento persistente.
- Proteger las respuestas correctas y validar permisos, intentos y asignación de cubos en servidor.
- Mantener áreas, servicios y recursos reales del Navigator; integrar desafíos/metas con CRM y validar aprobaciones comerciales.
- Usar un editor enriquecido mantenible; el editor de demostración usa comandos nativos del navegador. PDFs de hasta 20 MB en la demo mediante IndexedDB (o memoria de sesión). El visor nativo permite lectura dentro de la lección y confirmación manual: no certifica lectura página a página ni comprensión. Para ello evaluar un visor controlado y utilizar la prueba final.
- Revisar seguridad, accesibilidad, compatibilidad visual y políticas de contenidos antes de desplegar.

No fusionar automáticamente a main: la rama sirve de referencia visual y funcional para adaptar al sistema real.

## Mi espacio — Rediseño v3

La vista de inicio mantiene las funciones del prototipo y aplica la propuesta visual revisada: saludo azul marino, tres indicadores independientes, **Avisos y novedades inmediatamente debajo**, acceso a Soluciones, y dos columnas con Tu próxima meta, Desafíos comerciales y Mis credenciales. En móvil las secciones se apilan conservando ese orden.

- Las tarjetas consultan los datos existentes del prototipo; no hay nuevos montos, fechas, metas ni cursos codificados en la vista. Las portadas WebP son recursos temáticos reutilizables.
- Se priorizan los cursos pendientes asignados, los desafíos vigentes y los avisos destacados. Los desafíos futuros se identifican como próximos.
- Los botones abren los módulos existentes. El acceso a Mis credenciales lleva a la sección de acreditaciones existente de Mis cubos.
- No modifica los procesos de almacenamiento, SSO, evaluación ni asignación de cubos. Usar como referencia para incorporar al sistema real sin sustituir sus datos.
- Prueba de lógica y navegación básica sin dependencias: `node navigator-v2/tests/home-smoke.cjs` desde la raíz del repositorio. Antes de integrar, verificar visualmente en navegadores y en el entorno real.
