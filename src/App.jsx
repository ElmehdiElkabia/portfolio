import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "@/theme/ThemeProvider";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// One page. Anything other than the root path gets the 404 screen.
const isHome = () => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    const path = window.location.pathname.replace(/\/(index\.html)?$/, "");
    return path === base;
};

const App = () => (
    <ThemeProvider>
        {isHome() ? <Index /> : <NotFound />}
        <Analytics />
    </ThemeProvider>
);

export default App;
