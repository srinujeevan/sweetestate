import { AppEnvironment } from './environment.model';

/**
 * GitHub Pages demo build (npm run build:gh-pages), served from
 * https://srinujeevan.github.io/sweetestate/. Canonical URLs, Open Graph,
 * structured data and sitemap point at this address so search engines are
 * never told about a domain that is not live yet.
 */
export const environment: AppEnvironment = {
  production: true,
  siteUrl: 'https://srinujeevan.github.io/sweetestate',
  apiBaseUrl: null,
  ga4MeasurementId: null,
  googleSiteVerification: null,
  adminPrototypeEnabled: true,
};
