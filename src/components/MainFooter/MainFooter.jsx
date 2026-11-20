import './MainFooter.css';
import {getCurrentYear} from "../../helpers/dateCalculator.js";
import MuseumMaatjesLogo from '../../assets/logos/museummaatjes-logo-light.svg?react';
import FacebookIcon from '../../assets/icons/facebook-icon.svg?react';
import InstagramIcon from '../../assets/icons/instagram-icon.svg?react';
import TiktokIcon from '../../assets/icons/tiktok-icon.svg?react';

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

                    <a href="/" className="footer-logo">
                        <MuseumMaatjesLogo />
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="inner-container">
                    <nav className="footer-nav">
                        <ul>
                            <li><a href="/contact">Contact</a></li>
                            <li><a href="/over-ons">Over ons</a></li>
                            <li><a href="/privacy">Privacy</a></li>
                            <li><a href="/cookies">Cookies</a></li>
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