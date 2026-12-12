import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import speakerNotes from './speakerNotes.json';
import './styles.css';

const slides = [
  { label: 'El problema', title: 'Una autorización. Un riesgo que cambia.', seconds: 111, topic: 'El problema y la regla de administración' },
  { label: 'La controversia', title: '¿Qué debe ser específico?', seconds: 113, topic: 'Qué significa una autorización específica' },
  { label: 'Deudas propias y ajenas', title: '¿De quién es la deuda?', seconds: 117, topic: 'Deudas propias y cauciones por deudas ajenas' },
  { label: 'Después de la firma', title: 'El conflicto continúa.', seconds: 112, topic: 'Riesgos durante el crédito y en la ejecución' },
  { label: 'Conclusión', title: 'El tiempo cambia el riesgo.', seconds: 103, topic: 'Balance de las dificultades y conclusión' },
];

const sources = [
  { name: 'Código Civil', detail: 'Arts. 1749, 1750, 1757, 2413, 2414 y 2430. Concordancias: arts. 137, 150, 1723, 1754 y 2428.', href: 'https://www.bcn.cl/leychile/navegar?idNorma=172986' },
  { name: 'Corte Suprema, rol N.º 491-2007', detail: '15 de julio de 2008. Chávez con CorpBanca y otro. Considerandos 4.º a 15.º y voto disidente de Sergio Muñoz. Reproducción del texto judicial en JurisChile; no copia oficial.', href: 'https://www.jurischile.com/2008/07/hipoteca-autorizacin-de-mujer-debe-ser.html' },
  { name: 'Ley N.º 19.496, artículo 17 D', detail: 'Contratación de consumo y alzamiento. Concordar con sus modificaciones, incluida la Ley N.º 21.718, artículo 6.', href: 'https://www.bcn.cl/leychile/navegar?idNorma=61438' },
  { name: 'Código de Procedimiento Civil', detail: 'Arts. 434, 437, 438 y 758 y siguientes: presupuestos de ejecución y desposeimiento.', href: 'https://www.bcn.cl/leychile/navegar?idNorma=22740' },
];

const fmt = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
const initialSlide = () => Math.max(0, Math.min(4, (Number(location.hash.match(/diapositiva-(\d)/)?.[1]) || 1) - 1));

