import Nav from "./Nav.jsx";


const Header = () => {
    return (
        <div>
            <header className="rounded-top-4">
                <Nav/>
                <h1 className="text-center fs-1 py-3">Luke Skywalker</h1>
            </header>

        </div>
    )
}

export default Header;