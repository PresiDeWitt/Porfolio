import { initializeProjects } from './services/project-handler.js';
import { initializeSkills } from './components/skill-handler.js';

document.addEventListener('DOMContentLoaded', () => {
    initializeProjects();
    initializeSkills();
});
