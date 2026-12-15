
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import PageTitleUpdater from "./components/PageTitleUpdater/PageTitleUpdater.jsx";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <LanguageProvider>
      <div className="flex flex-col min-h-screen w-full bg-beigebg">
        <PageTitleUpdater />
        <Header />

        <main className="bg-beigebg flex-grow w-full">
          <Outlet />
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageProvider>
  );
}

export default App;