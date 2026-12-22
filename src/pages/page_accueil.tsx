
import type { PageProps } from "@geo2france/api-dashboard";

import { SubFooter } from "../components_trace/SubFooter";


export const Accueil = (_props: PageProps) => (
  <div className="trace__customPage trace__customPageEdito">
    <section className="trace__section">
        <h1>TrACE Hauts-de-France</h1>
        <h2>Votre plateforme de visualisation des données Air-Climat-Énergie en région Hauts-de-France</h2>   

    <div className="trace__col2">
      <div>
          <p>
              Atmo Hauts-de-France et l'Observatoire Climat porté par le Cerdd
              vous présentent votre plateforme de visualisation des données
              Air-Climat-Énergie en région Hauts-de-France.
          </p>

          <p>Vous pourrez en quelques clics :</p>

          <ul>
              <li>Consulter vos données et exporter vos tableaux de bord</li>
              <li>Vous situer par rapport aux autres territoires</li>
              <li>Comparer vos résultats aux objectifs régionaux et nationaux</li>
              <li>Simuler l'impact de vos actions</li>
          </ul>
          <a href="#/qui-sommes-nous" className="trace__btn-more">
            En savoir plus
            <svg
                className="trace__btn-arrow"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="currentColor"
            >
                <path d="M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M6,13H14L10.5,16.5L11.92,17.92L17.84,12L11.92,6.08L10.5,7.5L14,11H6V13Z" />
            </svg>
        </a>
      </div>
      <div className="trace__video">
          <iframe
              src="https://www.youtube-nocookie.com/embed/2rk6_uX6l7A"
              title="Présentation de TrACE Hauts-de-France"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
          />
      </div>
    </div>
    </section>
    <div className="trace__numberKeys">
        <div className="trace__numberKey">
            <span className="">Émissions des GES</span>
            <span className="numberKey__num">-31%</span>
            <span className="">Entre 2008 et 2022</span>
        </div>
        <div className="trace__numberKey">
            <span className="">Flux de carbone</span>
            <span className="numberKey__num">4,2%</span>
            <span className="">part des émissions de GES séquestrées en 2018</span>
        </div>
        <div className="trace__numberKey">
            <span className="">Énergies renouvelables (EnR)</span>
            <span className="numberKey__num">16%</span>
            <span className="">part d'EnR dans la consommation finale brute en 2022</span>
        </div>
        <div className="trace__numberKey">
            <span className="">Émissions de polluants à effets sanitaires</span>
            <span className="numberKey__num">-18%</span>
            <span className="">évolution des rejets d'ammoniac par le secteur agricole entre 2008 et 2021</span>
        </div>
    </div>

    <SubFooter />

  </div>
);
