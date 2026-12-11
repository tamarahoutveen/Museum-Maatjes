import './MainHeader.css';
import MuseumMaatjesLogoDark from '../../assets/logos/museummaatjes-logo-dark.svg?react';
import UserIcon from '../../assets/icons/user-icon.svg?react';
import NotificationsIcon from '../../assets/icons/notification-icon-normal.svg?react';
import NewNotificationsIcon from '../../assets/icons/notification-icon-new.svg?react';
import {NavLink, useNavigate} from 'react-router-dom';
import Button from "../Button/Button.jsx";
import HamburgerIcon from "../HamburgerIcon/HamburgerIcon.jsx";
import {useState} from "react";

function MainHeader({isLoggedIn = false, hasNewNotifications = false, isOverlayMenu = false}) {
    const navigate = useNavigate();
    const [isOpen, toggleIsOpen] = useState(false);
    const headerClassName = [
        "site-header",
        !isLoggedIn ? "no-login-header" : "",
        isOverlayMenu ? "site-header--overlay" : "",
    ].filter(Boolean).join(" ");

    function toggleMenu() {
        if (isOpen === true) {
            toggleIsOpen(false);
        } else {
            toggleIsOpen(true);
        }
    }

    function closeMenu() {
        toggleIsOpen(false);
    }

    return (

        <header className={headerClassName}>
            <NavLink to="/" className="site-logo"><MuseumMaatjesLogoDark/></NavLink>
            {isLoggedIn === true ? (
                    <>
                        <HamburgerIcon
                            onClick={() => toggleMenu()}
                            isOpen={isOpen}/>
                        <nav className={isOpen ? "main-nav is-open" : "main-nav"}>
                            <ul>
                                <li><NavLink to="/" onClick={()=> closeMenu()}>Home</NavLink></li>
                                <li><NavLink to="/museumoproepjes" onClick={()=> closeMenu()}>Museumuitjes zoeken</NavLink></li>
                                <li><NavLink to="/agenda" onClick={()=> closeMenu()}>Jouw Agenda</NavLink></li>
                                <li><NavLink to="/berichten" onClick={()=> closeMenu()}>Berichten</NavLink></li>
                                <li className="icon-item">
                                    <NavLink to="/notificaties" onClick={()=> closeMenu()}>
                                    <span className="nav-icon">
                                    {hasNewNotifications ? <NewNotificationsIcon/> : <NotificationsIcon/>}
                                    </span>
                                        <span className="nav-label">
                                            Notificaties
                                        </span>
                                    </NavLink>
                                </li>
                                <li className="icon-item">
                                    <NavLink to="/profiel" onClick={()=> closeMenu()}>
                                        <span className="nav-icon">
                                        <UserIcon/>
                                        </span>
                                        <span className="nav-label">
                                            Profiel
                                        </span>
                                    </NavLink>
                                </li>
                            </ul>
                        </nav>
                    </>
                ) :
                (
                    <nav className="no-login">
                        <Button
                            addShadow={false}
                            buttonAction={() => navigate("/inloggen")}
                            disabledButton={false}
                            buttonLabel="Inloggen"
                            buttonStyle="outline"
                            buttonType="button"
                        />
                        <Button
                            addShadow={false}
                            buttonAction={() => navigate("/registreren")}
                            disabledButton={false}
                            buttonLabel="Registreren"
                            buttonStyle="primary"
                            buttonType="button"
                        />
                    </nav>
                )
            }
        </header>
    );
}

export default MainHeader;