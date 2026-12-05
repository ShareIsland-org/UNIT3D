// based on https://github.com/hyperstown/pure-snow.js
export default class Snow {
    static {
        if (typeof SNOWFLAKES_COUNT !== "undefined") {
            this.snowflakesCount = SNOWFLAKES_COUNT;
        }

        if (typeof BASE_CSS !== "undefined") {
            this.baseCSS = BASE_CSS;
        }
    }

    constructor({ count = 200 } = {}) {
        this.snowflakesCount = count;    
        this.elementName = "snow";
        this.baseCSS = "";
        this.bodyHeightPx = null;
        this.pageHeightVh = null;
    
        if (!document.getElementById("snow-styles")) {
            const link = document.createElement("link");
            link.id = "snow-styles";
            link.rel = "stylesheet";
            link.href = "/shareisland/seasonal/styles/snow.css";
            document.head.appendChild(link);
        }
        this.createSnowContainer();
        this.createSnow();
    }

    createSnowContainer() {
        let seasonal = document.getElementById(this.elementName);

        if (!seasonal) {
            seasonal = document.createElement("div");
            seasonal.id = this.elementName;
            document.body.prepend(seasonal);
        }

        return seasonal;
    }


    setHeightVariables() {
        this.bodyHeightPx = window.innerHeight;
        this.pageHeightVh = 100;
    }

    getSnowAttributes(e = this.elementName) {
        const snowWrapper = document.getElementById(e);

        this.snowflakesCount = Number(
            snowWrapper?.dataset?.count || this.snowflakesCount
        );
    }

    showSnow(value) {
        const snowWrapper = document.getElementById(this.elementName);

        if (snowWrapper) {
            snowWrapper.style.display = value ? "block" : "none";
        }
    }

    generateSnow(snowDensity = 200) {
        snowDensity -= 1;

        const snowWrapper = document.getElementById(this.elementName);
        if (!snowWrapper) return;

        snowWrapper.innerHTML = "";

        for (let i = 0; i < snowDensity; i++) {
            const board = document.createElement("div");
            board.className = "snowflake";
            snowWrapper.appendChild(board);
        }
    }

    getOrCreateCSSElement() {
        let cssElement = document.getElementById("psjs-css");
        if (cssElement) return cssElement;

        cssElement = document.createElement("style");
        cssElement.id = "psjs-css";
        document.head.appendChild(cssElement);
        return cssElement;
    }

    addCSS(rule) {
        const cssElement = this.getOrCreateCSSElement();
        cssElement.innerHTML = rule;
        document.head.appendChild(cssElement);
    }

     randomInt(value = 100) {
        return Math.floor(Math.random() * value) + 1;
    }

    randomIntRange(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    getRandomArbitrary(min, max) {
        return Math.random() * (max - min) + min;
    }

    generateSnowCSS(snowDensity = 200) {
        const snowflakeName = "snowflake";
        let rule = this.baseCSS;

        for (let i = 1; i < snowDensity; i++) {
            const randomX = Math.random() * 100;
            const randomOffset = Math.random() * 10;
            const randomXEnd = randomX + randomOffset;
            const randomXEndYoyo = randomX + randomOffset / 2;
            const randomYoyoTime = this.getRandomArbitrary(0.3, 0.8);
            const randomYoyoY = randomYoyoTime * this.pageHeightVh;
            const randomScale = Math.random();
            const fallDuration = this.randomIntRange(
                10,
                (this.pageHeightVh / 10) * 3
            );
            const fallDelay = this.randomInt(
                (this.pageHeightVh / 10) * 3
            ) * -1;
            const opacity = Math.random();

            rule += `
                .${snowflakeName}:nth-child(${i}) {
                    opacity: ${opacity};
                    transform: translate(${randomX}vw, -10px) scale(${randomScale});
                    animation: fall-${i} ${fallDuration}s ${fallDelay}s linear infinite;
                }

                @keyframes fall-${i} {
                    ${randomYoyoTime * 100}% {
                    transform: translate(${randomXEnd}vw, ${randomYoyoY}vh) scale(${randomScale});
                    }
                    to {
                    transform: translate(${randomXEndYoyo}vw, ${this.pageHeightVh}vh) scale(${randomScale});
                    }
                }
            `;
        }

        this.addCSS(rule);
    }

    createSnow() {
        this.setHeightVariables();
        this.getSnowAttributes();
        this.generateSnowCSS(this.snowflakesCount);
        this.generateSnow(this.snowflakesCount);
    }
}