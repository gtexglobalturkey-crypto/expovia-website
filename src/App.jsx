import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import About from "./pages/About";
import AirHockeyPrivacyPolicy from "./pages/AirHockeyPrivacyPolicy";
import AnalogLifePrivacyPolicy, {
  AnalogLifePrivacyPolicyTr,
} from "./pages/AnalogLifePrivacyPolicy";
import CircuitFlowPrivacyPolicy from "./pages/CircuitFlowPrivacyPolicy";
import Contact from "./pages/Contact";
import ContechVietnam2027 from "./pages/ContechVietnam2027";
import CookiePolicy from "./pages/CookiePolicy";
import EchoPathPrivacyPolicy, {
  EchoPathPrivacyPolicyTr,
} from "./pages/EchoPathPrivacyPolicy";
import Exhibitions from "./pages/Exhibitions";
import FlipItPrivacyPolicy from "./pages/FlipItPrivacyPolicy";
import Home from "./pages/Home";
import GemIndonesia2027 from "./pages/GemIndonesia2027";
import Industries from "./pages/Industries";
import IndustryDetail from "./pages/IndustryDetail";
import MozaikPrivacyPolicy from "./pages/MozaikPrivacyPolicy";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import SecurexSouthAfrica2027 from "./pages/SecurexSouthAfrica2027";
import Services from "./pages/Services";
import TermsOfUse from "./pages/TermsOfUse";
import TiltPrivacyPolicy from "./pages/TiltPrivacyPolicy";
import Viamate from "./pages/Viamate";
import ViamatePrivacyPolicy from "./pages/ViamatePrivacyPolicy";
import Viawa from "./pages/Viawa";

import ScrollToTop from "./components/layout/ScrollToTop";
import WhatsAppButton from "./components/ui/WhatsAppButton";
import AnalyticsConsent from "./components/analytics/AnalyticsConsent";
import { NewsIndex, NewsArticle } from "./components/news/NewsContent";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route path="/bilgi-ve-haberler" element={<NewsIndex lang="tr" />} />
        <Route path="/bilgi-ve-haberler/:slug" element={<NewsArticle lang="tr" />} />
        <Route path="/news" element={<NewsIndex lang="en" />} />
        <Route path="/news/:slug" element={<NewsArticle lang="en" />} />
        <Route
          path="/exhibitions"
          element={<Exhibitions />}
        />

        <Route
          path="/exhibition-detail"
          element={<Navigate to="/exhibitions" replace />}
        />

        <Route
          path="/exhibition-detail/securex-south-africa-2027"
          element={<SecurexSouthAfrica2027 />}
        />

        <Route
          path="/exhibition-detail/contech-vietnam-2027"
          element={<ContechVietnam2027 />}
        />

        <Route path="/exhibition-detail/inapa-2027" element={<GemIndonesia2027 event="inapa" />} />
        <Route path="/exhibition-detail/transport-logistics-indonesia-2027" element={<GemIndonesia2027 event="logistics" />} />

        <Route
          path="/industries"
          element={<Industries />}
        />

        <Route
          path="/industries/:sectorSlug"
          element={<IndustryDetail />}
        />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/viamate"
          element={<Viamate />}
        />

        <Route path="/analog-life/privacy" element={<AnalogLifePrivacyPolicy />} />

        <Route path="/analog-life/privacy/tr" element={<AnalogLifePrivacyPolicyTr />} />

        <Route path="/flip-it/privacy" element={<FlipItPrivacyPolicy />} />

        <Route path="/tilt/privacy" element={<TiltPrivacyPolicy />} />

        <Route path="/mozaik/privacy" element={<MozaikPrivacyPolicy />} />

        <Route path="/air-hockey/privacy" element={<AirHockeyPrivacyPolicy />} />

        <Route path="/circuit-flow/privacy" element={<CircuitFlowPrivacyPolicy />} />

        <Route path="/echo-path/privacy" element={<EchoPathPrivacyPolicy />} />

        <Route path="/echo-path/privacy/tr" element={<EchoPathPrivacyPolicyTr />} />

        <Route
          path="/viamate/privacy"
          element={<ViamatePrivacyPolicy />}
        />

        <Route
          path="/viawa"
          element={<Viawa />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        <Route
          path="/cookie-policy"
          element={<CookiePolicy />}
        />

        <Route
          path="/terms-of-use"
          element={<TermsOfUse />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>

      <WhatsAppButton />
      <AnalyticsConsent />
    </BrowserRouter>
  );
}

export default App;
