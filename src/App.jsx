import './App.css';
import {Routes, Route, useLocation} from "react-router-dom";
import Profile from "./pages/Profile/Profile";
import HomeNoLogin from "./pages/HomeNoLogin/HomeNoLogin";
import Registrate from "./pages/Registrate/Registrate";
import EventOverview from "./pages/EventOverview/EventOverview";
import Login from "./pages/Login/Login";
import SingleEvent from "./pages/SingleEvent/SingleEvent";
import NewEvent from "./pages/NewEvent/NewEvent";
import Notifications from "./pages/Notifications/Notifications";
import Agenda from "./Pages/Agenda/Agenda";
import ChatOverview from "./pages/ChatOverview/ChatOverview";
import Contact from "./pages/Contact/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy";
import AboutUs from "./pages/AboutUs/AboutUs";
import Cookies from "./pages/Cookies/Cookies";
import HomeDashboard from "./pages/HomeDashboard/HomeDashboard";
import MainHeader from "./components/MainHeader/MainHeader.jsx";
import MainFooter from "./components/MainFooter/MainFooter.jsx";
import PageNotFound from "./pages/PageNotFound/PageNotFound.jsx";
import ChatDetail from "./pages/ChatDetail/ChatDetail.jsx";

function App() {

    const location = useLocation();
    const isLoggedIn = true;
    const hasNewNotifications = false;

    const isOverlayMenu =
        location.pathname === "/" ||
        location.pathname.startsWith("/museumoproep/") ||
        location.pathname.startsWith("/berichten/");

    return (
        <>
            <MainHeader
            isLoggedIn={isLoggedIn}
            hasNewNotifications={hasNewNotifications}
            isOverlayMenu={isOverlayMenu}
            />
            <Routes>
                <Route path="/" element={isLoggedIn === true ? <HomeDashboard/> : <HomeNoLogin/>}/>
                <Route path="/profiel" element={<Profile/>}/>
                <Route path="/registreren" element={<Registrate/>}/>
                <Route path="/inloggen" element={<Login/>}/>
                <Route path="/museumoproepjes" element={<EventOverview/>}/>
                <Route path="/museumoproep/:oproepId" element={<SingleEvent/>}/>
                <Route path="/nieuwe-museumoproep" element={<NewEvent/>}/>
                <Route path="/notificaties" element={<Notifications/>}/>
                <Route path="/agenda" element={<Agenda/>}/>
                <Route path="/berichten" element={<ChatOverview/>}/>
                <Route path="/berichten/:chatId" element={<ChatDetail/>}/>
                <Route path="/contact" element={<Contact/>}/>
                <Route path="/privacy" element={<PrivacyPolicy/>}/>
                <Route path="/cookies" element={<Cookies/>}/>
                <Route path="/over-ons" element={<AboutUs/>}/>
                <Route path="*" element={<PageNotFound />}/>
            </Routes>
            <MainFooter/>

        </>
    )
}

export default App
