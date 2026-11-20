import './MainHeader.css';
import MuseumMaatjesLogoDark from '../../assets/logos/museummaatjes-logo-dark.svg?react';
import UserIcon from '../../assets/icons/user-icon.svg?react';
import NotificationsIcon from '../../assets/icons/notification-icon-normal.svg?react';

function MainHeader() {
    return (
        <header className="site-header">
            <a href="#" className="site-logo"><MuseumMaatjesLogoDark /></a>
            <nav>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Museumuitjes zoeken</a></li>
                    <li><a href="#">Jouw Agenda</a></li>
                    <li><a href="#">Berichten</a></li>
                    <li><a href="#"> <NotificationsIcon/> </a></li>
                    <li><a href="#"><UserIcon/></a></li>
                </ul>
            </nav>
        </header>
    );
}
export default MainHeader;