import {characters, period_month} from "../utils/constants.ts";
import {useContext, useEffect, useState} from "react";
import {useParams} from "react-router";
import ErrorPage from "./ErrorPage.tsx";
import {aboutContext} from "../utils/context.ts";


type HeroId = keyof typeof characters;

const AboutMe = () => {
    const {heroId='luke'} = useParams<{heroId:HeroId}>();
    const {setHeroId} = useContext(aboutContext);

    useEffect(()=>{
        setHeroId(heroId);
    }, [setHeroId, heroId]);


    const [hero, setHero] = useState(() => {
        const hero = JSON.parse(localStorage.getItem(heroId)!);
        if (hero && ((Date.now() - hero.timestamp) < period_month)) {
            return hero.payload;
        }
    });
    const invalidHero= !(heroId in characters);





    useEffect(() => {
        if(invalidHero){
            return;
        }

        if (!hero) {
            fetch(`${characters[heroId].url}`)
                .then(response => response.json())
                .then(data => {
                    const info = {
                        name: data.name,
                        gender: data.gender,
                        birth_year: data.birth_year,
                        height: data.height,
                        mass: data.mass,
                        hair_color: data.hair_color,
                        skin_color: data.skin_color,
                        eye_color: data.eye_color
                    }
                    setHero(info);
                    localStorage.setItem(heroId, JSON.stringify({
                        payload: info,
                        timestamp: Date.now()
                    }));
                })
        }
    }, [hero,heroId,invalidHero]);

if(invalidHero){
    return <ErrorPage/>;
}
    return (
        <>
            {(!!hero) &&
                <div className={'text-[2em] text-justify tracking-widest leading-14 ml-8'}>
                    {Object.keys(hero).map(key => <p key={key}>
                        <span className={'text-3xl capitalize'}>{key.replace('_', ' ')}</span>: {hero[key]}
                    </p>)}
                </div>
            }
        </>
    )
}

export default AboutMe;