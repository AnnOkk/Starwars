import '../Contact.css'
import {useEffect, useState} from "react";
import {base_url, period_month, repeated,labelD} from "../utils/constants.js";


const Contact = () => {

    const saved = JSON.parse(localStorage.getItem('planets')); // get an information
    const [planetsData, setPlanetsData] = useState(saved); //use a full object as an initial state
    const planets = planetsData?.payload || null; //if planets Data is existing, take its payload(name in this case),if not => return null




    useEffect(() => { //!!!!asynchronous function must be on useEffect hook

        if (saved && ((Date.now() - saved.time) < period_month)) {
            return;
        } async function getPlanets() {
            const res = await fetch(`${base_url}/v1/planets`);
            const data = await res.json();
            const names = data.map(item => item.name);

            const obj = {
                payload: names,
                time: Date.now()
            };
            setPlanetsData(obj);
            localStorage.setItem('planets', JSON.stringify(obj));
        }
        getPlanets(); //why not
    }, [saved]); //can be empty

    return (
        <form className="bg-container rounded-[5px] p-[20px]" onSubmit={e => {
            e.preventDefault();
        }}>
            <label className={labelD}>First Name
                <input className={repeated} type="text" name="firstname" placeholder="Your name.."/>
            </label>
            <label className={labelD}>Last Name
                <input className={repeated} type="text" name="lastname" placeholder="Your last name.."/>
            </label>
            <label className={labelD}>Planet
                <select className={repeated} name="planet">
                    {planets?.map(item =>
                        (<option value={item} key={item}>{item}</option>))}
                </select>
            </label>

            <label className={labelD}>Subject
                <textarea className={repeated + 'h-[200px]'}  name="subject" placeholder="Write something.."></textarea>
            </label>
            <button className={'bg-button hover:bg-button-hover cursor-pointer rounded-[4px] border-0 py-3 px-5 text-white'} type="submit">Submit</button>
        </form>
    )
}

export default Contact;