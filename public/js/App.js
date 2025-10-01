import { initializeProjects } from './modules/project-handler.js';
import { initializeSkills } from './modules/skill-handler.js';
import { initializeHeroAnimation } from './modules/hero-animator.js';

document.addEventListener('DOMContentLoaded', () => {
    // Inicializa la animación de escritura en el "hero"
    initializeHeroAnimation();

    // Inicializa la lógica para cargar y filtrar proyectos
    initializeProjects();
    
    // Inicializa la lógica para filtrar las habilidades con animación
    initializeSkills();
});
