import './MainFooter.css';
import {getCurrentYear} from "../../helpers/dateCalculator.js";
import MuseumMaatjesLogo from '../../assets/logos/museummaatjes-logo-light.svg?react';
import FacebookIcon from '../../assets/icons/facebook-icon.svg?react';
import InstagramIcon from '../../assets/icons/instagram-icon.svg?react';
import TiktokIcon from '../../assets/icons/tiktok-icon.svg?react';
import {NavLink} from 'react-router-dom';

function MainFooter() {
    return (
        <footer className="site-footer">
            <div className="footer-top">
                <div className="inner-container">
                    <div className="footer-social">
                        <p>
                            Volg ons
                        </p>
                        <ul className="social-icons">
                            <li>
                                <a href="/">
                                    <FacebookIcon />
                                </a>
                            </li>
                            <li>
                                <a href="/">
                                    <InstagramIcon />
                                </a>
                            </li>
                            <li>
                                <a href="/">
                                    <TiktokIcon />
                                </a>
                            </li>
                        </ul>
                    </div>
                        <NavLink to="/" className="footer-logo">
                        <MuseumMaatjesLogo />
                        </NavLink>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="inner-container">
                    <nav className="footer-nav">
                        <ul>
                            <li><NavLink to="/contact">Contact</NavLink></li>
                            <li><NavLink to="/over-ons">Over ons</NavLink></li>
                            <li><NavLink to="/privacy">Privacy</NavLink></li>
                            <li><NavLink to="/cookies">Cookies</NavLink></li>
                        </ul>
                    </nav>

                    <span className="footer-copyright">
                        &copy; Museum maatjes {getCurrentYear()}
                    </span>
                </div>
            </div>
        </footer>
    );
}

export default MainFooter;