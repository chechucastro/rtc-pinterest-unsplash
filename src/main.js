import './style.css';
import { initApp } from './app.js';
// Centralizar logica fuera del Main.js. 
// Prefiero así para no tener que repetir el 
// codigo de cada componente.

initApp(document.getElementById('app'));
