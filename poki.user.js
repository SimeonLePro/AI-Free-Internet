
// ==UserScript==
// @name         AI-Free Internet - Poki
// @namespace    https://github.com/AI-Free-Internet
// @version      1.0.0
// @description  Floute les miniatures Poki sélectionnées avec clic pour révéler
// @match        *://poki.com/*
// @match        *://*.poki.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    const BLUR_AMOUNT = '15px';

    // Images Poki à flouter
    const BLOCKED_IMAGES = [
        'f3a08cd5c134e61162e33ca61d17bd09',
        'b9471cc178d916958fdcc307e9204907',
        '4965196949ff0ec2223dc5efd0097315',
        '7b357961ad57859698abc8968f521d8f',
        '6b27f703d619014b37c7895f50f963d9',
        '7505e8a27049a5293a2e229fdebe1dff',
        'c0b7a067882b249e1ff1453b99270892',
        'a1e156d0497e3cba7c489b893f2aea62',
        '7a5d4e3fdb90afe6b7be3b84541df351',
        '41df644d532ab17ef6e8c4a87cd82ef4',
        '79438d77d23b12fbc3731f1baddb598b'
    ];

    const IMAGE_SELECTOR = 'img, [style*="url("]';

    function getImageUrls(element) {
        const urls = [];

        if (element instanceof HTMLImageElement) {
            urls.push(
                element.src,
                element.currentSrc,
                element.srcset,
                element.getAttribute('data-src'),
                element.getAttribute('data-srcset')
            );
        }

        urls.push(
            element.getAttribute('style'),
            element.style.backgroundImage
        );

        return urls.filter(Boolean).join(' ');
    }

    function containsBlockedImage(element) {
        const urls = getImageUrls(element);
        return BLOCKED_IMAGES.some(hash => urls.includes(hash));
    }

    function blurElement(element) {
        if (!(element instanceof HTMLElement)) return;
        if (element.dataset.aiFreeBlurred === 'true') return;
        if (element.dataset.aiFreeRevealed === 'true') return;

        if (!containsBlockedImage(element)) return;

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
            event.preventDefault();
            event.stopPropagation();

            element.style.setProperty('filter', 'none', 'important');
            element.dataset.aiFreeRevealed = 'true';
            element.title = 'AI-Free Internet - Image révélée';
        }, { once: true });
    }

    function scan(root = document) {
        if (root instanceof Element && root.matches(IMAGE_SELECTOR)) {
            blurElement(root);
        }

        root.querySelectorAll?.(IMAGE_SELECTOR).forEach(blurElement);
    }

    // Premier scan
    scan();

    // Détecte les nouvelles images et les changements de chargement
    const observer = new MutationObserver(mutations => {
        for (const mutation of mutations) {
            if (mutation.type === 'attributes') {
                if (mutation.target instanceof Element) {
                    blurElement(mutation.target);
                }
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
        attributeFilter: ['src', 'srcset', 'data-src', 'data-srcset', 'style']
    });

    console.log(
        `[AI-Free Internet] Poki actif : ${BLOCKED_IMAGES.length} images filtrées.`
    );
})();
