import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

const LINKS = [
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["Email", `mailto:${profile.email}`],
];

export default function Footer() {
    return (
        <footer className="relative border-t border-border">
            <div className="container py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm text-muted-foreground">
                <p>
                    © {new Date().getFullYear()} <span className="text-foreground font-medium">{profile.name}</span>
                </p>
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    {LINKS.map(([label, href]) => (
                        <li key={label}>
                            <a
                                href={href}
                                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                className="hover:text-foreground link-underline"
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="#top" className="group inline-flex items-center gap-2 hover:text-foreground">
                            <ArrowUp className="h-4 w-4 transition-transform duration-300 ease-back group-hover:-translate-y-0.5" aria-hidden="true" />
                            Back to top
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
}
