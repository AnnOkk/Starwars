
import Header from "./components/Header.tsx";
import Main from "./components/Main.tsx";
import Footer from "./components/Footer.tsx";
import { aboutContext } from "./utils/context.ts";
import {useState} from "react";


function App() {
    const [heroId, setHeroId ] = useState< string|null >(); //!

    return (
        <div className={'mx-2'}>

            <aboutContext.Provider value={{heroId:heroId||null,setHeroId}}>

                <Header/>
                <Main/>

            </aboutContext.Provider>

            <Footer/>
        </div>
    )
}

export default App
