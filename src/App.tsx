import Header from "./components/Header.tsx";
import Main from "./components/Main.tsx";
import Footer from "./components/Footer.tsx";
import {useState} from "react";
import {defaultHero} from "./utils/constants.ts";
import {SWContext} from "./utils/context.ts";


function App() {
    const [hero, setHero] = useState(defaultHero);
    const [isHeroValid, setIsHeroValid] = useState(true);

    return (
        <div className={'mx-2'}>
            <SWContext.Provider value={{hero, changeHero: setHero,isHeroValid,setIsHeroValid}}>
                <Header/>
                <Main/>
                <Footer/>
            </SWContext.Provider>
        </div>
    )
}
// function PageTransmitter(hero,changeHero) {
//     const {heroId,isHeroValid} = useValidHero();
// }
export default App
