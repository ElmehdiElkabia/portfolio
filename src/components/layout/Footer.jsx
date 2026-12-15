import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
    return (
        <footer className="relative border-t border-border">
            <div className="container py-10 grid grid-cols-12 gap-6 items-end">
                <p className="col-span-12 md:col-span-6 text-sm text-muted-foreground">
                    © {new Date().getFullYear()} <span className="text-foreground font-medium">{profile.name}</span>. All rights reserved.
                </p>
                <div className="col-span-12 md:col-span-6 flex flex-wrap items-center md:justify-end gap-x-8 gap-y-3">
                    <span className="label">Built with React &amp; Tailwind CSS</span>
                    <a href="#top" className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                        <ArrowUp className="h-4 w-4 transition-transform duration-300 ease-back group-hover:-translate-y-0.5" />
                        Back to top
                    </a>
                </div>
            </div>
        </footer>
    );
}
