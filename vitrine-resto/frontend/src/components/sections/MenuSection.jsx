export default function MenuSection() {
	return (
		<section id="menu" className="section">
			<div className="container">
				<h2 className="section__title">Notre carte</h2>
				<p className="section__intro">
					Une sélection simple, gourmande et travaillée avec des
					produits frais.
				</p>

				<div className="menu-grid">
					<article className="card">
						<h3>Entrées</h3>
						<ul className="menu-list">
							<li>
								<span>Burrata crémeuse</span>
								<span>10€</span>
							</li>
							<li>
								<span>Soupe du chef</span>
								<span>8€</span>
							</li>
							<li>
								<span>Salade de saison</span>
								<span>9€</span>
							</li>
						</ul>
					</article>

					<article className="card">
						<h3>Plats</h3>
						<ul className="menu-list">
							<li>
								<span>Risotto aux champignons</span>
								<span>18€</span>
							</li>
							<li>
								<span>Pavé de saumon</span>
								<span>22€</span>
							</li>
							<li>
								<span>Pâtes fraîches maison</span>
								<span>17€</span>
							</li>
						</ul>
					</article>

					<article className="card">
						<h3>Desserts</h3>
						<ul className="menu-list">
							<li>
								<span>Tiramisu maison</span>
								<span>8€</span>
							</li>
							<li>
								<span>Tarte citron</span>
								<span>7€</span>
							</li>
							<li>
								<span>Fondant chocolat</span>
								<span>8€</span>
							</li>
						</ul>
					</article>
				</div>
			</div>
		</section>
	);
}
