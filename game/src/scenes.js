// scenes.js — registry: imports the three scene modules, exposes window.Scenes
import alpine from './scene-alpine.js';
import oasis from './scene-oasis.js';
import reef  from './scene-reef.js';

const Scenes=[alpine,oasis,reef];
window.Scenes=Scenes;
export default Scenes;
