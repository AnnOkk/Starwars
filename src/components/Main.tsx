import Home from "./Home.tsx";
import AboutMe from "./AboutMe.tsx";
import Contact from "./Contact.tsx";
import StarWars from "./StarWars.tsx";
import {characters, navItems} from "../utils/constants.ts";
import {Route, Routes, useLocation} from "react-router";
import ErrorPage from "./ErrorPage.tsx";
import {useContext, useEffect} from "react";
import {SWContext} from "../utils/context.ts";


const Main = () => {
const {changeHero, setIsHeroValid} = useContext(SWContext)
    const loc = useLocation();

useEffect(() => {

    const heroPath = loc.pathname.split("/")[2]
    if(heroPath && heroPath in characters){
        changeHero(heroPath);
        setIsHeroValid(true);
    }else{
        setIsHeroValid(false);
    }
},[loc.pathname, setIsHeroValid,changeHero,loc.search]);


    return (
        <Routes>
            {['/', navItems[0], `${navItems[0]}/:heroId` ].map(path => <Route key={path} path={path} element={<Home/>}/>)}
            {[`${navItems[1]}/:heroId`, `${navItems[1]}`].map(path => <Route key={path} path={path} element={<AboutMe/>}/>)}
            <Route path={`${navItems[2]}/:heroId`} element={<StarWars/>}/>
            <Route path={`${navItems[3]}/:heroId`} element={<Contact/>}/>
            <Route path={'*'} element={<ErrorPage/>}/>
        </Routes>
    )
}

export default Main;