import { PageProps } from "@geo2france/api-dashboard";
import { SubFooter } from "../components_trace/SubFooter";
import { Button, Popover } from "antd";
import { InfoCircleOutlined } from "@ant-design/icons";
import type { ComponentProps } from "react";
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
  ChartComparison,
  Palette,
  Map,
  usePalette,
  usePaletteLabels
} from "@geo2france/api-dashboard/dsl";

import { useSearchParams } from "react-router-dom";
import "maplibre-gl/dist/maplibre-gl.css";

const FILTRES_PAR_DEFAUT = {
  annee: "2018",
  echelle: "Région",
  territoire: "tous",
};

type Props = ComponentProps<typeof ChartComparison>;

export const ChartComparisonVertical = (props: Props) => {
    const dataset = useDataset(props.dataset);
    const data = dataset?.data ?? [];

    // Agrégation des valeurs par catégorie
    const grouped = new globalThis.Map<string, number>();

    data.forEach(row => {
        const name = String(row[props.nameKey]);
        const value = Number(row[props.valueKey]);

        if (!Number.isFinite(value)) return;

        grouped.set(name, (grouped.get(name) ?? 0) + value);
    });

    const colors = usePalette({
        nColors: Math.max(1, grouped.size)
    });

    const colorsLabels = usePaletteLabels();

    const chartData = Array.from(grouped.entries()).map(
        ([name, value], index) => ({
            value: [name, value],
            itemStyle: {
                color: props.singleColor
                    ? colors?.[0]
                    : colorsLabels.find(c => c.label === name)?.color
                        ?? colors?.[index]
            }
        })
    );

return (
    <ChartComparison
        {...props}
        chartType="bar"
        option={{
            ...props.option,
            legend: {
                show: true,
                type: "scroll",
                bottom: 0
            },
            grid: {
                bottom: 70,
                containLabel: true
            },
            xAxis: {
                type: "category",
                name: "",
                data: chartData.map(item => String(item.value[0])),
                axisLabel: {
                    show: false,
                    formatter: "{value}"
                }
            },
            yAxis: {
                type: "value",
                name: props.unit
            },
            series: chartData.map(item => ({
                name: String(item.value[0]),
                type: "bar",
                stack: "categories",
                data: [item],
                itemStyle: item.itemStyle,
                encode: { x: 0, y: 1 },
                label: {
                    show: false
                }
            }))
        }}
    />
);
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

export const DashboardClimatFluxCarbone: React.FC<PageProps> = () => {
  const annee = useControl("annee") ?? FILTRES_PAR_DEFAUT.annee;
  const echelle = useControl("echelle") ?? FILTRES_PAR_DEFAUT.echelle;
  const territoire = useControl("territoire") ?? FILTRES_PAR_DEFAUT.territoire;
  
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
      value: FILTRES_PAR_DEFAUT.territoire
    },
    ...Array.from(territoiresParCode, ([value, label]) => ({ value, label }))
    .sort((a, b) => a.label.localeCompare(b.label, "fr")),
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

  /* Calcul de la part des émissions totales de GES */

  const lignesSequestration =
    useDataset("cerdd_orec_part_sequestree")?.data ?? [];

  let totalSequestre = 0;
  let totalEmissions = 0;

  // Additionne les quantités séquestrées et les émissions sur toutes les lignes.
  // Une valeur manquante rend le total correspondant invalide.

  for (const ligne of lignesSequestration) {
    totalSequestre += Number(ligne.total_flux_sequestration_teqco2 ?? NaN);
    totalEmissions += Number(ligne.total_emissions_ges_teqco2 ?? NaN);
  }

  // Part globale (%) = total séquestré / total des émissions × 100.
  // Renvoie null si un total est invalide ou si les émissions sont ≤ 0.
  const partGlobaleGES =
    Number.isFinite(totalSequestre) &&
    Number.isFinite(totalEmissions) &&
    totalEmissions > 0
      ? (100 * totalSequestre) / totalEmissions
      : null;

  return (
    <Dashboard name="TrACE - Flux Carbone">
      <Debug />

      <Palette
        steps={[
          "#212166",
          "#5CB5CF",
          "#F4CB45",
          "#ffaf2e",
          "#a52b68",
          "#8484c1",
          "#266e7a",
          "#95b244",
        ]}
        labels={{
          Forêts: "#95B244",
          Cultures: "#ffaf2e",
          Prairies: "#266E7A",
          "Sols artificiels": "#a52b68",
          "Zones humides": "#5CB5CF",
          "Produits bois": "#987660",
          Vergers: "#F4CB45",
        }}
      />

      <Dataset
        id="cerdd_flux_carbone"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_flux_carbone_tout_echelon"
      >
        <Filter field="annee">{annee}</Filter>
        <Filter field="type_territoire">{echelle}</Filter>

        {territoire !== FILTRES_PAR_DEFAUT.territoire && (
          <Filter field="code_territoire">{territoire}</Filter>
        )}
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
        <Filter field="annee">{annee}</Filter>
        <Filter field="type_territoire">{echelle}</Filter>
        {territoire !== FILTRES_PAR_DEFAUT.territoire && (
          <Filter field="code_territoire">{territoire}</Filter>
        )}
        <Producer url="https://observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference">
          Observatoire énergie-climat Hauts-de-France - Cerdd
        </Producer>
      </Dataset>

      <Dataset
        id="cerdd_flux_carbone_map"
        type="wfs"
        url="https://www.geo2france.fr/geoserver/cerdd/wfs"
        resource="cerdd:Cerdd_orec_flux_carbone_tout_echelon"
      >
        <Filter field="annee">{annee}</Filter>
        <Filter field="type_territoire">{echelle}</Filter>

        {territoire !== FILTRES_PAR_DEFAUT.territoire && (
          <Filter field="code_territoire">{territoire}</Filter>
        )}

        <Transform>{`
          SELECT
            code_territoire,
            SUM(flux_carbone_en_tco2e) AS flux_carbone_en_tco2e
          FROM ?
          GROUP BY code_territoire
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
        <Filter field="annee">{annee}</Filter>
        <Filter field="type_territoire">{echelle}</Filter>
        <Producer url="https://observatoire-energieclimat-hautsdefrance.org/donnees/telecharger-donnees-de-reference">
          Observatoire énergie-climat Hauts-de-France - Cerdd
        </Producer>
      </Dataset>

      <Control>
        
        <Select
          name="annee"
          label="Année"
          options={["2018"]}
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
        showSearch
        options={optionsTerritoires}
      />
        <Button htmlType="button" onClick={reinitialiserFiltres}>
          Réinitialiser
        </Button>
      </Control>

      <div className="trace__dashboardTitle">
        <h1>Flux de carbone dans les sols et la biomasse</h1>
      </div>

      <Map
        dataset="cerdd_flux_carbone_map"
        title={`Flux de carbone par territoire en ${annee}`}
        color="#F4CB45"
        nClasses={4}
        interpolationMethod="jenks"
        valueKey={"flux_carbone_en_tco2e"}
        popup
        popupFormatter={(ligne) => {
          const flux = ligne.flux_carbone_en_tco2e;

          return (
            <div className="trace__popupMap">
              <div className="trace__popupMapTerritory">{ligne.lib_ter}</div>
              <div>
                <div className="trace__popupMapKey">
                  {" "}
                  {flux == null
                    ? "—"
                    : `${formatChiffreCleTrace.format(flux)} t éqCO₂`}
                </div>
                Flux de carbone en {annee}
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

      <ChartComparisonVertical
        chartType="bar"
        title={`Flux de carbone par occupation du sol en ${annee}`}
        dataset="cerdd_flux_carbone"
        label="percent"
        nameKey="occupation_sol_finale"
        singleColor={false}
        unit="t eqCO2/an"
        valueKey="flux_carbone_en_tco2e"        
        
      />

      <div className="trace__chiffreCles">
        <ChiffreCleTrace
          titre="Carbone séquestré par an"
          valeur={lignesSequestration.length > 0 ? totalSequestre : null}
          unite="t éqCO₂/an"
          periode="Moyenne annuelle 2012–2018"
          dataset="cerdd_orec_part_sequestree"
        />
        <ChiffreCleTrace
          titre="Part des émissions totales de GES du territoire séquestrées "
          valeur={partGlobaleGES}
          unite="%"
          periode={`Pour l'année ${annee} par les puits de carbone naturels`}
          dataset="cerdd_orec_part_sequestree"
        />
      </div>      
    <SubFooter />
    </Dashboard>
  );
};
