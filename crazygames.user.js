// ==UserScript==
// @name         AI-Free Internet - CrazyGames
// @updateURL    https://raw.githubusercontent.com/SimeonLePro/AI-Free-Internet/refs/heads/filters/crazygames.user.js
// @downloadURL  https://raw.githubusercontent.com/SimeonLePro/AI-Free-Internet/refs/heads/filters/crazygames.user.js
// @version      2.0.0
// @description  Blur selected game images on CrazyGames
// @match        *://*.crazygames.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    // Game identifiers, independent of image format or resolution
    const BLOCKED_GAMES = [
        'bid-boss',
        'zero-gravity-battleground',
        'trump-tower-defense',
        'eldritch-mob',
        'london-padel-club',
        'escape-tsunami-for-brainrots-wfe',
        'lucky-brainrot-blocks-online-ehx',
        'gin-rummy-zal',
        'aod---art-of-defense',
        'rocket-fling',
        'designville-merge-design',
        'evil-tower-lli',
        'idle-zombie-wave',
        'london-black-cab-driver',
        'kart-racing-championship',
        'boxing-championship-3d',
        'london-air-ambulance',
        'obby-gym-simulator-escape',
        'lucky-block-rush-fight-brainrots',
        'baseball-for-brainrot',
        'all-out-nju',
        'forward-assault',
        'real-or-fake-pawn-shop',
        'football-manager-journey',
        'sports-car-championship',
        'steal-a-eggs',
        'hand-over-hand',
        'hazmob-fps-online-shooter',
        'stickman-chameleon',
        'treasure-hunter-mqc',
        'jump-guys',
        'appraiser',
        'reboot-shop',
        'build-a-plane-xea',
        'formula-racing-championship',
        'god-mode-city-destroyer',
        'overtake-challenge-3d',
        'mo-racing-championship',
        'stuck-in-time',
        'train-simulator-3d-rvh',
        'moto-racing-championship',
        'grand-vegas-police-simulator',
        'rob-a-garden',
        'iron-legion',
        'quizmasters',
        'gif-game',
        'potato-peeler-tycoon',
        'soccer-world-cup-2026',
        'scrub-shift',
        'london-street-football',
        'european-basketball-championship',
        'ultimate-plane-upgrade-ies',
        'escape-road-3',
        'rally-racer-dirt',
        'streamer-rise',
        'snowball-evolution',
        'city-chaos-sandbox',
        'card-heroes-hpq',
        'popcorn-palace-cinema-tycoon-dxm',
        'hiddenobject-investigative-reporter',
        'pet-lab-lsm',
        'bolt-bounty',
        'dude-vs-winter',
        'mechamagnet-io-jby',
        'orc-chase-whj',
        'dig-to-china-vny',
        'penalty-clash-mdg',
        'city-tycoon-2-0',
        'sunrise-hospital-tycoon',
        'fly-up',
        'obby-sneeze-escape-1',
        'galaxy-chaos-sandbox',
        'pocket-dino-world-clicker',
        'elf-factory-tycoon',
        'gownmaker',
        'obby-swim-for-egg-rdf',
        'evolution-simulator-jzs',
        'pop-the-bubble',
        'dino-frenzy',
        'dirty-planet-drv',
        'miami-rideout-edt',
        'blombo-io',
        'italian-brainrot-clicker-usp',
        'airline-pilot-simulator-3d',
        'european-futsal-championship',
        'road-to-glory-champions-league-aip',
        'driving-test-simulator-3d',
        'leaf-cleanup-simulator',
        'clean-the-moon-spd',
        'beach-soccer-championship',
        'lucky-block-dino-fight',
        'idle-bakery-cafe',
        'beach-party-life',
        'dig-for-the-lost-drive',
        'slime-mine-heist',
        'banana-banh-mi',
        'rig-of-the-dead',
        'march-io',
        'fossil-rush',
        'hearthfrost-rcn',
        'spider-brawler-city-fighter',
        'aerolinea-tycoon',
    ];

    const BLUR_AMOUNT = '15px';
    const ATTRIBUTE = 'data-ai-free-blurred';

    function shouldBlur(url) {
        if (!url) return false;

        return BLOCKED_GAMES.some(game =>
            url.toLowerCase().includes(game)
        );
    }

    function getImageUrls(img) {
        return [
            img.currentSrc,
            img.src,
            img.getAttribute('src'),
            img.getAttribute('data-src'),
            img.getAttribute('srcset')
        ].filter(Boolean);
    }

    function blurImage(img) {
        if (!(img instanceof HTMLImageElement)) return;
        if (img.hasAttribute(ATTRIBUTE)) return;

        const urls = getImageUrls(img);

        if (!urls.some(shouldBlur)) return;

        img.setAttribute(ATTRIBUTE, 'true');

        img.style.setProperty(
            'filter',
            `blur(${BLUR_AMOUNT})`,
            'important'
        );

        img.style.setProperty(
            'transition',
            'filter 0.2s ease',
            'important'
        );

        img.style.setProperty(
            'cursor',
            'pointer',
            'important'
        );

        img.title = 'AI-Free Internet - Click to reveal';

        img.addEventListener('click', () => {
            img.style.setProperty('filter', 'none', 'important');
            img.title = 'AI-Free Internet - Image revealed';
        }, { once: true });
    }

    function scan(root = document) {
        if (root instanceof HTMLImageElement) {
            blurImage(root);
        }

        root.querySelectorAll?.('img').forEach(blurImage);
    }

    // Initial scan
    scan();

    // Observe newly added images and changed image URLs
    const observer = new MutationObserver(mutations => {
        for (const mutation of mutations) {
            if (mutation.type === 'attributes') {
                const img = mutation.target;

                if (img instanceof HTMLImageElement) {
                    img.removeAttribute(ATTRIBUTE);
                    blurImage(img);
                }
            }

            mutation.addedNodes.forEach(node => {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    scan(node);
                }
            });
        }
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src', 'srcset', 'data-src']
    });

    console.log(
        `[AI-Free Internet] Active: ${BLOCKED_GAMES.length} game identifiers loaded.`
    );

})();
