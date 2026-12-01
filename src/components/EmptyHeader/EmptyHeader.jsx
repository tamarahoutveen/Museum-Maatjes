import './EmptyHeader.css';
import {NavLink} from "react-router-dom";
import MuseumMaatjesLogoDark from "../../assets/logos/museummaatjes-logo-dark.svg?react";
import BackArrow from "../../components/BackArrow/BackArrow.jsx";

function EmptyHeader() {
    return (
        <header className="simple-header">
            <div className="inner-container">
                <nav className="simple-header-nav">
                    <BackArrow
                        color="purple"
                        url="/"
                    />
                    <NavLink to="/" className="header-logo"><MuseumMaatjesLogoDark/></NavLink>
                </nav>
            </div>
        </header>
    );
}
export default EmptyHeader;