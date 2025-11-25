import { useEffect, useState } from "react";
import { base_url } from "../utils/constants.js";

const Contact = () => {
    const [planets, setPlanets] = useState([]);
    const [selectedPlanet, setSelectedPlanet] = useState("");

    useEffect(() => {
        const storedPlanets = localStorage.getItem("planets");
        const storedDate = localStorage.getItem("planetsDate");
        const now = new Date();

        if (storedPlanets && storedDate) {
            const savedTime = new Date(storedDate);
            const diff = (now - savedTime) / (1000 * 60 * 60 * 24);
            if (diff < 30) {
                setPlanets(JSON.parse(storedPlanets));
                return;
            }
        }

        // fetch
        fetch(`${base_url}/v1/planets`)
            .then((res) => res.json())
            .then((data) => {
                setPlanets(data);
                localStorage.setItem("planets", JSON.stringify(data));
                localStorage.setItem("planetsDate", now.toISOString());
            })
            .catch((err) => console.error(err));
    }, []);

    const handlePlanetChange = (e) => setSelectedPlanet(e.target.value);

    return (
        <div className="contact-form-container">
            <form>
                <label className={'contact-form-input'} htmlFor="fname">First Name</label>
                <input  type="text" id="fname" name="firstname" placeholder="Your name.." />

                <label className={'contact-form-input'}  htmlFor="lname">Last Name</label>
                <input type="text" id="lname" name="lastname" placeholder="Your last name.." />

                <label className={'contact-form-input'}  htmlFor="planet">Planet</label>
                <select className={'contact-form-select'} id="planet" name="planet" value={selectedPlanet} onChange={handlePlanetChange}>
                    {planets.length === 0 ? (
                        <option>Loading planets...</option>
                    ) : (
                        planets.map((planet) => (
                            <option key={planet.id} value={planet.name}>
                                {planet.name}
                            </option>
                        ))
                    )}
                </select>

                <label htmlFor="subject">Subject</label>
                <textarea className={'contact-form-textarea'}
                    id="subject"
                    name="subject"
                    placeholder="Write something.."
                    style={{ height: "200px" }}
                ></textarea>

                <input  className="btn btn-danger border border-warning col-sm-2 offset-sm-3" type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default Contact;