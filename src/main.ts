import '@fontsource/quicksand/latin-500.css';
import '@fontsource/quicksand/latin-700.css';
import './styles/main.css';
import { renderExpenses, renderVolunteers } from './components/details.ts';
import {
  renderTaxDeadline,
  setupAmounts,
  setupCopyButtons,
  setupShare,
  setupStickyButton,
} from './components/donate.ts';
import { createRouteMap } from './components/map.ts';
import { renderSummary } from './components/summary.ts';
import data from './data/campaign.json';
import { parseCampaign, progress } from './lib/campaign.ts';
import { byId } from './lib/dom.ts';

const campaign = parseCampaign(data);
const map = createRouteMap(byId('map'), progress(campaign));

renderSummary(campaign);
renderExpenses();
renderVolunteers();
renderTaxDeadline(new Date());
setupAmounts((amount) => map.preview((campaign.raised + amount) / campaign.goal));
setupCopyButtons();
setupStickyButton();
setupShare(__SITE_URL__);
