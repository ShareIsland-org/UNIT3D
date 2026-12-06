import Snow from "./classes/Snow.js";

function SeasonalEvents() {
    const now = new Date();
    const date = (now.getMonth() + 1) * 100 + now.getDate();

    switch (true) {
        case date >= 1201 || date <= 106: // christmas
            new Snow({ count: 50 });
            break;
        default:
            return;
    }
}

SeasonalEvents();