function Icon({ name, size = 20 }) {
  const paths = {
    left: <path d="m14 5-7 7 7 7" />,
    right: <path d="m10 5 7 7-7 7" />,
    expand: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    note: <><path d="M14 3H5v18h14V8zM14 3v5h5M8 12h8M8 16h6" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    book: <><path d="M12 5v16M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2z" /></>,
    play: <path d="m8 4 12 8-12 8z" />,
    pause: <path d="M8 4v16M16 4v16" />,
    reset: <><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6" /></>,
    print: <><path d="M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7zM17 11h1" /></>,
    house: <><path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3M12 17h.01" /></>,
    menu: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Eyebrow({ children }) { return <div className="eyebrow"><span className="tiny-line" />{children}</div>; }
function Citation({ children }) { return <div className="citation">{children}</div>; }

function SlideContent({ index }) {
  if (index === 0) return <div className="intro-layout">
    <div className="intro-main">
      <Eyebrow>Sociedad conyugal y garantía general hipotecaria</Eyebrow>
      <h1>Una autorización.<br />Un riesgo que <em>cambia.</em></h1>
      <p className="opening-case">El crédito de la vivienda está pagado.<br />{' '}El banco sostiene que la casa sigue garantizando otras deudas.</p>
      <div className="main-question"><span>LA PREGUNTA</span><p>¿Qué autorizó la cónyuge al firmar?</p></div>
    </div>
    <aside className="intro-aside">
      <svg className="tension-art" viewBox="0 0 480 520" fill="none" aria-hidden="true"><path d="M64 470V180C64 91 135 20 224 20s160 71 160 160v290" /><path d="M109 520V231c0-89 71-160 160-160s160 71 160 160v289" /><path d="M154 520V282c0-89 71-160 160-160s160 71 160 160v238" /></svg>
      <div className="definition"><span className="micro">GARANTÍA GENERAL</span><p>Obligaciones presentes<br /><strong>y futuras.</strong></p></div>
      <div className="intersection"><span />frente a<span /></div>
      <div className="definition"><span className="micro">ARTÍCULO 1749</span><p>Una autorización<br /><strong>específica.</strong></p></div>
    </aside>
    <Citation>Código Civil, arts. 1749 y 2413 · Inmueble social, administración ordinaria.</Citation>
  </div>;

  if (index === 1) return <div className="content-layout">
    <Eyebrow>01 / La autorización y su alcance</Eyebrow>
    <h1>¿Qué debe ser <em>específico?</em></h1>
    <p className="subtitle">La hipoteca sobre un inmueble o también la obligación garantizada.</p>
    <div className="comparison">
      <section className="position majority"><div className="position-label">LA MAYORÍA</div><h2>El acto y el inmueble</h2><p>En el caso, consideró suficiente la autorización para hipotecar el inmueble determinado.</p><div className="position-end">Admite la cobertura de obligaciones futuras.</div></section>
      <section className="position dissent"><div className="position-label">LA DISIDENCIA</div><h2>También la obligación</h2><p>El ministro Sergio Muñoz exigió identificar la obligación concreta garantizada.</p><div className="position-end">Refuerza el control del endeudamiento futuro.</div></section>
    </div>
    <p className="insight"><span>LA TENSIÓN</span> Conocer qué bien se arriesga no equivale necesariamente a conocer cuánto puede aumentar la deuda.</p>
    <Citation>Corte Suprema, 15 de julio de 2008, rol N.º 491-2007. Mayoría y voto disidente. Fuente: reproducción del texto judicial en JurisChile.</Citation>
  </div>;

  if (index === 2) return <div className="content-layout">
    <Eyebrow>02 / Las facultades del administrador</Eyebrow>
    <h1>¿De quién es <em>la deuda?</em></h1>
    <p className="subtitle">Una deuda personal y una garantía por deuda ajena tienen efectos distintos.</p>
    <div className="debt-comparison">
      <section className="debt-card"><span className="case-number">A</span><h2>El marido obtiene<br />un crédito personal</h2><p>Puede estar comprendido en la hipoteca previamente autorizada.</p><div className="legal-tag">Art. 1750 <span>Bienes propios y sociales</span></div></section>
      <div className="versus">≠</div>
      <section className="debt-card business"><span className="case-number">B</span><h2>El marido garantiza<br />una deuda de la empresa</h2><p>La empresa es un tercero con personalidad jurídica distinta.</p><div className="legal-tag">Art. 1749 <span>Autorización para comprometer bienes sociales</span></div></section>
    </div>
    <p className="insight"><span>LA DIFICULTAD</span> La cobertura de la hipoteca y las facultades del administrador son cuestiones distintas.</p>
    <Citation>Código Civil, arts. 1749 y 1750. La eficacia de la caución posterior y su cobertura requieren un examen propio.</Citation>
  </div>;

  if (index === 3) return <div className="content-layout">
    <Eyebrow>03 / Vigencia y ejecución de la garantía</Eyebrow>
    <h1>El conflicto <em>continúa.</em></h1>
    <p className="subtitle">Lo que ocurre después de la firma puede cambiar la exposición del inmueble.</p>
    <div className="timeline">
      <section><div className="timeline-top"><span>01</span><div /></div><h2>Durante<br />el crédito</h2><p>Nuevas deudas y reprogramaciones pueden modificar el riesgo.</p></section>
      <section><div className="timeline-top"><span>02</span><div /></div><h2>Al pagar el<br />préstamo inicial</h2><p>La casa puede seguir garantizando otras obligaciones comprendidas.</p></section>
      <section><div className="timeline-top"><span>03</span></div><h2>Al ejecutar<br />la hipoteca</h2><p>Puede discutirse la autorización, la cobertura de la deuda o ambas.</p></section>
    </div>
    <div className="two-questions"><p><span>VALIDEZ</span>¿La hipoteca fue válidamente autorizada?</p><div /><p><span>COBERTURA</span>¿La deuda cobrada está comprendida?</p></div>
    <Citation>Código Civil, arts. 1757, 2412 y 2430. Ley N.º 19.496, art. 17 D. CPC, arts. 434, 437, 438 y 758 y ss.</Citation>
  </div>;

  return <div className="conclusion-layout">
    <Eyebrow>04 / Conclusión del análisis</Eyebrow>
    <h1>El tiempo cambia<br /><em>el riesgo.</em></h1>
    <div className="conclusion-body">
      <p>La principal dificultad es compatibilizar una autorización prestada en un momento determinado con una garantía cuyo riesgo puede cambiar durante años.</p>
      <div className="risk-sequence"><div><span className="sequence-dot" /><span className="micro">AL CONSTITUIR LA HIPOTECA</span><strong>Autorización específica</strong></div><div><span className="sequence-dot" /><span className="micro">DURANTE SU VIGENCIA</span><strong>Obligaciones futuras</strong></div><div><span className="sequence-dot" /><span className="micro">SOBRE EL PATRIMONIO FAMILIAR</span><strong>Una exposición que puede aumentar</strong></div></div>
    </div>
    <p className="closing-line">La cláusula facilita el crédito, pero puede reducir la intervención efectiva de la cónyuge sobre el riesgo posterior.</p>
    <p className="good-practices"><span>BUENAS PRÁCTICAS</span>Explicar la cobertura. Acordar un monto máximo. Revisar la autorización para deudas ajenas.</p>
    <Citation>Sociedad conyugal y cláusula de garantía general hipotecaria. Síntesis del análisis y del guion de exposición.</Citation>
  </div>;
}

function App() {
  const [index, setIndex] = useState(initialSlide);
  const [panel, setPanel] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [fullscreen, setFullscreen] = useState(Boolean(document.fullscreenElement));
  const dialog = useRef(null);
  const notesBody = useRef(null);
  const [notice, setNotice] = useState('');
  const [pointerActive, setPointerActive] = useState(true);
  const current = slides[index];
  const go = (n) => setIndex(Math.max(0, Math.min(slides.length - 1, n)));

  useEffect(() => {
    let timeout;
    const reveal = () => {
      setPointerActive(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setPointerActive(false), 2200);
    };
    reveal();
    window.addEventListener('pointermove', reveal);
    window.addEventListener('pointerdown', reveal);
    return () => { clearTimeout(timeout); window.removeEventListener('pointermove', reveal); window.removeEventListener('pointerdown', reveal); };
  }, []);

  useEffect(() => { history.replaceState(null, '', `#diapositiva-${index + 1}`); document.title = `${index + 1}. ${current.label} — Sociedad conyugal`; notesBody.current?.scrollTo(0, 0); }, [index]);
  useEffect(() => { const hash = () => setIndex(initialSlide()); window.addEventListener('hashchange', hash); return () => window.removeEventListener('hashchange', hash); }, []);
  useEffect(() => {
    if (!running) return;
    const initial = elapsed;
    const start = performance.now();
    const interval = setInterval(() => setElapsed(initial + Math.floor((performance.now() - start) / 1000)), 200);
    return () => clearInterval(interval);
  }, [running]);
  useEffect(() => {
    const update = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);
  const toggleFullscreen = async () => {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
    catch { setNotice('La pantalla completa no está disponible en este navegador.'); }
  };
  useEffect(() => {
    if (panel && !dialog.current.open) dialog.current.showModal();
    if (!panel && dialog.current.open) dialog.current.close();
  }, [panel]);
  useEffect(() => {
    const keydown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
      if (dialog.current?.open) return;
      if (['ArrowRight', 'PageDown', ' '].includes(event.key) && (event.key !== ' ' || event.target.tagName !== 'BUTTON')) { event.preventDefault(); go(index + 1); }
      else if (['ArrowLeft', 'PageUp'].includes(event.key)) { event.preventDefault(); go(index - 1); }
      else if (event.key === 'Home') { event.preventDefault(); go(0); }
      else if (event.key === 'End') { event.preventDefault(); go(4); }
      else if (/^[1-5]$/.test(event.key)) go(Number(event.key) - 1);
      else if (event.key.toLowerCase() === 'n') setPanel('notes');
      else if (event.key.toLowerCase() === 'g') setPanel('overview');
      else if (event.key.toLowerCase() === 'f') toggleFullscreen();
      else if (event.key.toLowerCase() === 'm') setPanel('controls');
      else if (event.key === '?') setPanel('help');
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, [index, panel]);

  return <>
    <div className={`presentation slide-${index + 1} ${index === 4 ? 'dark-slide' : ''}`}>
      <main id="slide-content" className="slide-stage" aria-label={`Diapositiva ${index + 1}: ${current.title}`}>
        <div key={index} className="slide-entrance"><SlideContent index={index} /></div>
      </main>
    </div>
    <nav className={`corner-navigation ${index === 4 ? 'on-dark' : ''}`} aria-label="Navegación de la presentación">
      <button aria-label="Diapositiva anterior" title="Anterior · ←" disabled={index === 0} onClick={() => go(index - 1)}><Icon name="left" size={18} /></button>
      <button aria-label="Diapositiva siguiente" title="Siguiente · →" disabled={index === 4} onClick={() => go(index + 1)}><Icon name="right" size={18} /></button>
    </nav>
    <button className={`controls-launcher ${pointerActive && !panel ? 'is-visible' : ''} ${index === 4 ? 'on-dark' : ''}`} aria-label="Abrir controles (M)" title="Controles · M" onClick={() => setPanel('controls')}><Icon name="menu" size={22} /></button>
    <div className="live-status" role="status">{notice}</div>

    <dialog ref={dialog} className={`panel panel-${panel}`} onCancel={() => setPanel(null)} onClick={(event) => { if (event.target === event.currentTarget) setPanel(null); }} aria-labelledby="panel-title">
      <div className="panel-inner"><div className="panel-header"><div><span className="micro">PRESENTACIÓN</span><h2 id="panel-title">{({ controls: 'Controles', notes: 'Notas del guion', sources: 'Fuentes y fundamento', overview: 'Las cinco diapositivas', help: 'Atajos y presentación' })[panel]}</h2></div><button className="icon-button" aria-label="Cerrar panel" onClick={() => setPanel(null)}><Icon name="close" /></button></div>
      <div className="panel-body" ref={notesBody}>
        {panel === 'controls' && <><div className="control-heading"><div><span className="micro">DIAPOSITIVA 0{index + 1} / 05</span><h3>{current.label}</h3></div><span>{fmt(current.seconds)} de referencia</span></div><div className="control-navigation"><button onClick={() => go(index - 1)} disabled={index === 0} aria-label="Diapositiva anterior"><Icon name="left" />Anterior</button><button onClick={() => go(index + 1)} disabled={index === 4} aria-label="Diapositiva siguiente">Siguiente<Icon name="right" /></button></div><div className="control-grid"><button onClick={() => setPanel('overview')}><Icon name="grid" />Diapositivas</button><button onClick={() => setPanel('notes')}><Icon name="note" />Notas del guion</button><button onClick={() => setPanel('sources')}><Icon name="book" />Fuentes</button><button onClick={() => window.print()}><Icon name="print" />Guardar como PDF</button><button onClick={() => { toggleFullscreen(); setPanel(null); }}><Icon name="expand" />{fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}</button><button onClick={() => setPanel('help')}><Icon name="help" />Atajos de teclado</button></div><div className={`rehearsal ${elapsed >= 600 ? 'over-time' : elapsed >= 556 ? 'near-time' : ''}`}><button onClick={() => setRunning(!running)} aria-label={running ? 'Pausar cronómetro' : 'Iniciar cronómetro'}><Icon name={running ? 'pause' : 'play'} size={17} />{running ? 'Pausar ensayo' : elapsed ? 'Continuar ensayo' : 'Ensayar'}</button><span className="clock" role="timer" aria-label={`Tiempo transcurrido: ${fmt(elapsed)}`}>{fmt(elapsed)}<span> / 10:00</span></span><button aria-label="Reiniciar cronómetro" onClick={() => { setRunning(false); setElapsed(0); }}><Icon name="reset" size={17} /></button></div><p className="notes-hint">Usa ← y → para avanzar. Pulsa M para abrir los controles. El botón de la esquina desaparece cuando dejas de mover el puntero.</p></>}
        {panel === 'notes' && <><div className="notes-meta"><span>Persona {index + 1} · {fmt(current.seconds)} de referencia</span><span>Texto para decir en voz alta</span></div><h3>{current.topic}</h3><div className="spoken-notes">{speakerNotes[index].text.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div><p className="notes-hint">El guion de cinco personas dura aproximadamente 9:16 a 115 palabras por minuto, con pausas previstas. El reparto para tres personas está en el documento Word correspondiente y dura aproximadamente 9:05. Estos tiempos requieren ensayo.</p><div className="notes-nav"><button disabled={index === 0} onClick={() => go(index - 1)}>← Notas anteriores</button><button disabled={index === 4} onClick={() => go(index + 1)}>Notas siguientes →</button></div></>}
        {panel === 'sources' && <><p className="panel-intro">Las referencias corresponden al análisis y a los guiones del equipo. La comparación jurisprudencial distingue la decisión de mayoría y la disidencia; no afirma que exista una respuesta uniforme.</p><div className="source-list">{sources.map((source, i) => <a key={source.name} href={source.href} target="_blank" rel="noreferrer"><span className="source-index">0{i + 1}</span><div><h3>{source.name} <span>↗</span></h3><p>{source.detail}</p></div></a>)}</div><p className="notes-hint">Fecha de consulta del material jurídico: 11 de diciembre de 2026. El documento de análisis conserva las notas al pie y el desarrollo completo.</p></>}
        {panel === 'overview' && <div className="overview-grid">{slides.map((slide, i) => <button key={slide.label} className={index === i ? 'selected' : ''} onClick={() => { go(i); setPanel(null); }}><span className="overview-number">0{i + 1}</span><h3>{slide.title}</h3><span className="overview-footer">{slide.label}<span>{fmt(slide.seconds)}</span></span></button>)}</div>}
        {panel === 'help' && <><p className="panel-intro">Las diapositivas avanzan manualmente. El cronómetro es independiente y no cambia de diapositiva.</p><dl className="shortcuts"><div><dt><kbd>←</kbd><kbd>→</kbd></dt><dd>Anterior y siguiente</dd></div><div><dt><kbd>Espacio</kbd></dt><dd>Siguiente diapositiva</dd></div><div><dt><kbd>1</kbd> a <kbd>5</kbd></dt><dd>Ir directamente a una diapositiva</dd></div><div><dt><kbd>M</kbd></dt><dd>Abrir los controles</dd></div><div><dt><kbd>N</kbd></dt><dd>Abrir notas del guion</dd></div><div><dt><kbd>G</kbd></dt><dd>Ver todas las diapositivas</dd></div><div><dt><kbd>F</kbd></dt><dd>Entrar o salir de pantalla completa</dd></div><div><dt><kbd>Inicio</kbd><kbd>Fin</kbd></dt><dd>Primera y última diapositiva</dd></div><div><dt><kbd>Esc</kbd></dt><dd>Cerrar un panel</dd></div></dl><p className="notes-hint">Para exportar, abre Controles y elige Guardar como PDF. Se imprimen las cinco diapositivas, sin controles ni notas.</p></>}
      </div></div>
    </dialog>
    <div className="print-deck" aria-hidden="true">{slides.map((slide, i) => <section key={slide.label} className={`print-page slide-${i + 1} ${i === 4 ? 'dark-slide' : ''}`}><SlideContent index={i} /></section>)}</div>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
