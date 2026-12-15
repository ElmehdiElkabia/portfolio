// Tiny event bus so any button can open the terminal without prop drilling.
const EVT = "terminal:open";

export const openTerminal = () => window.dispatchEvent(new CustomEvent(EVT));

export const onOpenTerminal = (cb) => {
    window.addEventListener(EVT, cb);
    return () => window.removeEventListener(EVT, cb);
};
