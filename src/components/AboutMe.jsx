import {base_url} from "../utils/constants.js";
import {useEffect, useState} from "react";

const AboutMe = () => {
    const [hero, setHero] = useState();
    useEffect(() => {
        const about_me =  localStorage.getItem("about_me");
        const aboutMeDate = localStorage.getItem("about_meDate");

        const now = new Date();
        if (about_me && aboutMeDate) {
            const SavedTime = new Date(aboutMeDate);
            const diff = ( now - SavedTime )/(1000*60*60*24);
            if(diff<30)
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setHero(JSON.parse(about_me)) // poluchaem data!!!!slovo get
        }else{
            fetch(`${base_url}/v1/peoples/1`)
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
                    setHero(info);//
                    localStorage.setItem("about_me", JSON.stringify(info)); //set!!!!!berem dannye v json
                    localStorage.setItem('about_meDate', now.toISOString());

                })
        }


    }, [])

    return (
        <>
            {(!!hero) &&
                <div className='fs-2 lh-lg text-justify ms-5'>
                    <p><span className='display-3'>name:</span> {hero.name}</p>
                    <p><span className='display-3'>gender:</span> {hero.gender}</p>
                    <p><span className='display-3'>birth year:</span> {hero.birth_year}</p>
                    <p><span className='display-3'>height:</span> {hero.height}</p>
                    <p><span className='display-3'>mass:</span> {hero.mass}</p>
                    <p><span className='display-3'>hair color:</span> {hero.hair_color}</p>
                    <p><span className='display-3'>skin color:</span> {hero.skin_color}</p>
                    <p><span className='display-3'>eye color:</span> {hero.eye_color}</p>
                </div>
            }
        </>
    );
};

export default AboutMe;