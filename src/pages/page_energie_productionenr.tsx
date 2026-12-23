import { PageProps } from "@geo2france/api-dashboard";
import { SubFooter } from "../components_trace/SubFooter";
import { Button, Popover } from "antd";
import { InfoCircleOutlined } from "@ant-design/icons";
import {
  Transform,
  Dashboard,
  Dataset,
  useDataset,
  Filter,
  Producer,
  Control,
  useControl,
  Select,
  Debug,
  Join,
  ChartEvolution,
  ChartComparison,
  Palette,
  Map,
} from "@geo2france/api-dashboard/dsl";

import { useSearchParams } from "react-router-dom";
import "maplibre-gl/dist/maplibre-gl.css";

const FILTRES_PAR_DEFAUT = {
  annee: "2025",
  echelle: "Région",
  territoire: "tous",
  sous_filiere: "toutes",
};

type ChiffreCleTraceProps = {
  titre: string;
  valeur: number | null;
  unite: string;
  periode: string;
  dataset?: string;
};

const formatChiffreCleTrace = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 1,
});

const ChiffreCleTrace = ({
  titre,
  valeur,
  unite,
  periode,
  dataset,
}: ChiffreCleTraceProps) => {
  const affichable = valeur !== null && Number.isFinite(valeur);
  const producers = useDataset(dataset)?.producers ?? [];

  return (
    <div className="trace__chiffreCle">
      <div className="trace__chiffreCleHeader">
        <h3 className="trace__chiffreCleTitre">{titre}</h3>
        {producers.length > 0 && (
          <Popover
            trigger="click"
            title="Source des données"
            content={
              <small className="trace__chiffreCleSource">
                {producers.map(({ nom, url }, index) => (
                  <span key={nom}>
                    {index > 0 && ", "}
                    {url ? <a href={url}>{nom}</a> : nom}
                  </span>
                ))}
              </small>
            }
          >
            <Button
              type="text"
              shape="circle"
              size="small"
              icon={<InfoCircleOutlined />}
              aria-label="Source des données"
            />
          </Popover>
        )}
      </div>
      <div className="trace__chiffreCleValeur">
        {affichable ? formatChiffreCleTrace.format(valeur) : "—"}
        {affichable && <span className="trace__chiffreCleUnite">{unite}</span>}
      </div>
      <div className="trace__chiffreClePeriode">{periode}</div>
    </div>
  );
};

