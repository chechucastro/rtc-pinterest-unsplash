import './Avatar.css';

export const Avatar = ({ src, alt, initial, colorIndex = 0, variant = 'card' }) => {
    const avatar = document.createElement('div');
    avatar.classList.add('avatar', `avatar--${variant}`);

    if (variant === 'header') {
        avatar.classList.add('avatar--header');
        avatar.textContent = initial || 'D';
        return avatar;
    }

    avatar.classList.add(`avatar--color-${colorIndex % 4}`);

    if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = alt || 'User avatar';
        img.loading = 'lazy';
        img.classList.add('avatar__image');
        avatar.appendChild(img);
    } else if (initial) {
        avatar.textContent = initial;
    }

    return avatar;
};
