import Navigation from "./Navigation.tsx";
import {useContext} from "react";
import {SWContext} from "../utils/context.ts";
import {characters} from "../utils/constants.ts";




const Header = () => {
    const {hero, isHeroValid } = useContext(SWContext)

    const headerText = isHeroValid && hero ? characters[hero].name : "Error";





    return (
        <header className="rounded-t-3xl bg-grey">
            <Navigation/>
            <h1 className="text-center text-4xl py-6">{headerText}</h1>
        </header>
    )
}

export default Header;