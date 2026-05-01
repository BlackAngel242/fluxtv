// ==UserScript==
// @name         YouTube Skip Ads
// @namespace    https://github.com/BlackAngel242/fluxtv
// @version      1.0.0
// @description  Auto-skip skippable ads and mute non-skippable ads on YouTube for Android TV
// @author       FluxTV
// @match        https://www.youtube.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SKIP_BTN_SELECTORS = [
        '.ytp-skip-ad-button',
        '.ytp-ad-skip-button',
        'button.ytp-ad-skip-button-modern',
        '[class*="skip-ad"]',
    ];

    function skipAd() {
        for (const sel of SKIP_BTN_SELECTORS) {
            const btn = document.querySelector(sel);
            if (btn) { btn.click(); return; }
        }
        // If non-skippable: fast-forward the video element to its end
        const video = document.querySelector('video');
        const adBadge = document.querySelector('.ytp-ad-simple-ad-badge, .ytp-ad-text');
        if (video && adBadge) {
            video.muted = true; // Mute while waiting
            if (video.duration && video.duration < 30) {
                video.currentTime = video.duration;
            }
        } else if (video) {
            video.muted = false; // Restore sound when no ad
        }
    }

    setInterval(skipAd, 800);
})();
