import './Footer.css';

export const Footer = () => {
    const footer = document.createElement('footer');
    footer.classList.add('footer');
    footer.innerHTML = `
        <p>Fotos proporcionadas por <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a></p>
    `;
    return footer;
};
