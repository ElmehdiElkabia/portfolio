import { useLocation } from "react-router-dom";

const NotFound = () => {
    const location = useLocation();
    return (
        <main className="relative min-h-screen grid place-items-center px-6">
            <div className="stage" aria-hidden="true" />
            <div className="relative font-mono">
                <p className="label mb-4">error</p>
                <h1 className="font-display text-[8rem] leading-none font-semibold tracking-[-0.06em]">404</h1>
                <p className="mt-4 text-muted-foreground">
                    <span className="text-signal-ink">$</span> cd {location.pathname}: no such file or directory
                </p>
                <a href={import.meta.env.BASE_URL} className="btn-signal mt-8">
                    Return to home
                </a>
            </div>
        </main>
    );
};

export default NotFound;
