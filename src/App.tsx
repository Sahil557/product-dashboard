import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header, Home, ProductDetails, Setting } from "./pages/index";
import { Section } from "./components/ui";
import AppToast from "./components/ui/AppToast";

const App: React.FC = () => {

  return (
    <BrowserRouter>
    <AppToast />
      <div className="min-h-screen">
        <div className="fixed top-0 left-0 right-0 z-50">
          <Header />
        </div>

        <Section>
          <main className="flex-1 overflow-y-auto p-3 pt-19 mb-1 transition-all duration-600">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/settings" element={<Setting />} />
            </Routes>
          </main>
        </Section>
      </div>
    </BrowserRouter>
  );
};

export default App;
