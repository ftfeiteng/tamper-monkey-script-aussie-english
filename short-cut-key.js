// ==UserScript==
// @name         Space to Click Play Button (AussieEnglish)
// @namespace    https://aussieenglish.com.au/
// @version      1.1
// @description  Press Space to click the Sonix play/pause button on AussieEnglish pages
// @match        https://aussieenglish.com.au/*
// @match        https://www.aussieenglish.com.au/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    document.addEventListener('keydown', function(e) {
        // Check if spacebar is pressed
        if (e.code === 'Space' && !e.repeat) {
            e.preventDefault(); // prevent page scroll
            const btn = document.querySelector('.sonix--player-button-playpause');
            if (btn) {
                btn.click();
            } else {
                console.log('Button not found');
            }
        }
    });
})();