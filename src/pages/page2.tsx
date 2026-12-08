import { PageProps } from "@geo2france/api-dashboard";

import {
    Dashboard,
    Dataset,
    Debug,
    Control,
    Select,
    useControl,
    useDatasets,
    ChartEvolution,
    ChartComparison
} from "@geo2france/api-dashboard/dsl";


// Hook générique de concaténation des datasets
export const useConcatDatasets = (ids: string[]) => {

    const datasets = useDatasets(ids);

    const isFetching =
        datasets.length !== ids.length ||
        datasets.some(d => d.isFetching);

    const isError = datasets.some(d => d.isError);

    const data = datasets.flatMap(d => d.data ?? []);

    return { data, isFetching, isError };
};

const SelectTerritoire = () => {

    const { data } = useConcatDatasets([
        "enr_region",
        "enr_dep",
        "enr_epci"
    ]);

    const typeTerritoire = useControl("type_territoire");

    // Récupération des territoires correspondant à l'échelon
    const territoires = data.filter(row =>
        !typeTerritoire ||
        typeTerritoire === "Tous" ||
        row.type_territoire === typeTerritoire
    );

    // Liste des noms de territoires sans doublons
    const options = [
        "Tous",
        ...Array.from(
            new Set(
                territoires
                    .map(row => String(row.nom_territoire ?? ""))
                    .filter(Boolean)
            )
        ).sort((a, b) => a.localeCompare(b, "fr"))
    ];

    return (
        <Select
            name="nom_territoire"
            label="Territoire"
            options={options}
            initial_value="Tous"
        />
    );
};

// Graphiques utilisant le dataset concaténé
const GraphiquesEnr = () => {

    // Récupération des données concaténées
    const { data, isFetching, isError } = useConcatDatasets([
        "enr_region",
        "enr_dep",
        "enr_epci"
    ]);

    // Récupération des contrôles
    const annee = useControl("annee");
    const typeTerritoire = useControl("type_territoire");
    const nomTerritoire = useControl("nom_territoire");

    // Filtrage dynamique
    const dataFiltree = data.filter(row => {

    const filtreAnnee =
        !annee ||
        annee === "Tous" ||
        String(row.annee) === String(annee);

    const filtreTypeTerritoire =
        !typeTerritoire ||
        typeTerritoire === "Tous" ||
        row.type_territoire === typeTerritoire;

    const filtreNomTerritoire =
        !nomTerritoire ||
        nomTerritoire === "Tous" ||
        row.nom_territoire === nomTerritoire;

    return (
        filtreAnnee &&
        filtreTypeTerritoire &&
        filtreNomTerritoire
    );
});

    // Vérification des données
    console.log("Dataset concaténé :", data);
    console.log("Dataset filtré :", dataFiltree);
    console.log("Nombre de lignes :", dataFiltree.length);

    // Gestion des erreurs et du chargement
    if (isError) {
        return <div>Erreur de chargement des données</div>;
    }

    if (isFetching) {
        return <div>Chargement des données...</div>;
    }

    if (!dataFiltree.length) {
        return <div>Aucune donnée disponible</div>;
    }

    return (
        <>
            <ChartEvolution
                title="Évolution des énergies renouvelables"
                dataset={dataFiltree}
                timeKey="annee"
                valueKey="nombre_installations"
            />

            <ChartComparison
                title="Répartition des énergies renouvelables"
                dataset={dataFiltree}
                nameKey="filiere"
                valueKey="production_gwh"
                chartType="donut"
            />
        </>
    );
};


// Page du tableau de bord
export const Test: React.FC<PageProps> = () => (

    <Dashboard name="Énergies renouvelables">

        <Debug />

        {/* ============================= */}
        {/* SOURCES DE DONNÉES            */}
        {/* ============================= */}

        <Dataset
            id="enr_region"
            type="wfs"
            url="https://www.geo2france.fr/geoserver/cerdd/ows"
            resource="cerdd:Cerdd_orec_enr_bilan_region"
        />

        <Dataset
            id="enr_dep"
            type="wfs"
            url="https://www.geo2france.fr/geoserver/cerdd/ows"
            resource="cerdd:Cerdd_orec_enr_bilan_departement"
        />

        <Dataset
            id="enr_epci"
            type="wfs"
            url="https://www.geo2france.fr/geoserver/cerdd/ows"
            resource="cerdd:Cerdd_orec_enr_bilan_epci"
        />


        {/* ============================= */}
        {/* CONTRÔLES                     */}
        {/* ============================= */}

        <Control>

            <Select
                name="annee"
                label="Année"
                options={[
                    "Tous",
                    "2019",
                    "2020",
                    "2021",
                    "2022"
                ]}
                initial_value="Tous"
            />

            <Select
                name="type_territoire"
                label="Échelon territorial"
                options={[
                    "Tous",
                    "Région",
                    "Département",
                    "EPCI"
                ]}
                initial_value="Tous"
            />

            <SelectTerritoire />

        </Control>


        {/* ============================= */}
        {/* GRAPHIQUES                    */}
        {/* ============================= */}

        <GraphiquesEnr />

    </Dashboard>
);