import './App.css';
import {Routes, Route} from "react-router-dom";
import TestPage from "./pages/TestPage/TestPage";
import Profile from "./pages/Profile/Profile";
import HomeNoLogin from "./pages/HomeNoLogin/HomeNoLogin";

function App() {

    return (
        <>
            <Routes>
                <Route path="/profiel" element={<Profile/>}/>
                <Route path="/" element={<HomeNoLogin/>}/>
                <Route path="/testelementen" element={<TestPage/>}/>
            </Routes>

        </>
    )
}

export default App
