# Sociedad conyugal y garantía general hipotecaria

Presentación local en React de cinco diapositivas, basada en el análisis y los guiones de esta carpeta. El eje es la tensión entre la autorización específica y el riesgo de las deudas futuras. El cierre es una conclusión analítica.

El diseño ocupa toda la pantalla, sin encabezado ni pie. Usa tipografía Geist, espacio en blanco, composiciones abiertas y geometría tenue. La presentación de Lexy se tomó como inspiración de estilo; no se incorporaron su marca ni sus contenidos.

## Abrir la presentación

En Windows, abrir **Iniciar presentacion.bat**. Se inicia un servidor local y se abre el navegador. Mantener abierta la terminal mientras se presenta; cerrarla detiene el servidor.

También se puede ejecutar desde esta carpeta:

```powershell
npm install
npm run dev
```

Se requiere Node.js 20.19 o superior dentro de la versión 20, o Node.js 22.12 o superior. Las dependencias ya se instalaron al preparar este proyecto. La presentación y sus fuentes tipográficas funcionan sin servicios externos; los enlaces jurídicos requieren internet.

## Controles

- Flechas izquierda y derecha: cambiar diapositiva.
- Espacio: siguiente diapositiva.
- Teclas 1 a 5: ir a una diapositiva.
- N: abrir las notas con el texto del guion de cinco personas.
- M: abrir el menú de controles. También se puede mover el puntero y pulsar el botón de tres puntos en la esquina inferior derecha; se oculta al dejar de moverlo.
- G: abrir el índice visual.
- F: pantalla completa.
- Escape: cerrar un panel.
- Controles → Ensayar: iniciar o pausar el cronómetro. No cambia automáticamente de diapositiva.
- Controles → Guardar como PDF: imprimir o guardar las cinco diapositivas como PDF, sin controles ni notas.

El material visible y las notas comparten el contenido de los Word. Las notas siguen el reparto de cinco personas. El guion para tres personas está en el Word correspondiente. Las duraciones son estimaciones que requieren ensayo: aproximadamente 9:16 y 9:05 respectivamente, a 115 palabras por minuto, incluidas las pausas previstas. El cronómetro marca la referencia de 9:16 y el límite de 10 minutos.

## Editar y compilar

- `src/main.jsx`: contenido de las diapositivas e interacción.
- `src/styles.css`: diseño, adaptación a pantallas e impresión.
- `src/speakerNotes.json`: texto completo de cada intervención.
- `npm run build`: genera la versión de producción en `dist`.
- `npm run preview`: sirve localmente la versión compilada.
- `npm test`: comprueba navegación, notas, cronómetro, diseño móvil y exportación impresa con Playwright. Si falta el navegador de prueba: `npx playwright install chromium`.

La fuente jurisprudencial está identificada como reproducción del texto de la sentencia. Las referencias completas se consultan con el botón Fuentes y en el documento de análisis.
