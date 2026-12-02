import './EmptyHeader.css';
import {NavLink} from "react-router-dom";
import MuseumMaatjesLogoDark from "../../assets/logos/museummaatjes-logo-dark.svg?react";
import BackArrow from "../../components/BackArrow/BackArrow.jsx";

function EmptyHeader() {
    return (
        <header className="site-header">
            <div className="inner-container">
                <BackArrow
                    url="/"
                    color="purple
            "/>

                <NavLink to="/"><MuseumMaatjesLogoDark className="site-logo"/></NavLink>
            </div>
        </header>
    )
        ;
}

export default EmptyHeader;