import './NoLoginHeader.css';
import MuseumMaatjesLogoDark from "../../assets/logos/museummaatjes-logo-dark.svg?react";
import Button from "../../components/Button/Button.jsx";
import NavigationLink from "../../components/NavigationLink/NavigationLink.jsx";
import {NavLink, useNavigate} from "react-router-dom";

function NoLoginHeader() {
    const navigate = useNavigate();
    return (
        <header className="home-header-nologin">
            <div className="inner-container">
                <nav className="home-nav">
                    <NavLink to="/"><MuseumMaatjesLogoDark/></NavLink>
                    <div className="home-nav-links">
                        <NavigationLink
                            linkTo="/inloggen"
                            linkName="Inloggen"
                        />
                        <Button
                            addShadow={false}
                            buttonAction={() => navigate("/registreren")}
                            disabledButton={false}
                            buttonLabel="Registreren"
                            buttonStyle="primary"
                            buttonType="button"
                        />
                    </div>
                </nav>
                <div className="header-hero-content">
                    <h1>Samen kunst ontdekken begint hier</h1>
                    <p className="hero-text">Vind jouw museummaatje en bezoek samen de leukste tentoonstellingen.</p>
                    <Button
                        buttonStyle='alternative'
                        buttonType='button'
                        buttonLabel='Ja, ik meld mij gratis aan'
                        buttonAction={() => { navigate("/registreren")} }
                        disabledButton={false}
                        addShadow={true}
                    />
                </div>
            </div>
        </header>
    );
}

export default NoLoginHeader;
