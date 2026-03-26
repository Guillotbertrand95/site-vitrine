export default function Navbar() {
	return (
		<header className="navbar">
			<div className="navbar__logo">Le Bistrot</div>

			<nav className="navbar__nav">
				<a href="#accueil">Accueil</a>
				<a href="#menu">Menu</a>
				<a href="#apropos">À propos</a>
				<a href="#contact">Contact</a>
			</nav>
		</header>
	);
}
