import { Logo } from '../../components/Logo/Logo.js';
import { SearchBar } from '../../components/SearchBar/SearchBar.js';
import { Avatar } from '../../components/Avatar/Avatar.js';
import bellIcon from '../../assets/icons/icon _bell_.svg';
import commentIcon from '../../assets/icons/icon _Comment_Dots_.svg';
import './Header.css';

export const Header = ({ onSearch, onLogoClick, searchInputRef }) => {
    const headerEl = document.createElement('header');
    headerEl.classList.add('header');

    const left = document.createElement('div');
    left.classList.add('header__left');
    left.appendChild(Logo({ onClick: onLogoClick }));

    const nav = document.createElement('nav');
    nav.classList.add('header__nav');
    nav.setAttribute('aria-label', 'Navegación principal');
    nav.innerHTML = `
        <ul class="header__nav-list">
            <li class="header__nav-item"><a href="#" class="header__nav-link header__nav-link--active">Inicio</a></li>
            <li class="header__nav-item"><a href="#" class="header__nav-link">Explorar</a></li>
            <li class="header__nav-item"><a href="#" class="header__nav-link">Crear</a></li>
        </ul>
    `;
    left.appendChild(nav);
    headerEl.appendChild(left);

    const center = document.createElement('div');
    center.classList.add('header__center');
    center.appendChild(SearchBar({ onSearch, inputRef: searchInputRef }));
    headerEl.appendChild(center);

    const right = document.createElement('div');
    right.classList.add('header__right');

    const actions = document.createElement('div');
    actions.classList.add('header__actions');

    const bellBtn = document.createElement('button');
    bellBtn.type = 'button';
    bellBtn.classList.add('header__icon-btn');
    bellBtn.setAttribute('aria-label', 'Notificaciones');
    const bellImg = document.createElement('img');
    bellImg.src = bellIcon;
    bellImg.alt = '';
    bellImg.classList.add('header__icon');
    bellBtn.appendChild(bellImg);

    const commentBtn = document.createElement('button');
    commentBtn.type = 'button';
    commentBtn.classList.add('header__icon-btn');
    commentBtn.setAttribute('aria-label', 'Mensajes');
    const commentImg = document.createElement('img');
    commentImg.src = commentIcon;
    commentImg.alt = '';
    commentImg.classList.add('header__icon');
    commentBtn.appendChild(commentImg);

    actions.append(bellBtn, commentBtn);
    right.append(actions, Avatar({ variant: 'header', initial: 'D' }));
    headerEl.appendChild(right);

    nav.querySelectorAll('.header__nav-link').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            if (link.textContent === 'Inicio') {
                onLogoClick?.();
            }
        });
    });

    return headerEl;
};
