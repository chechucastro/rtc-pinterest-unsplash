import './Button.css';

export const Button = ({ label, href, className = '' }) => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    link.className = `button ${className}`.trim();
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
};
