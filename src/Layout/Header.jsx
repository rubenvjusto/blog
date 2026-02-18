import { Link } from 'react-router-dom'
import './Header/Header.css'

export default function Header() {
	return (
		<header className="header">
			<div className="logo">
				<Link to="/dev">MySite</Link>
			</div>
			<nav>
				<ul className="nav">
					<li>
						<Link to="/dev">Dev</Link>
					</li>
					<li>
						<Link to="/investment">Investment</Link>
					</li>
					<li>
						<Link to="/about">About</Link>
					</li>
				</ul>
			</nav>
		</header>
	)
}
