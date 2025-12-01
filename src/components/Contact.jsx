import '../Contact.css'
import {useEffect, useState} from "react";
import {base_url, period_month} from "../utils/constants.js";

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
        <form className="container" onSubmit={e => {
            e.preventDefault();
        }}>
            <label>First Name
                <input type="text" name="firstname" placeholder="Your name.."/>
            </label>
            <label>Last Name
                <input type="text" name="lastname" placeholder="Your last name.."/>
            </label>
            <label>Planet
                <select name="planet">
                    {planets?.map(item =>
                        (<option value={item} key={item}>{item}</option>))}
                </select>
            </label>

            <label>Subject
                <textarea name="subject" placeholder="Write something.."></textarea>
            </label>
            <button type="submit">Submit</button>
        </form>
    )
}

export default Contact;