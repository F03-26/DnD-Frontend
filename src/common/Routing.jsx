import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./welcome/App";
import MainPage from "../main-page/main-page";
import CreateCharacter from "../create-character/create-character";
import SpellsPage from "../spells-page/spells-page";
import CharacterSheet from "../character-sheet/character-sheet";
import CharactersPage from "../characers-page/characters-page";
import CampaignPage from "../campaign-page/campaign-page";
import GearsPage from "../gears-page/gears-page";
import ClassPage from "../class-page/class-page.jsx";
import WeaponsPage from "../weapons-page/weapons-page";
import ArmorPage from "../armor-page/armor-page";
import FeatsPage from "../feats-page/feats-page";
import ToolsPage from "../tools-page/tools-page.jsx";
import CampaignView from "../campaign-page/campaign-view/campaign-view.jsx";
import SignUp from "./welcome/sign-up";
import UnauthorizedPage from "../unauthorized-page/unauthorized-page.jsx";
import Navbar from "./navbar/Navbar.jsx";

function Routing(){

    return(
        <>
        <BrowserRouter>
            <Navbar />
            <div className="routing-container">
                <Routes>
                <Route path={"/"} element={<App />}/>
                <Route path={"/unauthorized"} element={<UnauthorizedPage />}/>
                <Route path={"/sign-in"} element={<App />}/>
                <Route path={"/sign-up"} element={<SignUp />}/>
                <Route path={"/home"} element={<MainPage />} />
                <Route path={"/create-character"} element={<CreateCharacter />} />
                <Route path={"/characters-page"} element={<CharactersPage />} />
                <Route path={"/spells"} element={<SpellsPage />} />
                <Route path={"/gears"} element={<GearsPage />} />
                <Route path={"/classes"} element={<ClassPage />} />
                <Route path={"/weapons"} element={<WeaponsPage />} />
                <Route path={"/armors"} element={<ArmorPage />} />
                <Route path={"/feats"} element={<FeatsPage />} />
                <Route path={"/tools"} element={<ToolsPage />} />
                <Route path={"/campaigns"} element={<CampaignPage />} />
                <Route path={"/character-sheet/:id"} element={<CharacterSheet />} />
                <Route path={"/campaign-view/:id"} element={<CampaignView />} />
            </Routes>
            </div>
            
        </BrowserRouter>
        </>
    )
}

export default Routing;