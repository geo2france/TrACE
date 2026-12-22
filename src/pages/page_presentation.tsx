
import type { PageProps } from "@geo2france/api-dashboard";

import { SubFooter } from "../components_trace/SubFooter";

export const Presentation = (_props: PageProps) => (
<div className="trace__customPage trace__customPageEdito">
	<section className="trace__section">
		<h1>Qui sommes-nous ?</h1>
		<div className="trace__about">
			<p className="trace__lead">La plateforme TrACE - Trajectoires Air-Climat-Énergie - est pilotée par Atmo Hauts-de-France et le Cerdd, via l'Observatoire régional énergie-climat. Fruit d’un partenariat fort et de longue date, ce site met à disposition de tous des tableaux de bord présentant les données liées aux thématiques Air-Climat-Énergie.</p>
			<p>Cet outil est destiné en particulier aux décideur·ses des structures publiques et privées, ainsi qu’aux chargé·es de missions des collectivités, dans le but de les accompagner dans le suivi et la mise en place de leurs actions locales. Les indicateurs sont disponibles à différentes mailles géographiques (région, département, EPCI, PCAET), et temporelles. Les visualisations graphiques simplifiées, facilitent leur compréhension et leur réutilisation.</p>
		</div>
		<div className="trace__aboutPartners">
			<div className="trace__aboutPartner trace__about">
				<img src="img/logo_atmoHDF.png" alt="logo AtmoHDF" loading="lazy" />
				<div>
					<h2>Atmo Hauts-de-France</h2>
					<p>
						<a href="https://www.atmo-hdf.fr/" target="_blank">Atmo Hauts-de-France</a>, l’Observatoire de l’Air, surveille, informe, accompagne sur la qualité de l’air. Il s’appuie sur une expertise de plus de 45 ans pour répondre aux enjeux majeurs tels que la santé, le climat, l’aménagement du territoire, les transports, etc.
					</p>
					<h3>Les missions d'Atmo Hauts-de-France</h3>
					<ul>
						<li>
							<strong>Surveiller en temps réel</strong> l'air que nous respirons
						</li>
						<li>
							<strong>Informer</strong> au quotidien et alerter en cas de pollution atmosphérique
						</li>
						<li>
							<strong>Accompagner nos partenaires</strong> dans leurs projets Air, en lien avec les thématiques Santé, Climat et énergie
						</li>
						<li>
							<strong>Innover et anticiper</strong>, avec l'appui du <a href="https://www.atmo-hdf.fr/labaireka" target="_blank">Lab'Aireka</a>
						</li>
					</ul>
					<h3>La référence de la qualité de l'air en Hauts-de-France</h3>
					<p>Atmo Hauts-de-France s’appuie sur des partenariats régionaux, nationaux et internationaux (Ademe, Région, ARS, services de l’État, collectivités, associations, industriels, fédération Atmo France, homologues étrangers et experts…) pour piloter ses projets et s’affirmer comme la référence incontournable de la qualité de l’air en Hauts-de-France.</p>
					<p>Agréé par le Ministère en charge de l’Écologie et organisé sur les principes de collégialité et d’impartialité, Atmo Hauts-de-France développe son programme régional de l’air 2023-2025, en lien avec les thématiques Santé, Climat et Énergie.</p>
					<p>L’Observatoire mène et s’implique dans de nombreuses études permettant de sensibiliser la population et d’améliorer les connaissances autour de la qualité de l’air au sein de différents environnements, en extérieur comme en intérieur.</p>
				</div>
			</div>
			<div className="trace__aboutPartner trace__about">
				<img src="img/logo_obs.png" alt="Logo Observatoire énergie-climat HDF" loading="lazy" />
				<div>
					<h2>L’Observatoire énergie-climat des Hauts-de-France</h2>
					<p>
						<strong>
							<a href="https://www.observatoire-energieclimat-hautsdefrance.org/" target="_blank" rel="noopener noreferrer">L’Observatoire énergie-climat (Orec) des Hauts-de-France</a>, créé en 2012, est porté par le <a href="https://www.cerdd.org/" target="_blank" rel="noopener noreferrer">Centre ressource de développement durable (Cerdd)</a>. C’est un dispositif d’observation piloté par l’État, la Région Hauts-de-France, l’ADEME ainsi que les Conseils départementaux du Nord et du Pas-de-Calais. </strong>
					</p>
					<p>Conçu pour le bénéfice de toutes et de tous, l’Observatoire énergie-climat est un outil permettant de dresser les contours du changement climatique dans les Hauts-de-France, à travers son état et ses pressions. Il s’attache à rassembler, croiser, échanger autour de données produites par tout un écosystème d’acteurs·rices. Il diffuse, relaie et, dans certains cas, produit des jeux de données et indicateurs de référence sur les domaines de l’énergie et du climat, accessibles librement et comparables avec les autres régions.</p>
					<p>Véritable outil d’aide à la décision, il apporte à travers différents supports pédagogiques, un éclairage sur les enjeux régionaux à ses publics cibles que sont les élu·es, les technicien·es, les décideur·ses du monde économique ainsi que les acteurs relais.</p>
					<p>Au-delà des indicateurs présents sur TrACE, retrouvez sur le site de l’Orec des éléments d’analyses, d’interprétations et de contextualisation des données de consommation d’énergie, de production d’énergies renouvelables et de récupération, d’émissions directes de GES, de stocks et flux de carbone dans les sols et la biomasse, des réseaux de chaleur ainsi que des données complémentaires qui attestent de l’état du changement climatique (paramètres météorologiques, risques météo-sensibles…).</p>
					<h3>Le Cerdd en quelques mots</h3>
					<p>Depuis 2001, le Cerdd outille et accompagne les acteurs de la région vers de nouveaux modèles de société.</p>
					<p>L’observation est au cœur de sa mission tout comme l’accompagnement et la production de ressources. Son action se décline dans différents domaines :</p>
					<ul>
						<li>
							<strong>Alimentation durable</strong>
						</li>
						<li>
							<strong>Développement durable et management des transitions</strong>
						</li>
						<li>
							<strong>Changement climatique</strong>
						</li>
						<li>
							<strong>Déchets-matières</strong>
						</li>
						<li>
							<strong>Nouveaux modèles économiques</strong>
						</li>
					</ul>
					<p>Le Cerdd porte également depuis 2022 <a href="https://odema-hautsdefrance.org/" target="_blank" rel="noopener noreferrer">l’Observatoire déchets-matières</a> des Hauts-de-France. </p>
					<p>Par ailleurs, le Cerdd est un groupement d’intérêt public, statut qui lui confère d’une part, une position privilégiée d’interface entre les instances de l’État, de la Région Hauts-de-France et des territoires et d’autre part, l’ancrage de son action d’intérêt général.</p>
				</div>
			</div>
		</div>		
		<div className="trace__aboutSection trace__about">
			<h2>Géo2France</h2>
			<p><u><a href="https://www.geo2france.fr/" target="_blank"><strong>Géo2France</strong></a></u>est la plateforme régionale de données des Hauts-de-France. Portée conjointement par l’État et la Région, avec l’appui financier de l’Union européenne, elle associe un large éventail d’acteurs du territoire autour de la stratégie régionale de la donnée. Le projet est inscrit parmi les priorités du Contrat de plan État-Région (<u><a href="https://www.geo2france.fr/portal/download-document/0c3cfe80ac1200136bc63fd72503af26" target="_blank">axe 6</a></u>) , au service d’une stratégie régionale de la donnée ouverte à tous. Son fonctionnement est régi par une convention cadre signée par le Préfet de Région et le Président du conseil régional.</p>
<p>Son réseau partenarial réunit des collectivités locales et intercommunalités, des syndicats mixtes, des services de l’État, des observatoires, des agences d’urbanisme, des gestionnaires d’infrastructures, des établissements publics et des associations d’intérêt général. </p>
<p>Sa mission est de recenser les données disponibles sur le territoire, de coordonner leur production, de les rendre accessibles dans le respect de la réglementation et d’animer une communauté d’acteurs autour de leurs usages.</p>
<p>Pour cela, Géo2France met gratuitement à disposition des acteurs des Hauts-de-France une infrastructure de données mutualisée :</p>
<ul>
    <li>
        <p>Un catalogue de données en ligne (le DataHub), où retrouver les données par thème, mot-clé, territoire, date ou producteur ;</p>
    </li>
    <li>
        <p>Des outils de collecte collaborative de données en ligne ;</p>
    </li>
    <li>
        <p>Des datavisualisations simples et rapides, accessibles depuis un navigateur internet, pour réaliser par exemple des portraits de territoires, des tableaux de bord ou des simulations ;</p>
    </li>
    <li>
        <p>Des droits d’accès sécurisés, pouvant être précisés pour chaque couche de données ;</p>
    </li>
    <li>
        <p>Des serveurs de stockage, de traitement et de publication des données, en téléchargement ou en flux.</p>
    </li>
</ul>
<p>Un portail collaboratif complète cette infrastructure et regroupe la gestion sécurisée des accès à l’infrastructure de données et des espaces collaboratifs mis à la disposition des communautés d’utilisateurs.</p>

		</div>
		<section className="trace__aboutSection trace__about">
			<h2>Liens utiles et sources des données</h2>
			<p>Les données présentées sur ce site sont produites par Atmo Hauts-de-France et l’Observatoire énergie-climat des Hauts-de-France.</p>
			<p>Les territoires adhérents à Atmo Hauts-de-France ont accès à des données plus précises et détaillées.</p>
			<div className="trace__aboutLinks ">
				<div className="trace__aboutLink">
					<h3>Atmo Hauts-de-France</h3>
					<a href="https://www.atmo-hdf.fr/" target="_blank"> Site internet ↗ </a>
					<a href="https://data-atmo-hdf.opendata.arcgis.com/" target="_blank"> Portail Open Data ↗ </a>
				</div>
				<div className="trace__aboutLink">
					<h3>Observatoire énergie-climat</h3>
					<a href="https://www.observatoire-energieclimat-hautsdefrance.org/" target="_blank"> Site internet ↗ </a>
					<a href="https://www.observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference" target="_blank"> Données de référence ↗ </a>
				</div>
				<div className="trace__aboutLink">
					<h3>Cerdd</h3>
					<a href="https://www.cerdd.org/" target="_blank"> Site internet ↗ </a>
				</div>
			</div>
		</section>
		<div className="trace__aboutBottom trace__about">
			<section>
				<h2>Contacts</h2>
				<div className="trace__aboutContacts">
					<a href="https://www.atmo-hdf.fr/contact" target="_blank"> Atmo Hauts-de-France ↗ </a>
					<a href="https://www.observatoire-energieclimat-hautsdefrance.org/qui-sommes-nous/contact" target="_blank"> Observatoire énergie-climat ↗ </a>
				</div>
			</section>
			<section>
				<h2>Partenaires</h2>
				<p>Ce projet a été développé en 2022 avec le soutien de l’ADEME, de la Région Hauts-de-France, et de la Métropole Européenne de Lille (depuis 2023).</p>
				<div className="trace__aboutLogos">
					<a href="https://www.ademe.fr/" target="_blank" rel="noopener noreferrer">
						<img src="img/logo_ademe.jpg" alt="ADEME" loading="lazy" />
					</a>
					<a href="https://www.hautsdefrance.fr/" target="_blank" rel="noopener noreferrer">
						<img src="img/logo_regionHDF_parten.jpg" alt="Région Hauts-de-France" loading="lazy" />
					</a>
					<a href="https://www.lillemetropole.fr/" target="_blank" rel="noopener noreferrer">
						<img src="img/logo_MEL.png" alt="Métropole Européenne de Lille" loading="lazy" />
					</a>
					<a href="https://www.atmo-hdf.fr/" target="_blank" rel="noopener noreferrer">
						<img src="img/logo_atmoHDF.png" alt="Atmo Hauts-de-France" loading="lazy" />
					</a>
					<a href="https://cerdd.org/" target="_blank" rel="noopener noreferrer">
						<img src="img/logo_cerdd.png" alt="Cerdd" loading="lazy" />
					</a>
					<a href="https://observatoire-energieclimat-hautsdefrance.org/" target="_blank" rel="noopener noreferrer">
						<img src="img/logo_obs.png" alt="Observatoire énergie-climat" loading="lazy" />
					</a>
				</div>
			</section>
		</div>
	</section>
	<SubFooter />
</div>
);
