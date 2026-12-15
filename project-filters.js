// Additive project navigation; existing tabs and read-more handlers stay intact.
(() => {
    const projects = document.getElementById('projects');
    if (!projects) return;
    const controls = projects.querySelector('.project-filter-bar');
    const buttons = [...projects.querySelectorAll('[data-project-filter]')];
    const cards = [...projects.querySelectorAll('.card-grid > .card')];
    const status = projects.querySelector('.project-filter-status');
    if (!controls || !buttons.length || !cards.length || !status) return;

    const matches = (card, category) => category === 'all' ||
        (card.dataset.categories || '').split(/\s+/).includes(category);

    function selectFilter(selected) {
        const category = selected.dataset.projectFilter;
        let visible = 0;
        cards.forEach(card => {
            card.hidden = !matches(card, category);
            if (!card.hidden) visible++;
        });
        buttons.forEach(button => {
            const active = button === selected;
            button.classList.toggle('is-selected', active);
            button.setAttribute('aria-pressed', String(active));
        });
        const label = selected.dataset.filterLabel;
        status.textContent = category === 'all'
            ? `Showing all ${cards.length} projects`
            : `Showing ${visible} of ${cards.length} projects · ${label}`;
    }

    buttons.forEach(button => {
        const count = cards.filter(card => matches(card, button.dataset.projectFilter)).length;
        button.querySelector('.filter-count').textContent = count;
        button.addEventListener('click', () => selectFilter(button));
    });
    selectFilter(buttons.find(button => button.dataset.projectFilter === 'all'));
    controls.hidden = false;
})();
