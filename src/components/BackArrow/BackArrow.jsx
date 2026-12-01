import './BackArrow.css';
import ArrowIcon from "../../assets/icons/back-arrow-icon.svg?react";
import {useNavigate} from "react-router-dom";

function BackArrow({color, url}) {
    const navigate = useNavigate();

    return (
        <button className="back-arrow" type="button" onClick={() => navigate(url)}>
            <ArrowIcon className={color}/>
        </button>
    );
}
export default BackArrow;