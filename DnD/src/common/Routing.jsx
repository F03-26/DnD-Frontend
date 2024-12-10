import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./welcome/App";
import MainPage from "../main-page/main-page";

function Routing(){

    return(
        <>
        <BrowserRouter>
            <Routes>
                <Route path={"/"} element={<App />}/>
                <Route path={"/home"} element={<MainPage />} />
            </Routes>
        </BrowserRouter>
        </>
    )
}

export default Routing;