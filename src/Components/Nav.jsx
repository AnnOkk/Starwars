import NavItem from "./NavItem.jsx";
import {navItems} from "../Utils/constants.js";

const Nav = () => {
    return (
        <div>
            <nav className="fixed-top">
                <ul className="nav mt-2 ms-5">
                    {navItems.map(item => <NavItem itemTitle={item} key={item} />)}
                </ul>
            </nav>

        </div>
    )
}

export default Nav;