import { Component } from "react";

// Keeps optional enhancements (terminal, WebGL) from taking the whole page down.
export class ErrorBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error) {
        console.warn("Enhancement failed and was disabled:", error);
    }

    render() {
        return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
    }
}
