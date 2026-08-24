import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { BackgroundMusicProvider } from "./components/BackgroundMusic";
import { About } from "./pages/About";
import { Home } from "./pages/Home";
import { PlanifyBidCaseStudy } from "./pages/PlanifyBidCaseStudy";
import { PlanifyCaseStudy } from "./pages/PlanifyCaseStudy";

export default function App() {
  return (
    <BackgroundMusicProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-contact" element={<About />} />
          <Route path="/planify-onboarding" element={<PlanifyCaseStudy />} />
          <Route
            path="/planify-bid-management"
            element={<PlanifyBidCaseStudy />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BackgroundMusicProvider>
  );
}
