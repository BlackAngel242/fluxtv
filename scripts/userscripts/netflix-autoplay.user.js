// ==UserScript==
// @name         Netflix AutoPlay & Skip
// @namespace    https://github.com/BlackAngel242/fluxtv
// @version      1.0.0
// @description  Auto-skip intros, recaps, and credits on Netflix for Android TV
// @author       FluxTV
// @match        https://www.netflix.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SELECTORS = {
        skipIntro:   '[data-uia="player-skip-intro"]',
        skipRecap:   '[data-uia="player-skip-recap"]',
        nextEpisode: '[data-uia="next-episode-seamless-button"]',
        skipCredits: '[data-uia="player-watch-credits"]',
    };

    function clickIfVisible(selector) {
        const el = document.querySelector(selector);
        if (el && el.offsetParent !== null) {
            el.click();
            return true;
        }
        return false;
    }

    function tick() {
        clickIfVisible(SELECTORS.skipIntro) ||
        clickIfVisible(SELECTORS.skipRecap) ||
        clickIfVisible(SELECTORS.nextEpisode) ||
        clickIfVisible(SELECTORS.skipCredits);
    }

    // Poll every 1.5 s — light on CPU, effective on slow TV hardware
    setInterval(tick, 1500);
})();
