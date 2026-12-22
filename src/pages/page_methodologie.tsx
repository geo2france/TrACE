
import type { PageProps } from "@geo2france/api-dashboard";

import { SubFooter } from "../components_trace/SubFooter";

export const Methodologie = (_props: PageProps) => (
  <div className="trace__customPage trace__customPageEdito">
	<section className="trace__section">
		<div className="trace__resources">
			<h1>Les données Air-Climat-Énergie</h1>
			<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
			<h2>Publications et ressources</h2>
			<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
			<a className="trace__pdfLink" href="/pdf/bilan.pdf" target="_blank" rel="noopener noreferrer" title="Consulter le document">
				<svg className="trace__pdfIcon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M5 3h9l5 5v13H5z" />
					<path d="M14 3v6h5M8 13h8M8 17h8" />
				</svg>
				<div className="trace__pdfLinkText">
					<span>Rapport méthodologique Inventaire des émissions et consommations - Méthodologie 2024</span>
					<span className="trace__pdfLinkTextSmall">Atmo Hauts-de-France</span>
				</div>
				<svg className="trace__pdfArrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M4 12h15M13 6l6 6-6 6" />
				</svg>
			</a>
            <a className="trace__pdfLink" href="/pdf/bilan.pdf" target="_blank" rel="noopener noreferrer" title="Consulter le document">
				<svg className="trace__pdfIcon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M5 3h9l5 5v13H5z" />
					<path d="M14 3v6h5M8 13h8M8 17h8" />
				</svg>
				<div className="trace__pdfLinkText">
					<span>Note d’évolution méthodologique Inventaire des émissions Atmo Hauts-de-France disponible</span>
					<span className="trace__pdfLinkTextSmall">Atmo Hauts-de-France</span>
				</div>
				<svg className="trace__pdfArrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M4 12h15M13 6l6 6-6 6" />
				</svg>
			</a>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
			<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
			
		</div>		
	</section>	
	<SubFooter />
</div>
);
