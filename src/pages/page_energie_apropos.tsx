
import type { PageProps } from "@geo2france/api-dashboard";

import { SubFooter } from "../components_trace/SubFooter";

export const EnergieApropos = (_props: PageProps) => (
  <div className="trace__customPage trace__customPageEdito">
	<section className="trace__section">
		<h1>Énergie</h1>
		<div className="trace__sectionCol2">
			<div>
				<h2>Consommation finale énergétique</h2>
				<p>Les consommations finales énergétiques désignent l’énergie utilisée par combustion ou sous forme d’électricité des acteurs économiques, à l’exception du secteur de la production/transformation d’énergie.<br />Ces consommations par type d’énergie sont rapportées selon le format PCAET relativement au décret du 28 juin 2016. L’inventaire de ces consommations couvre l'intégralité de la région Hauts-de-France. Il est élaboré à l’échelle communale mais diffusé sous plusieurs échelles territoriales agrégées. Pour les EPCI adhérents à Atmo Hauts-de-France, les données communales peuvent être mise à disposition sur demande.</p>
				<h2>Production d'énergie renouvelable (EnR)</h2>
				<p>Les données sont représentées par EnR et par vecteur énergétique. Leur disponibilité varie selon les filières et les différentes mailles géographiques (de la région à l'EPCI). Toutes les années et échelles territoriales ne disposent donc pas d'un bilan complet. Pour plus de précisions reportez-vous au tableau détaillé <strong>(cf. volet "Energies renouvelables - Données disponibles"). Le dernier bilan complet régional des productions (2023) est comparable à l'objectif du SRADDET.</strong></p>
				<p>Pour plus d’informations sur les méthodologies de calcul, veuillez-vous référer à la section <a href="#/methodologies">Méthodologies</a>.</p>
				<p>D'autres données sur l'énergie ? Consultez le site de l'<a href="https://www.observatoire-energieclimat-hautsdefrance.org/" target="_blank">Observatoire énergie-climat</a>.</p>
			</div>
			<div>
				<img src="img/logo_energie.svg" alt="logo Energie" loading="lazy" />
			</div>
		</div>
	</section>
	<SubFooter />
</div>
);
