import Snow from "./classes/Snow.js";

function SeasonalEvents() {
    const now = new Date();
    const date = now.getDate() * 100 + (now.getMonth() + 1);

    switch (true) {
        case date >= 112 && date <= 601: // christmas
            new Snow({ count: 50 });
            break;
        default:
            return;
    }
}

SeasonalEvents();