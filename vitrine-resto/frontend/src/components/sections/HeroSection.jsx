export default function HeroSection() {
	return (
		<section id="accueil" className="hero section">
			<div className="hero__content container">
				<p className="eyebrow">
					Cuisine maison • Produits frais • Ambiance chaleureuse
				</p>

				<h1>Une expérience gourmande dans un lieu convivial</h1>

				<p className="hero__text">
					Découvrez notre restaurant, notre carte de saison et un
					accueil pensé pour faire passer un vrai bon moment à vos
					clients.
				</p>

				<div className="hero__actions">
					<a href="#contact" className="btn btn--primary">
						Réserver une table
					</a>

					<a href="#menu" className="btn btn--secondary">
						Voir le menu
					</a>
				</div>
			</div>
		</section>
	);
}
