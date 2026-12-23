import "./index.css";

import { DashboardApp, PagesGroup } from "@geo2france/api-dashboard";
import { config } from "./config";
import { MaPremierePage } from "./pages/page1";
import { Accueil } from "./pages/page_accueil";
import { Presentation } from "./pages/page_presentation";
import { Methodologie } from "./pages/page_methodologie";
import { ClimatApropos } from "./pages/page_climat_apropos";
import { DashboardClimatFluxCarbone } from "./pages/page_climat_fluxcarbone";
import { EnergieApropos } from "./pages/page_energie_apropos";
import { DashboardEnergieENR } from "./pages/page_energie_productionenr";

import { MentionsLegales } from "./pages/page_mentionslegales";
import { PolitiquesConf } from "./pages/page_politiquesconfidentialites";

const App: React.FC = () => {
  return (
    <DashboardApp {...config}>
      <Accueil title="Accueil" icon="akar-icons:home-alt1" />
      <Presentation
        title="Qui sommes-nous ?"
        icon="material-symbols:account-box-outline"
      />
      <Methodologie title="Méthodologies" icon="akar-icons:book" />
      <PagesGroup
        title="Climat"
        icon={
          <img
            src="img/logo_climat_white.svg"
            alt=""
            style={{ width: 18, height: 18 }}
          />
        }
      >
        <ClimatApropos title="À propos" icon="" />
        <DashboardClimatFluxCarbone title="Flux de carbone" icon="" />
      </PagesGroup>
      <PagesGroup
        title="Énergie"
        icon={
          <img
            src="img/logo_energie_white.svg"
            alt=""
            style={{ width: 18, height: 18 }}
          />
        }
      >
        <EnergieApropos title="À propos" icon="" />
        <DashboardEnergieENR
          title="Production d'énergie renouvelable (EnR)"
          icon=""
        />
        <MaPremierePage title="MaPremierePage" icon="" />
      </PagesGroup>
      <MentionsLegales
        hidden
        title="Mentions légales"
        icon="fluent:document-one-page-32-regular"
      />
      <PolitiquesConf
        hidden
        title="Politique de confidentialité"
        icon="fluent:document-one-page-32-regular"
      />
    </DashboardApp>
  );
};

export default App;
