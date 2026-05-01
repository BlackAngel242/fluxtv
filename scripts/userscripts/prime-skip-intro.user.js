// ==UserScript==
// @name         Prime Video Skip Intro & Recap
// @namespace    https://github.com/BlackAngel242/fluxtv
// @version      1.0.0
// @description  Auto-skip intros, recaps, and credits on Amazon Prime Video for Android TV
// @author       FluxTV
// @match        https://www.primevideo.com/*
// @match        https://www.amazon.com/gp/video/*
// @match        https://www.amazon.fr/gp/video/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SELECTORS = [
        '[id*="skip"]',
        '[class*="skip"]',
        '[data-automation-id*="skip"]',
        'button[class*="SkipButton"]',
        'button[class*="skipButton"]',
    ];

    function clickSkip() {
        for (const sel of SELECTORS) {
            const buttons = document.querySelectorAll(sel);
            for (const btn of buttons) {
                const text = btn.textContent.toLowerCase();
                if (
                    btn.offsetParent !== null &&
                    (text.includes('skip') || text.includes('next') || text.includes('passer'))
                ) {
                    btn.click();
                    return;
                }
            }
        }
    }

    setInterval(clickSkip, 1500);
})();
