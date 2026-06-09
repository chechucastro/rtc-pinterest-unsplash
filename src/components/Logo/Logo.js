import logoSrc from '../../assets/icons/icon_logo_pinterest.svg';
import './Logo.css';

export const Logo = ({ onClick }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('logo');
    button.setAttribute('aria-label', 'Volver al inicio');

    const img = document.createElement('img');
    img.src = logoSrc;
    img.alt = 'Pinterest Logo';
    img.width = 40;
    img.height = 40;
    img.loading = 'lazy';
    img.draggable = false;

    button.appendChild(img);

    if (onClick) {
        button.addEventListener('click', onClick);
    }

    return button;
};
