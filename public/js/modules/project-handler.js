export function initializeProjects() {
    const filtersContainer = document.getElementById('project-filters');
    const projectsContainer = document.getElementById('proyectos-container');

    if (!filtersContainer || !projectsContainer) return;

    fetch('projects.json')
        .then(response => {
            if (!response.ok) throw new Error('Error al cargar los proyectos: ' + response.statusText);
            return response.json();
        })
        .then(data => {
            const allProjects = [];
            const categories = new Set();

            data.asignaturas.forEach(asignatura => {
                categories.add(asignatura.nombre);
                asignatura.proyectos.forEach(proyecto => {
                    allProjects.push({ ...proyecto, categoria: asignatura.nombre });
                });
            });

            filtersContainer.innerHTML = '<button class="filter-btn active" data-filter="all">Todos</button>';
            categories.forEach(category => {
                const btn = document.createElement('button');
                btn.className = 'filter-btn';
                btn.dataset.filter = category;
                btn.textContent = category;
                filtersContainer.appendChild(btn);
            });

            allProjects.forEach(proyecto => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.dataset.category = proyecto.categoria;
                card.innerHTML = `
                    <div class="project-card-content">
                        <h3>${proyecto.nombre}</h3>
                        <p>${proyecto.descripcion}</p>
                        <a href="${proyecto.url}" target="_blank">Ver proyecto</a>
                    </div>
                `;
                projectsContainer.appendChild(card);
            });

            const filterBtns = document.querySelectorAll('.filter-btn');
            const projectCards = document.querySelectorAll('.project-card');

            function filterProjects(filter) {
                projectCards.forEach(card => {
                    card.classList.remove('show');
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.classList.add('show');
                    }
                });
            }

            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    filtersContainer.querySelector('.active').classList.remove('active');
                    btn.classList.add('active');
                    filterProjects(btn.dataset.filter);
                });
            });

            filterProjects('all');
        })
        .catch(error => {
            console.error(error);
            projectsContainer.innerHTML = '<p>No se pudieron cargar los proyectos.</p>';
        });
}
