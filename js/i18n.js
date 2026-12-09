import {S,$$} from './state.js';
const D={
 es:{
  home:'Inicio',memory:'Memoria',adventures:'Aventuras',agenda:'Axenda',home_tagline:'Un lugar, siglos de historias.',home_explore:'Mapa y patrimonio',home_routes:'Visitas con audioguía',home_memory:'Historia, oficios y tradiciones',home_adventures:'Rastrexos, juegos y retos',home_agenda:'Actividades, eventos e inscripciones',adventures_pending:'Aventuras en preparación',adventures_note:'Aquí encontrarás los rastrexos y juegos cuando estén publicados.',agenda_pending:'Sin actividades publicadas',agenda_note:'Las actividades de la asociación se mostrarán aquí cuando se confirme su programación.',
  explore:'Explorar',routes:'Rutas',field:'Campo',more:'Más',search:'Buscar en A Lamosa…',
  visitor:'Visitante',research:'Investigación',nearby:'Cerca de mí',favorites:'Favoritos',
  layers:'Capas',map:'Mapa',satellite:'Satélite',offline:'Offline',listen:'Escuchar',
  info:'Información',sources:'Fuentes',startRoute:'Iniciar ruta',stopRoute:'Finalizar',
  contributions:'Aportar información',diagnostic:'Diagnóstico',language:'Idioma',mode:'Modo',
  stories:'Historias',timeline:'Línea del tiempo',downloadOffline:'Descargar A Lamosa offline',
  importGpx:'Importar GPX',exportWork:'Exportar trabajo',fieldTools:'Herramientas de campo',
  publicData:'Contenido público',pending:'Pendiente de verificar',appearance:'Apariencia',directions:'Cómo llegar',share:'Compartir',withPhoto:'Con foto'
 },
 gl:{
  home:'Inicio',memory:'Memoria',adventures:'Aventuras',agenda:'Axenda',home_tagline:'Un lugar, séculos de historias.',home_explore:'Mapa e patrimonio',home_routes:'Visitas con audioguía',home_memory:'Historia, oficios e tradicións',home_adventures:'Rastrexos, xogos e retos',home_agenda:'Actividades, eventos e inscricións',adventures_pending:'Aventuras en preparación',adventures_note:'Aquí atoparás os rastrexos e xogos cando estean publicados.',agenda_pending:'Sen actividades publicadas',agenda_note:'As actividades da asociación amosaranse aquí cando se confirme a súa programación.',
  explore:'Explorar',routes:'Roteiros',field:'Campo',more:'Máis',search:'Buscar na Lamosa…',
  visitor:'Visitante',research:'Investigación',nearby:'Preto de min',favorites:'Favoritos',
  layers:'Capas',map:'Mapa',satellite:'Satélite',offline:'Sen conexión',listen:'Escoitar',
  info:'Información',sources:'Fontes',startRoute:'Comezar roteiro',stopRoute:'Rematar',
  contributions:'Achegar información',diagnostic:'Diagnóstico',language:'Idioma',mode:'Modo',
  stories:'Historias',timeline:'Liña do tempo',downloadOffline:'Descargar A Lamosa sen conexión',
  importGpx:'Importar GPX',exportWork:'Exportar traballo',fieldTools:'Ferramentas de campo',
  publicData:'Contido público',pending:'Pendente de verificar',appearance:'Aparencia',directions:'Como chegar',share:'Compartir',withPhoto:'Con foto'
 }
};
export const t=k=>D[S.lang]?.[k]||D.es[k]||k;
export function applyI18n(){
  $$('[data-i18n]').forEach(e=>{const k=e.dataset.i18n;if(k)e.textContent=t(k);});
  $$('[data-i18n-placeholder]').forEach(e=>{const k=e.dataset.i18nPlaceholder;if(k)e.placeholder=t(k);});
  document.documentElement.lang=S.lang==='gl'?'gl':'es';
}
