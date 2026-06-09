import { Avatar } from '../Avatar/Avatar.js';
import { Button } from '../Button/Button.js';
import { formatDate } from '../../utils/formatDate.js';
import uploadIcon from '../../assets/icons/icon _upload_share_.svg';
import heartIcon from '../../assets/icons/icon_emoji _heart_.png';
import './Card.css';

const formatCount = (value) => {
    if (value === null || value === undefined) return '—';
    if (value >= 1000) return `+${Math.floor(value / 1000)}k`;
    return String(value);
};

export const Card = ({ photo, index = 0 }) => {
    const card = document.createElement('article');
    card.classList.add('card');

    const imageWrapper = document.createElement('div');
    imageWrapper.classList.add('card__image-wrapper');

    const img = document.createElement('img');
    img.src = photo.urls?.small || photo.urls?.regular;
    img.alt = photo.alt_description || photo.description || 'Unsplash photo';
    img.loading = 'lazy';
    img.classList.add('card__image');
    imageWrapper.appendChild(img);

    const overlay = document.createElement('div');
    overlay.classList.add('card__overlay');

    const viewsBadge = document.createElement('span');
    viewsBadge.classList.add('card__badge', 'card__badge--views');
    viewsBadge.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
        </svg>
        ${formatCount(photo.stats?.views)}
    `;

    const likesBadge = document.createElement('span');
    likesBadge.classList.add('card__badge', 'card__badge--likes');
    const heartImg = document.createElement('img');
    heartImg.src = heartIcon;
    heartImg.alt = '';
    heartImg.classList.add('card__heart-icon');
    likesBadge.appendChild(heartImg);
    likesBadge.append(` ${formatCount(photo.stats?.downloads)}`);

    const visitButton = Button({
        label: 'Visitar',
        href: photo.links?.html || '#',
        className: 'card__visit-btn',
    });

    overlay.append(viewsBadge, likesBadge, visitButton);
    imageWrapper.appendChild(overlay);

    const avatar = Avatar({
        src: photo.user?.profile_image?.medium,
        alt: photo.user?.name,
        colorIndex: index,
        variant: 'card',
    });
    imageWrapper.appendChild(avatar);

    card.appendChild(imageWrapper);

    const meta = document.createElement('div');
    meta.classList.add('card__meta');

    const name = document.createElement('p');
    name.classList.add('card__name');
    name.textContent = photo.user?.name || 'Unknown';

    const dateRow = document.createElement('div');
    dateRow.classList.add('card__date-row');

    const uploadImg = document.createElement('img');
    uploadImg.src = uploadIcon;
    uploadImg.alt = '';
    uploadImg.classList.add('card__upload-icon');

    const date = document.createElement('span');
    date.classList.add('card__date');
    date.textContent = formatDate(photo.created_at);

    dateRow.append(uploadImg, date);
    meta.append(name, dateRow);
    card.appendChild(meta);

    return card;
};
