export default function AboutSection() {
	return (
		<section id="apropos" className="section section--alt">
			<div className="container">
				<h2 className="section__title">À propos</h2>
				<p className="section__intro">
					Un restaurant pensé comme un lieu de partage, de goût et de
					simplicité.
				</p>

				<div className="about-content">
					<div className="card">
						<h3>Notre philosophie</h3>
						<p>
							Nous privilégions une cuisine sincère, des produits
							de qualité et une expérience chaleureuse pour chaque
							client.
						</p>
					</div>

					<div className="card">
						<h3>Notre ambiance</h3>
						<p>
							Un cadre accueillant, idéal pour un déjeuner, un
							dîner en couple ou un moment convivial entre amis.
						</p>
					</div>

					<div className="card">
						<h3>Notre promesse</h3>
						<p>
							Servir des plats soignés, lisibles, gourmands, avec
							le souci du détail et de la régularité.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
