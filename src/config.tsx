import { DashboardConfig } from '@geo2france/api-dashboard';

export const config: DashboardConfig = {
  title: "TrACE Hauts-de-France",
  subtitle: "Trajectoires Air-Climat-Énergie",
  visualIdentity: {
    name: 'TrACE',
    light: {
      colorPrimary: '#212166',
      colorLink: '#5cb5cf',
    },
    typography: {
      fontFamily: "'Roboto', system-ui, sans-serif",
    },
    borderRadius: 6,
    logo: {
      src: '/img/logo_TRACE_FS_baseline.svg',
      srcDark: '/img/logo_TRACE_FS_baseline.svg',
      alt: 'Logo TrACE HDF',
      height: 85,
    },
  },
  footerSlider: false,
  brands: [    
    {
      logo: '/img/logo_ademe.jpg',
      name: 'ADEME',
      url: 'https://www.ademe.fr/',
      height: 45,
    },
    {
      logo: '/img/logo_regionHDF_parten.jpg',
      name: 'Région Haut-de-France',
      url: 'https://www.hautsdefrance.fr/',
      height: 35,
    },
    {
      logo: '/img/logo_MEL.png',
      name: 'Cerdd',
      url: 'https://www.lillemetropole.fr/',
      height: 50,
    },
    {
      logo: '/img/logo_atmoHDF.jpg',
      name: 'Cerdd',
      url: 'https://www.atmo-hdf.fr/',
      height: 50,
    },
    {
      logo: '/img/logo_cerdd.png',
      name: 'Cerdd',
      url: 'https://cerdd.org/',
      height: 50,
    },
    {
      logo: '/img/logo_obs.png',
      name: 'ADEME',
      url: 'https://observatoire-energieclimat-hautsdefrance.org/',
      height: 50,
    },
  ],
  themeMode: 'light',
};