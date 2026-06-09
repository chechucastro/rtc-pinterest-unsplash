import { Header } from './layout/Header/Header.js';
import { Footer } from './layout/Footer/Footer.js';
import { MasonryGrid } from './components/MasonryGrid/MasonryGrid.js';
import {
    hasApiKey,
    getPhotos,
    searchPhotos,
    enrichPhotosWithStats,
} from './services/unsplashApi.js';

let initialPhotos = [];
let currentPhotos = [];
let gridContainer = null;
const searchInputRef = { current: null };

const clearSearchInput = () => {
    if (searchInputRef.current) {
        searchInputRef.current.value = '';
    }
};

const renderGrid = (status, photos = [], message = '') => {
    if (!gridContainer) return;

    const newGrid = MasonryGrid({ photos, status, message });
    gridContainer.replaceChildren(newGrid);
};

const loadPhotos = async (photos) => {
    renderGrid('loading');
    try {
        const enriched = await enrichPhotosWithStats(photos);
        currentPhotos = enriched;
        renderGrid('idle', enriched);
    } catch (error) {
        renderGrid('error', [], error.message);
    }
};

const loadInitial = async () => {
    if (!hasApiKey()) {
        renderGrid(
            'error',
            [],
            'Usa la API de Unsplash para obtener fotos. Necesitas una API key.'
        );
        return;
    }

    renderGrid('loading');

    try {
        const photos = await getPhotos();
        initialPhotos = photos;
        currentPhotos = photos;
        const enriched = await enrichPhotosWithStats(photos);
        initialPhotos = enriched;
        currentPhotos = enriched;
        renderGrid('idle', enriched);
    } catch (error) {
        renderGrid('error', [], error.message);
    }
};

const handleSearch = async (query) => {
    if (!hasApiKey()) return;

    renderGrid('loading');

    try {
        const data = await searchPhotos(query);
        const results = data.results || [];

        if (results.length === 0) {
            renderGrid('empty', [], 'No se encontraron imágenes.');
            return;
        }

        await loadPhotos(results);
    } catch (error) {
        renderGrid('error', [], error.message);
    } finally {
        clearSearchInput();
    }
};

const resetToInitial = () => {
    clearSearchInput();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (initialPhotos.length === 0) {
        loadInitial();
        return;
    }

    currentPhotos = [...initialPhotos];
    renderGrid('idle', currentPhotos);
};

// Inicializar la app y cargar la cabecera, el grid y el footer.
export const initApp = (root) => {
    root.replaceChildren();

    const header = Header({
        onSearch: handleSearch,
        onLogoClick: resetToInitial,
        searchInputRef,
    });

    gridContainer = document.createElement('main');
    gridContainer.classList.add('main');

    const footer = Footer();

    root.append(header, gridContainer, footer);
    loadInitial();
};
