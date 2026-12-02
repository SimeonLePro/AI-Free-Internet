
// ==UserScript==
// @name         AI-Free Internet - Y8
// @namespace    https://github.com/AI-Free-Internet
// @version      1.0.0
// @description  Floute les éléments sélectionnés sur Y8
// @match        *://*.y8.com/*
// @match        *://y8.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    const BLUR_AMOUNT = '15px';

    const BLOCKED_IMAGES = [
        'multiplayer-box-bg-2-1ea1c5b191ac505e53e152583df18c85b4a7c53595b1c7c0aba6c75203253b08'
    ];

    const processed = new WeakSet();

    function blurElement(element) {
        if (!(element instanceof HTMLElement)) return;
        if (processed.has(element)) return;

        processed.add(element);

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

        element.title = 'AI-Free Internet - Cliquer pour révéler';

        element.addEventListener('click', (event) => {
            event.stopPropagation();
            element.style.setProperty('filter', 'none', 'important');
            element.title = 'AI-Free Internet - Élément révélé';
        }, { once: true });
    }

    function containsBlockedImage(value) {
        if (!value) return false;
        return BLOCKED_IMAGES.some(identifier =>
            value.includes(identifier)
        );
    }

    function checkImage(element) {
        if (!(element instanceof HTMLImageElement)) return;

        const sources = [
            element.src,
            element.currentSrc,
            element.getAttribute('src'),
            element.getAttribute('srcset'),
            element.getAttribute('data-src')
        ];

        if (sources.some(containsBlockedImage)) {
            blurElement(element);
        }
    }

    function checkBackground(element) {
        if (!(element instanceof HTMLElement)) return;

        const inlineBackground = element.style.backgroundImage;

        if (containsBlockedImage(inlineBackground)) {
            blurElement(element);
            return;
        }

        const background = getComputedStyle(element).backgroundImage;

        if (containsBlockedImage(background)) {
            blurElement(element);
        }
    }

    function scan(root = document) {
        if (root instanceof HTMLImageElement) {
            checkImage(root);
        }

        if (root instanceof HTMLElement) {
            checkBackground(root);
        }

        root.querySelectorAll?.('img').forEach(checkImage);

        root.querySelectorAll?.('*').forEach(element => {
            if (element instanceof HTMLElement) {
                checkBackground(element);
            }
        });
    }

    scan();

    const observer = new MutationObserver(mutations => {
        for (const mutation of mutations) {
            if (mutation.type === 'attributes') {
                scan(mutation.target);
            }

            mutation.addedNodes.forEach(node => {
                if (node instanceof Element) {
                    scan(node);
                }
            });
        }
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src', 'srcset', 'data-src', 'style']
    });

    console.log(
        `[AI-Free Internet] Y8 actif : ${BLOCKED_IMAGES.length} image(s) surveillée(s).`
    );
})();
