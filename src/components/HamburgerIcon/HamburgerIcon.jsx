import './HamburgerIcon.css';

function HamburgerIcon({ onClick, isOpen = false }) {
    return (
        <button
            type="button"
            className={`hamburger-button ${isOpen ? 'is-open' : ''}`.trim()}
            onClick={onClick}
        >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
        </button>
    );
}

export default HamburgerIcon;