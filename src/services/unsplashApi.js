const BASE_URL = 'https://api.unsplash.com';
const PER_PAGE = 15;

const getAccessKey = () => import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export const hasApiKey = () => Boolean(getAccessKey());

const request = async (endpoint) => {
    const accessKey = getAccessKey();
    if (!accessKey) {
        throw new Error('Falta VITE_UNSPLASH_ACCESS_KEY. Crea un archivo .env con tu API key.');
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
            Authorization: `Client-ID ${accessKey}`,
            'Accept-Version': 'v1',
        },
    });

    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const message = data.errors?.join(', ') || `Error ${response.status}`;
        throw new Error(message);
    }

    return response.json();
};

export const getPhotos = (page = 1, perPage = PER_PAGE) =>
    request(`/photos?page=${page}&per_page=${perPage}`);

export const searchPhotos = (query, page = 1, perPage = PER_PAGE) =>
    request(`/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`);

export const getPhotoStatistics = (id) =>
    request(`/photos/${id}/statistics`);

export const enrichPhotosWithStats = async (photos) => {
    const statsResults = await Promise.allSettled(
        photos.map((photo) => getPhotoStatistics(photo.id))
    );

    return photos.map((photo, index) => {
        const result = statsResults[index];
        const stats = result.status === 'fulfilled' ? result.value : null;
        return {
            ...photo,
            stats: stats
                ? {
                      views: stats.views?.total ?? null,
                      downloads: stats.downloads?.total ?? null,
                  }
                : { views: null, downloads: null },
        };
    });
};
