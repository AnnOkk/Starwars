
import Navigation from "./Navigation.tsx";



import {aboutContext} from "../utils/context.ts";
import {useContext} from "react";

const Header = () => {
    // const {heroId='luke'} = useParams();

    const {heroId}= useContext(aboutContext);
    const headerText = heroId ==='c3po'
    ?'C-3po Header'
        :'Luke Skywalker'


    return (
        <header className="rounded-t-3xl bg-grey">

            <Navigation/>
            <h1 className="text-center text-4xl py-6">{headerText}</h1>
        </header>

    )
}

export default Header;