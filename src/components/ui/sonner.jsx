import { Toaster as Sonner } from "sonner";
import { useTheme } from "@/theme/theme-context";

const Toaster = (props) => {
    const { theme } = useTheme();
    return (
        <Sonner
            theme={theme}
            position="bottom-center"
            className="toaster group"
            toastOptions={{
                classNames: {
                    toast: "group toast !bg-surface-2 !text-foreground !border-border !font-mono !text-xs !rounded-full !shadow-xl",
                    description: "!text-muted-foreground",
                },
            }}
            {...props}
        />
    );
};

export { Toaster };