export const DashboardEnergieENR: React.FC<PageProps> = () => {
  const annee = useControl("annee") ?? FILTRES_PAR_DEFAUT.annee;
  const echelle = useControl("echelle") ?? FILTRES_PAR_DEFAUT.echelle;
  const territoire = useControl("territoire") ?? FILTRES_PAR_DEFAUT.territoire;
  const sousFiliere =
    useControl("sous_filiere") ?? FILTRES_PAR_DEFAUT.sous_filiere;

  const lignesTerritoires = useDataset("cerdd_territoires")?.data ?? [];

  const territoiresParCode = new globalThis.Map<string, string>();

  for (const ligne of lignesTerritoires) {
    if (ligne.code_territoire == null || ligne.code_territoire === "") {
      continue;
    }

    const code = String(ligne.code_territoire);
    territoiresParCode.set(code, String(ligne.nom_territoire ?? code));
  }

  const optionsTerritoires = [
    {
      label: "Tous les territoires",
      value: FILTRES_PAR_DEFAUT.territoire,
    },
    ...Array.from(territoiresParCode, ([value, label]) => ({
      value,
      label,
    })).sort((a, b) => a.label.localeCompare(b.label, "fr")),
  ];

  /* Gestion des filtres */

  const [params, setParams] = useSearchParams();

  const selectionnerTerritoire = (code: unknown) => {
    if (code == null || code === "") return;

    const suivants = new URLSearchParams(params);
    suivants.set("territoire", String(code));
    setParams(suivants);
  };

  const reinitialiserFiltres = () => {
    const suivants = new URLSearchParams(params);

    suivants.set("annee", FILTRES_PAR_DEFAUT.annee);
    suivants.set("echelle", FILTRES_PAR_DEFAUT.echelle);
    suivants.set("territoire", FILTRES_PAR_DEFAUT.territoire);
    suivants.set("sous_filiere", FILTRES_PAR_DEFAUT.sous_filiere);

    setParams(suivants);
  };

  const changerFiltre = (nom: "annee" | "echelle", valeur: string) => {
    const valeurParDefaut = FILTRES_PAR_DEFAUT[nom];
    const valeurActuelle = params.get(nom) ?? valeurParDefaut;

    if (valeur === valeurActuelle) return;

    const suivants = new URLSearchParams(params);
    suivants.set(nom, valeur);
    suivants.set("territoire", FILTRES_PAR_DEFAUT.territoire);
    setParams(suivants);
  };

  const couleursENR: Record<string, string> = {
    Éolien: "#212166",
    "PAC aérothermiques": "#F3A0A5",
    "PAC géothermiques": "#266E7A",
    Biogaz: "#5CB5CF",
    "Solaire photovoltaïque": "#F4EB6F",
    Hydraulique: "#8484C1",
    "Solaire thermique": "#A52B68",
    "Déchets ménagers incinérés": "#C595EE",
    "Bois domestique": "#8d7e72",
    "Chaufferies bois collectives et industrielles": "#80F5C1",
  };

  const lignesEvolution = useDataset("cerdd_enr_bilan_evolution")?.data ?? [];

  const sousFilieres = Array.from(
    new Set(lignesEvolution.map((ligne) => String(ligne.sous_filiere)))
  );

  const lignesEvolutionElec =
    useDataset("cerdd_enr_puissance_elec_evolution")?.data ?? [];

  const sousFilieresElec = Array.from(
    new Set(lignesEvolutionElec.map((ligne) => String(ligne.sous_filiere)))
  );

  /* Calcul du chiffre clé ENR */

  const lignesBilan = useDataset("cerdd_enr_bilan")?.data ?? [];

  const productionTotaleENR =
    lignesBilan.length > 0
      ? lignesBilan.reduce(
          (total, ligne) => total + Number(ligne.production_gwh ?? 0),
          0
        )
      : null;

  const historique = (useDataset("cerdd_enr_part_conso")?.data ?? []).map(
    (ligne) => ({
      annee: Number(ligne.annee),
      valeur: ligne.part_enr_dans_conso_finale_brute_en_pct,
      serie: "Part EnR dans la consommation finale brute",
    })
  );

  const objectifs = (useDataset("cerdd_enr_objectifs_sraddet")?.data ?? []).map(
    (ligne) => ({
      annee: Number(ligne.annee),
      valeur: ligne["objectif_en_%"],
      serie: "Objectif régional du SRADDET",
    })
  );

  const reference2012 = historique.find((ligne) => ligne.annee === 2012);

  if (reference2012 && !objectifs.some((ligne) => ligne.annee === 2012)) {
    objectifs.push({
      ...reference2012,
      serie: "Objectif régional du SRADDET",
    });
  }

  const evolutionEnr = [
    ...historique,
    ...(echelle === "Région" ? objectifs : []),
  ].sort((a, b) => a.annee - b.annee);

  return (
    <Dashboard name="TrACE - Production ENR">
      <Debug />

      <Palette
        steps={["#ffaf2e", "#212166", "#95B244"]}
        labels={{
          ...couleursENR,
          Chaleur: "#e66e46",
          Électricité: "#b8cd80",
          Gaz: "#221e30",
        }}
      />

      <Dataset
        id="cerdd_enr_bilan"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_enr_bilan_epci_pnr_departement_region"
      >
        <Filter field="annee">{annee}</Filter>
        <Filter field="type_territoire">{echelle}</Filter>
        {territoire !== FILTRES_PAR_DEFAUT.territoire && (
          <Filter field="code_territoire">{territoire}</Filter>
        )}
        {sousFiliere !== FILTRES_PAR_DEFAUT.sous_filiere && (
          <Filter field="sous_filiere">{sousFiliere}</Filter>
        )}

        <Transform>{`
          SELECT
            sous_filiere,
            vecteur,
            annee,
            code_territoire,
            SUM(production_gwh) AS production_gwh
          FROM ?
          GROUP BY annee, code_territoire, sous_filiere, vecteur
          ORDER BY production_gwh DESC
        `}</Transform>

        <Producer url="https://observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference">
          Observatoire énergie-climat Hauts-de-France - Cerdd
        </Producer>
      </Dataset>

      <Dataset
        id="cerdd_enr_bilan_evolution"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_enr_bilan_epci_pnr_departement_region"
      >
        <Filter field="type_territoire">{echelle}</Filter>
        {territoire !== FILTRES_PAR_DEFAUT.territoire && (
          <Filter field="code_territoire">{territoire}</Filter>
        )}
        {sousFiliere !== FILTRES_PAR_DEFAUT.sous_filiere && (
          <Filter field="sous_filiere">{sousFiliere}</Filter>
        )}

        <Transform>{`
            SELECT
              annee,
              sous_filiere,
              SUM(production_gwh) AS production_gwh
            FROM ?
            GROUP BY annee, sous_filiere
            ORDER BY annee ASC
          `}</Transform>

        <Producer url="https://observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference">
          Observatoire énergie-climat Hauts-de-France - Cerdd
        </Producer>
      </Dataset>

      <Dataset
        id="cerdd_enr_puissance_elec_evolution"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_enr_bilan_epci_pnr_departement_region"
      >
        <Filter field="type_territoire">{echelle}</Filter>
        <Filter field="vecteur">Électricité</Filter>

        {territoire !== FILTRES_PAR_DEFAUT.territoire && (
          <Filter field="code_territoire">{territoire}</Filter>
        )}

        {sousFiliere !== FILTRES_PAR_DEFAUT.sous_filiere && (
          <Filter field="sous_filiere">{sousFiliere}</Filter>
        )}

        <Transform>{`
            SELECT
              annee,
              sous_filiere,
              SUM(puissance_mw) AS puissance_mw
            FROM ?
            GROUP BY annee, sous_filiere
            ORDER BY annee ASC, sous_filiere ASC
          `}</Transform>

        <Producer url="https://observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference">
          Observatoire énergie-climat Hauts-de-France - Cerdd
        </Producer>
      </Dataset>

      <Dataset
        id="cerdd_enr_objectifs_sraddet"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_objectifs_sraddet_enr"
      >
        <Producer url="https://observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference">
          Observatoire énergie-climat Hauts-de-France - Cerdd
        </Producer>
      </Dataset>

      <Dataset
        id="cerdd_enr_part_conso"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_part_enr_conso_finale_brute_tout_echelon"
      >
        <Filter field="type_territoire">
          {echelle
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toUpperCase()}
        </Filter>
        {territoire !== FILTRES_PAR_DEFAUT.territoire && (
          <Filter field="code_territoire">{territoire}</Filter>
        )}
        <Transform>{`
            SELECT
              annee,
              SUM(total_prod_enr_et_conso_biocarburant_gwh) /
              SUM(consommation_finale_brute_gwh) * 100
                AS part_enr_dans_conso_finale_brute_en_pct
            FROM ?
            GROUP BY annee
            ORDER BY annee ASC
          `}</Transform>

        <Producer url="https://observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference">
          Observatoire énergie-climat Hauts-de-France - Cerdd
        </Producer>
      </Dataset>

      <Dataset
        id="cerdd_orec_part_sequestree"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_part_sequestree_tout_echelon"
        meta={{
          srsname: "EPSG:4326",
        }}
      >
        <Filter field="annee">2018</Filter>
        <Filter field="type_territoire">{echelle}</Filter>
        {territoire !== FILTRES_PAR_DEFAUT.territoire && (
          <Filter field="code_territoire">{territoire}</Filter>
        )}

        <Transform>{`
        SELECT DISTINCT
          code_territoire, 
          geometry
        FROM ?
      `}</Transform>
      </Dataset>

      <Dataset
        id="cerdd_bilan_enr_map"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_enr_bilan_epci_pnr_departement_region"
      >
        <Filter field="annee">{annee}</Filter>
        <Filter field="type_territoire">{echelle}</Filter>
        {territoire !== FILTRES_PAR_DEFAUT.territoire && (
          <Filter field="code_territoire">{territoire}</Filter>
        )}
        {sousFiliere !== FILTRES_PAR_DEFAUT.sous_filiere && (
          <Filter field="sous_filiere">{sousFiliere}</Filter>
        )}
        <Transform>{`
        SELECT
          code_territoire,
          type_territoire,
          nom_territoire,
          annee,
          SUM(production_gwh) AS production_gwh,
          SUM(puissance_mw) AS puissance_mw
        FROM ?
        GROUP BY
          code_territoire,
          type_territoire,
          nom_territoire,
          annee
      `}</Transform>
        <Join
          dataset="cerdd_orec_part_sequestree"
          joinKey="code_territoire"
          joinType="inner"
        />
        <Producer url="https://observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference">
          Observatoire énergie-climat Hauts-de-France - Cerdd
        </Producer>
      </Dataset>

      <Dataset
        id="cerdd_territoires"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_flux_carbone_tout_echelon"
        meta={{
          properties: [
            "annee",
            "type_territoire",
            "code_territoire",
            "nom_territoire",
          ],
        }}
      >
        <Filter field="annee">2018</Filter>
        <Filter field="type_territoire">{echelle}</Filter>
        <Producer url="https://observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference">
          Observatoire énergie-climat Hauts-de-France - Cerdd
        </Producer>
      </Dataset>

      <Control>
        <Select
          name="annee"
          label="Année"
          options={[
            "2025",
            "2024",
            "2023",
            "2022",
            "2021",
            "2020",
            "2019",
            "2018",
            "2017",
            "2016",
            "2015",
            "2014",
            "2013",
            "2012",
            "2011",
            "2010",
          ]}
          arrows={true}
          onChange={(valeur) => changerFiltre("annee", valeur)}
        />
        <Select
          name="echelle"
          label="Échelle territoriale"
          options={[
            {
              label: "Région",
              value: "Région",
            },
            {
              label: "Département",
              value: "Département",
            },
            {
              label: "EPCI",
              value: "EPCI",
            },
            {
              label: "SCOT",
              value: "SCOT",
            },
          ]}
          onChange={(valeur) => changerFiltre("echelle", valeur)}
        />
        <Select
          name="territoire"
          label="Territoire"
          options={optionsTerritoires}
          showSearch
          initial_value={FILTRES_PAR_DEFAUT.territoire}
        />
        <Select
          name="sous_filiere"
          label="Filière"
          options={[
            {
              label: "Toutes les filières",
              value: FILTRES_PAR_DEFAUT.sous_filiere,
            },
            ...Object.keys(couleursENR)
              .sort((a, b) => a.localeCompare(b, "fr"))
              .map((filiere) => ({
                label: filiere,
                value: filiere,
              })),
          ]}
        />
        <Button htmlType="button" onClick={reinitialiserFiltres}>
          Réinitialiser
        </Button>
      </Control>

      <div className="trace__dashboardTitle">
        <h1>Production d'énergie renouvelable (EnR)</h1>
      </div>
      <Map
        dataset="cerdd_bilan_enr_map"
        title={`Production d'énergies renouvelables (GWh) en ${annee}`}
        color="#5CB5CF"
        nClasses={4}
        interpolationMethod="jenks"
        valueKey={"production_gwh"}
        popup
        popupFormatter={(ligne) => {
          const production_gwh = ligne.production_gwh;

          return (
            <div className="trace__popupMap">
              <div className="trace__popupMapTerritory">
                {ligne.nom_territoire}
              </div>
              <div>
                <div className="trace__popupMapKey">
                  {" "}
                  {production_gwh == null ? "—" : `${production_gwh} GWh`}
                </div>
                Production d'énergie renouvelable en {annee}
              </div>
              <button
                type="button"
                className="trace__popupMapBtn"
                onClick={() => selectionnerTerritoire(ligne.code_territoire)}
              >
                Filtrer sur ce territoire
              </button>
            </div>
          );
        }}
      />
      <ChartEvolution
        chartType="bar"
        title="Évolution de la production d'énergies renouvelables par filière (GWh)"
        dataset="cerdd_enr_bilan_evolution"
        nameKey="sous_filiere"
        timeKey="annee"
        unit="GWh"
        stack
        valueKey="production_gwh"
        option={{
          color: sousFilieres.map(
            (filiere) => couleursENR[filiere] ?? "#CCCCCC"
          ),
          tooltip: {
            axisPointer: {
              label: {
                formatter: (p) => String(new Date(p.value).getFullYear()),
              },
            },
          },
        }}
      />

      <div className="trace__chiffreCles w-100">
        <ChiffreCleTrace
          titre="Production totale des installations d’énergies renouvelables"
          valeur={productionTotaleENR}
          unite="GWh"
          periode={`Pour l'année ${annee}`}
          dataset="cerdd_enr_bilan"
        />
      </div>

      <ChartComparison
        chartType="donut"
        title={`Répartition de la production d’énergies renouvelables par filière en ${annee}`}
        dataset="cerdd_enr_bilan"
        nameKey="sous_filiere"
        unit="GWh"
        singleColor={false}
        valueKey="production_gwh"
        option={{
          color: sousFilieres.map(
            (filiere) => couleursENR[filiere] ?? "#CCCCCC"
          ),
        }}
      />

      <ChartComparison
        chartType="donut"
        title={`Répartition de la production d’énergies renouvelables par vecteur énergétique en ${annee}`}
        dataset="cerdd_enr_bilan"
        nameKey="vecteur"
        unit="GWh"
        singleColor={false}
        valueKey="production_gwh"
        option={{
          color: ["#ffaf2e", "#212166", "#95B244"],
        }}
      />

      <ChartEvolution
        chartType="line"
        title="Évolution de la puissance électrique installée par filière (MW)"
        dataset="cerdd_enr_puissance_elec_evolution"
        nameKey="sous_filiere"
        timeKey="annee"
        unit="MW"
        valueKey="puissance_mw"
        option={{
          color: sousFilieresElec.map(
            (filiere) => couleursENR[filiere] ?? "#CCCCCC"
          ),
          tooltip: {
            axisPointer: {
              label: {
                formatter: (p) => String(new Date(p.value).getFullYear()),
              },
            },
          },
        }}
      />

      <ChartEvolution
        chartType="line"
        title="Évolution de la part d'énergies renouvelables dans la consommation finale brute (%)"
        dataset={evolutionEnr}
        timeKey="annee"
        nameKey="serie"
        valueKey="valeur"
        unit="%"
        stack={false}
        option={{
          tooltip: {
            axisPointer: {
              label: {
                formatter: (p) => String(new Date(p.value).getFullYear()),
              },
            },
          },
          color: ["#5CB5CF", "#ffaf2e"],
          yAxis: {
            min: 0,
            axisLabel: {
              formatter: "{value} %",
            },
          },
          series: [
            {
              name: "Part EnR dans la consommation finale brute",
              type: "bar",
              data: historique.map((ligne) => [
                String(ligne.annee),
                ligne.valeur,
              ]),
            },
            ...(echelle === "Région"
              ? [
                  {
                    name: "Objectif régional du SRADDET",
                    type: "line" as const,
                    data: objectifs.map((ligne) => [
                      String(ligne.annee),
                      ligne.valeur,
                    ]),
                    lineStyle: {
                      type: "dotted" as const,
                    },
                    symbol: "circle",
                    symbolSize: 7,
                  },
                ]
              : []),
          ],
        }}
      />

      <SubFooter />
    </Dashboard>
  );
};
