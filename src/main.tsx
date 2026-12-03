import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-600.css";
import "@fontsource/source-sans-3/latin-700.css";
import "@fontsource/source-sans-3/latin-900.css";
import "@fontsource/source-sans-3/vietnamese-400.css";
import "@fontsource/source-sans-3/vietnamese-600.css";
import "@fontsource/source-sans-3/vietnamese-700.css";
import "@fontsource/source-sans-3/vietnamese-900.css";

import "./styles/global.css";
import './styles/themes.css';
import "./styles/v12-12-overrides.css";
import { App } from "./App";
import "./styles/aqw-archive.css";
import "./styles/aqwvn-typography.css";
import "./styles/aqwvn-refinement-v2.css"; // AQWVN-UI-REFINEMENT-V2 // AQWVN-TYPOGRAPHY-V1
import "./styles/aqwvn-black-chancery.css"; // AQWVN-BLACK-CHANCERY-V3
import "./styles/aqwvn-font-scope-v4.css"; // AQWVN-FONT-CLASS-HISTORY-V4
import "./styles/aqwvn-codex-ui-v10.css";
import "./styles/aqwvn-codex-layout-v5.css"; // AQWVN-CODEX-LAYOUT-V5
import "./styles/aqwvn-scoped-ui-v8.css"; // AQWVN-SCOPED-UI-V8
import "./styles/aqwvn-enhancement-ui-v9.css"; // AQWVN-ENHANCEMENT-V9
import "./styles/guide-readability.css";
import {loadRouteViews} from './features/route-views';
// Keep prerendered Hero visible while its route code loads. All route CSS is
// in the initial stylesheet; server HTML and metadata never depend on Suspense.
loadRouteViews(location.pathname).then(()=>createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)).catch(()=>{const p=document.createElement('p');p.setAttribute('role','alert');p.textContent='Không tải được phần tương tác. Hãy tải lại trang.';document.getElementById('root')?.prepend(p);});
