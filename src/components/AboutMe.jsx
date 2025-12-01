import {base_url, period_month, fields} from "../utils/constants.js";
import {useEffect, useState} from "react";

const AboutMe = () => {
    const savedData = JSON.parse(localStorage.getItem("hero"));
    const [hero, setHero] = useState(savedData ? savedData.payload : null);//1

    const [loading, setLoading] = useState(!savedData);

    useEffect(() => {

        if (savedData && ((Date.now() - savedData.timestamp) < period_month)) {
            return;
        }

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
                setHero(info);
                localStorage.setItem("hero", JSON.stringify({
                    payload: info,
                    timestamp: Date.now()
                }));
                setLoading(false);
            })

    }, [savedData]);
    if (loading) {
        return <p> Loading </p> //!!!!tailwind
    }

    return (
        <>
            {(!!hero) &&
                // <div className='text-2xl leading-loose text-justify ml-5'>
                //     <p><span className='text-[3rem] leading-[1.2] font-bold'>name:</span> {hero.name}</p>
                //     <p><span className='text-[3rem] leading-[1.2] font-bold'>gender:</span> {hero.gender}</p>
                //     <p><span className='text-[3rem] leading-[1.2] font-bold'>birth year:</span> {hero.birth_year}</p>
                //     <p><span className='text-[3rem] leading-[1.2] font-bold'>height:</span> {hero.height}</p>
                //     <p><span className='text-[3rem] leading-[1.2] font-bold'>mass:</span> {hero.mass}</p>
                //     <p><span className='text-[3rem] leading-[1.2] font-bold'>hair color:</span> {hero.hair_color}</p>
                //     <p><span className='text-[3rem] leading-[1.2] font-bold'>skin color:</span> {hero.skin_color}</p>
                //     <p><span className='text-[3rem] leading-[1.2] font-bold'>eye color:</span> {hero.eye_color}</p>
                // </div>

                <div className='text-2xl leading-loose text-justify ml-5'>
                    {fields.map(({label, key}) => (
                        <p key={key}>
      <span className='text-[3rem] leading-[1.2] font-bold'>
        {label}:
      </span>{" "}
                            {hero[key]}
                        </p>
                    ))}
                </div>
            }
        </>
    );
};

export default AboutMe;