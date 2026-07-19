import GridBox from "../components/grid-box";
import NameCard from "../components/row-1/name-card";
import "../character-sheet.css"
import HealthCard from "../components/row-1/health-card";
import HitDiceCard from "../components/row-1/hit-dice-card";
import SavingThrows from "../components/row-1/saving-throws";
import ArmorClassCard from "../components/row-2/armor-class-card";
import SpeedCard from "../components/row-2/speed-card";
import ProficiencyBonusCard from "../components/row-2/proficiency-bonus-card";
import PassivePerceptionCard from "../components/row-2/passive-perception-card";
import InitiativeCard from "../components/row-2/initiative-card";
import AbilityBoxCard from "../components/row-3/ability-box-card";
import SavingThrowsCard from "../components/row-4/block-1/saving-throws-card";
import AbilitiesCard from "../components/row-4/block-1/abilities-card";
import AttacksCard from "../components/row-4/block-2/attacks-card";
import GearCard from "../components/row-4/block-2/gear-card";
import CoinsCards from "../components/row-4/block-2/coins-cards";
import FeatsTraitsCard from "../components/row-5/block-1/feats-traits-card";
import ProfsCard from "../components/row-5/block-2/profs-card";
import LanguagesCard from "../components/row-5/block-2/languages-card";
import ToolsCard from "../components/row-4/block-2/tools-card";

function SheetMainPage({ character, setCharacter, reloadCharacter, abilities, weaponsOverlay, gearsOverlay, toolsOverlay, armorOverlay,
    savesOverlay, isLoading, setIsLoading }) {

    return(
        <>
            <div className="sheet-grid">
                <GridBox span={7}><NameCard name={character.name} class_={character.Class.name} race={character.Race.name}
                    level={character.level} xp={character.xp_points} reloadCharacter={reloadCharacter} character={character}
                    savesOverlay={savesOverlay} isLoading={isLoading} setIsLoading={setIsLoading}/>
                </GridBox>
                <GridBox span={7}><HealthCard character={character} setCharacter={setCharacter} reloadCharacter={reloadCharacter}
                    savesOverlay={savesOverlay} isLoading={isLoading} setIsLoading={setIsLoading}/>
                </GridBox>
                <GridBox span={6}><HitDiceCard usedDice={character.hit_dice_used} maxDice={character.level} character={character}
                    reloadCharacter={reloadCharacter} savesOverlay={savesOverlay} isLoading={isLoading} setIsLoading={setIsLoading}/>
                </GridBox>
                <GridBox span={4}><SavingThrows character={character} setCharacter={setCharacter}/></GridBox>
            </div>
            <br></br>
            <div className="sheet-grid">
                <GridBox span={6}>
                    <ArmorClassCard character={character} setCharacter={setCharacter} armorOverlay={armorOverlay}/>
                </GridBox>
                <GridBox span={3}><SpeedCard character={character}/></GridBox>
                <GridBox span={6}><ProficiencyBonusCard character={character}/></GridBox>
                <GridBox span={6}><PassivePerceptionCard character={character}/></GridBox>
                <GridBox span={3}><InitiativeCard character={character}/></GridBox>
            </div>
            <br></br>
            <div className="sheet-grid">
                {abilities.map((ability, index) => (
                    <GridBox span={4} key={index}>
                        <AbilityBoxCard ability={ability} />
                    </GridBox>
                ))}
            </div>
            <br></br>
            <div className="sheet-grid">
                <div className="sheet-column span-8">
                    <GridBox><SavingThrowsCard character={character} abilities={abilities}/></GridBox>
                    <br></br>
                    <GridBox><AbilitiesCard character={character} /></GridBox>
                </div>
                <div className="sheet-column span-16">
                    <GridBox><AttacksCard character={character} weaponsOverlay={weaponsOverlay} reloadCharacter={reloadCharacter}
                        savesOverlay={savesOverlay} setIsLoading={setIsLoading}/></GridBox>
                    <br></br>
                    <GridBox>
                        <ToolsCard character={character} toolsOverlay={toolsOverlay} reloadCharacter={reloadCharacter}
                            savesOverlay={savesOverlay} setIsLoading={setIsLoading}/>
                    </GridBox>
                    <br></br>
                    <GridBox><GearCard character={character} gearsOverlay={gearsOverlay} reloadCharacter={reloadCharacter}
                        savesOverlay={savesOverlay} setIsLoading={setIsLoading}/>
                    </GridBox>
                    <br></br>
                    <GridBox><CoinsCards character={character} reloadCharacter={reloadCharacter}/></GridBox>
                </div>
            </div>
            <br></br>
            <div className="sheet-grid">
                <div className="sheet-column span-12">
                    <GridBox><FeatsTraitsCard character={character}/></GridBox>
                </div>
                <div className="sheet-column span-12">
                    <GridBox><ProfsCard character={character}/></GridBox>
                    <br></br>
                    <GridBox><LanguagesCard character={character}/></GridBox>
                </div>
            </div>
        </>
    )
}

export default SheetMainPage;