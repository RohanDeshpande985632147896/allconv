import react from "react";
import {Link} from "react-router-do";

function NavBar()
{
	return(
	<nav>
	<h2>Universal Converter</h2>
	<div classname="nav-links" >
	<Link to="/">Home</Link>
	<Link to="/LengthConverter">Length</Link>
	<Link to="/NumberBaseConverter">NumberBase</Link>
	<Link to="/CurrencyConverter">Currency</Link>
	<Link to="/DataConverter>Data</Link>
	<Link to="/WeightConverter">Weight</Link>
	</div>
	</nav>
);
}
export default NavBar;

	
	
