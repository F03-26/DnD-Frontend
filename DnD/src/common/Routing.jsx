import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./welcome/App";
import MainPage from "../main-page/main-page";
import CreateCharacter from "../create-character/create-character";
import SpellsPage from "../spells-page/spells-page";
import CharacterSheet from "../character-sheet/character-sheet";

function Routing(){

    return(
        <>
        <BrowserRouter>
            <Routes>
                <Route path={"/"} element={<App />}/>
                <Route path={"/home"} element={<MainPage />} />
                <Route path={"/create-character"} element={<CreateCharacter />} />
                <Route path={"/spells"} element={<SpellsPage />} />
                <Route path={"/character-sheet/:id"} element={<CharacterSheet />} />
            </Routes>
        </BrowserRouter>
        </>
    )
}

export default Routing;