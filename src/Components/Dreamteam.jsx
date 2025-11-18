import DreamteamImages from "./DreamteamImages.jsx";
import {dreamteamImages} from "../Utils/constants.js";


const Dreamteam = () => {     //vot eto sdelat kak na uroke!!!
    return (
        <section className="float-end w-50 row border border-warning rounded-bottom-4 ms-2 me-0">
            <h2 className="col-sm-12 text-center">Dream team</h2>

            {dreamteamImages.map((img,i) => {
                let extraClass = '';
                if( i===6 ) extraClass = 'rounded-bottom-left';
                if( i===8 ) extraClass = 'rounded-bottom-right';


                return <DreamteamImages imageSrc={img} extraClass={extraClass} key={i} />
})}





        </section>
    )
}

export default Dreamteam;