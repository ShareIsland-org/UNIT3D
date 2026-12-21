function SeasonalEvents() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const now = new Date();
    const date = (now.getMonth() + 1) * 100 + now.getDate();

    switch (true) {
        case date >= 1201 || date <= 106: // christmas
            import("./classes/Snow.js").then(({ default: Snow }) => new Snow({ count: 50 }));
            break;
        default:
            return;
    }
}

SeasonalEvents();