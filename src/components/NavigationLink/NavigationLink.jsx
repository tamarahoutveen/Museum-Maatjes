import './NavigationLink.css';
import {NavLink} from "react-router-dom";

function NavigationLink({ linkTo, linkName }) {

    return (
        <NavLink to={linkTo} className={({isActive}) => isActive === true ? 'active-nav-link' : 'default-nav-link'}>
            {linkName}
        </NavLink>
    );
}
export default NavigationLink;