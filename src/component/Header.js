import { Link } from "react-router-dom"

function Header() {
    return (
        <div className="flex h-24 items-center justify-around">


            <div>

                <img src="https://capp.nicepage.com/images/default-logo.png" alt="Logo" />


            </div>








            <nav>
                <ul className="flex gap-4 font-bold">
                    <li>
                        <Link to="/">HOME</Link>
                    </li>
                    <li>
                        <Link to="/TEAM">TEAM</Link>
                    </li>
                    <li>
                        <Link to="/ABOUT">ABOUT</Link>
                    </li>
                    <li>
                        <Link to="/LANDING">LANDING</Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default Header;