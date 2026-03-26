export default function ContactSection() {
	return (
		<section id="contact" className="section">
			<div className="container">
				<h2 className="section__title">Contact & réservation</h2>
				<p className="section__intro">
					Toutes les informations utiles pour venir nous voir ou
					réserver.
				</p>

				<div className="contact-grid">
					<div className="card">
						<h3>Coordonnées</h3>
						<p>📍 12 rue de la Gourmandise, Paris</p>
						<p>📞 01 23 45 67 89</p>
						<p>✉️ contact@lebistrot.fr</p>
					</div>

					<div className="card">
						<h3>Horaires</h3>
						<p>Mardi à dimanche</p>
						<p>12h00 - 14h30</p>
						<p>19h00 - 22h30</p>
					</div>

					<div className="card">
						<h3>Réservation</h3>
						<p>
							Appelez-nous directement ou utilisez votre futur
							formulaire de réservation ici.
						</p>
						<a href="tel:0123456789" className="btn btn--primary">
							Appeler le restaurant
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
