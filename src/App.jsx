import './App.css';
import {Routes, Route} from "react-router-dom";
import TestPage from "./pages/TestPage/TestPage";
import Profile from "./pages/Profile/Profile";
import HomeNoLogin from "./pages/HomeNoLogin/HomeNoLogin";
import Registrate from "./pages/Registrate/Registrate";
import EventOverview from "./pages/EventOverview/EventOverview";
import Login from "./pages/Login/Login";

function App() {

    return (
        <>
            <Routes>
                <Route path="/" element={<HomeNoLogin/>}/>
                <Route path="/profiel" element={<Profile/>}/>
                <Route path="/registreren" element={<Registrate/>}/>
                <Route path="/inloggen" element={<Login/>}/>
                <Route path="/museumoproepjes" element={<EventOverview/>}/>
                <Route path="/testelementen" element={<TestPage/>}/>
            </Routes>

        </>
    )
}

export default App
