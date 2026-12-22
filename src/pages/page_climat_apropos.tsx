
import type { PageProps } from "@geo2france/api-dashboard";

import { SubFooter } from "../components_trace/SubFooter";

export const ClimatApropos = (_props: PageProps) => (
  <div className="trace__customPage trace__customPageEdito">
	<section className="trace__section">
		<h1>Climat</h1>
		<div className="trace__sectionCol2">
			<div>
				<h2>Émissions de gaz à effet de serre (GES)</h2>
				<p>Les GES ont un impact sur le climat en agissant sur l’effet de serre. Ils peuvent être émis lors de combustion et l’utilisation d’énergies ou liés à des activités non énergétiques. Ces quantités sont exprimées en unité de masse équivalent CO₂ par année, unité qui permet de comparer les différents types de GES sur la base de leur potentiel de réchauffement global.<br />Ces émissions sont rapportées selon le format PCAET relativement au décret du 28 juin 2016. De plus, les émissions des GES peuvent être comparées aux objectifs régionaux (SRADDET Hauts-de-France : révision décembre 2024, année de référence 2012).<br />L’inventaire de ces émissions couvre l'intégralité de la région Hauts-de-France. Il est élaboré à l’échelle communale mais diffusé sous plusieurs échelles territoriales agrégées. Pour les EPCI adhérents à Atmo Hauts-de-France, les données communales peuvent être mise à disposition sur demande.</p>
				<h2>Flux de carbone dans les sols et la biomasse</h2>
				<p>Les flux de carbone désignent les échanges de carbone entre les sols, la forêt et l'atmosphère. Il s'agit de la quantité nette de carbone qui est émise ou séquestrée lors des phénomènes d'accroissement naturel des forêts ou de changement d'affectation des sols. Une séquestration est représentée par un signe négatif et une émission par un signe positif.<br />Les données de flux correspondent à une moyenne annuelle . Elles sont regroupées par type d'occupation finale des sols et diffusées sous plusieurs échelles territoriales agrégées.</p>
				<p><br /><br /></p>
				<p>Pour plus d’informations sur les méthodologies de calcul, veuillez-vous référer à la section <a href="#/methodologies">Méthodologies</a>.</p>
				<p>D'autres données sur le climat ? Consultez le site de l'<a href="https://www.observatoire-energieclimat-hautsdefrance.org/" target="_blank">Observatoire énergie-climat</a>.</p>
			</div>
			<div>
				<img src="img/logo_climat.svg" alt="logo Climat" loading="lazy" />
			</div>
		</div>
	</section>
	<SubFooter />
</div>
);
