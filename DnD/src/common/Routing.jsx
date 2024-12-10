import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./welcome/App";
import MainPage from "../main-page/main-page";
import CreateCharacter from "../create-character/create-character";

function Routing(){

    return(
        <>
        <BrowserRouter>
            <Routes>
                <Route path={"/"} element={<App />}/>
                <Route path={"/home"} element={<MainPage />} />
                <Route path={"/create-character"} element={<CreateCharacter />} />
            </Routes>
        </BrowserRouter>
        </>
    )
}

export default Routing;