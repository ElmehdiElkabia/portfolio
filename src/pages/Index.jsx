import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/hero/Hero";
import Work from "@/components/work/Work";
import Stack from "@/components/stack/Stack";
import Journey from "@/components/journey/Journey";
import Contact from "@/components/contact/Contact";
import TerminalHost from "@/components/terminal/TerminalHost";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const Index = () => (
    <div className="relative min-h-screen overflow-x-clip">
        <div className="stage" aria-hidden="true" />
        <div className="relative z-10">
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
                <Hero />
                <Work />
                <Stack />
                <Journey />
                <Contact />
            </main>
            <Footer />
        </div>
        <ErrorBoundary>
            <TerminalHost />
        </ErrorBoundary>
    </div>
);

export default Index;
