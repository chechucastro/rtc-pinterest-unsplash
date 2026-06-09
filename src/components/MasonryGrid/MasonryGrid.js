import { Card } from '../Card/Card.js';
import './MasonryGrid.css';

export const MasonryGrid = ({ photos = [], status = 'idle', message = '' }) => {
    const container = document.createElement('section');
    container.classList.add('masonry-section');

    if (status === 'loading') {
        const loader = document.createElement('div');
        loader.classList.add('masonry-section__status');
        loader.innerHTML = '<div class="masonry-section__spinner"></div><p>Cargando imágenes...</p>';
        container.appendChild(loader);
        return container;
    }

    if (status === 'error') {
        const error = document.createElement('div');
        error.classList.add('masonry-section__status', 'masonry-section__status--error');
        error.textContent = message || 'Ha ocurrido un error al cargar las imágenes.';
        container.appendChild(error);
        return container;
    }

    if (status === 'empty') {
        const empty = document.createElement('div');
        empty.classList.add('masonry-section__status');
        empty.textContent = message || 'No se encontraron imágenes.';
        container.appendChild(empty);
        return container;
    }

    const grid = document.createElement('div');
    grid.classList.add('masonry');

    photos.forEach((photo, index) => {
        const item = document.createElement('div');
        item.classList.add('masonry__item');
        item.appendChild(Card({ photo, index }));
        grid.appendChild(item);
    });

    container.appendChild(grid);
    return container;
};
