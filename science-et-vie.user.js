// ==UserScript==
// @name         AI-Free Internet - Science & Vie
// @namespace    https://github.com/AI-Free-Internet
// @version      1.0.1
// @description  Blur selected elements on Science & Vie
// @match        *://www.science-et-vie.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    const BLUR_AMOUNT = '15px';

    // Éléments à flouter
    const BLOCKED_SELECTORS = [
        '.resume-article-header',
        '.resume-article > .ads.device-desktop',
        '.rw-partner-placeholder.vsly-player',
        '.bc1.edisound_widget-container',
        'a[href*="kiosquemag.com/bons-plans/sv-premium-test"]'
    ];

    function blurElement(element) {
        if (!(element instanceof HTMLElement)) return;
        if (element.dataset.aiFreeBlurred === 'true') return;

        element.style.setProperty(
            'filter',
            `blur(${BLUR_AMOUNT})`,
            'important'
        );

        element.style.setProperty(
            'transition',
            'filter 0.2s ease',
            'important'
        );

        element.dataset.aiFreeBlurred = 'true';
        element.title = 'AI-Free Internet - Cliquer pour révéler';

        element.addEventListener('click', event => {
            // Le premier clic révèle seulement (pas de navigation pour les liens)
            event.preventDefault();
            event.stopPropagation();
            element.style.setProperty('filter', 'none', 'important');
            element.title = 'AI-Free Internet - Élément révélé';
        }, { once: true, capture: true });
    }

    function scan(root = document) {
        BLOCKED_SELECTORS.forEach(selector => {
            if (root instanceof Element && root.matches(selector)) {
                blurElement(root);
            }

            root.querySelectorAll?.(selector).forEach(blurElement);
        });
    }

    scan();

    const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node instanceof Element) {
                    scan(node);
                }
            });
        });
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    console.log(
        `[AI-Free Internet] Science & Vie actif : ${BLOCKED_SELECTORS.length} sélecteurs.`
    );
})();
