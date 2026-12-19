(function () {
    'use strict';

    var COOKIE_NAME = 'theme';
    var SETTINGS = ['system', 'light', 'dark'];
    var LABELS = { system: 'System', light: 'Light', dark: 'Dark' };
    var ICONS = {
        system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
        light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
        dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
    };

    function getCookie(name) {
        try {
            var match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
            return match ? decodeURIComponent(match[1]) : null;
        } catch (e) {
            return null;
        }
    }

    function setCookie(name, value) {
        try {
            document.cookie = name + '=' + encodeURIComponent(value) + ';path=/;max-age=31536000;SameSite=Lax';
        } catch (e) {
            // Cookies unavailable (e.g. file://) — theme still applies for this session.
        }
    }

    function systemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }

    function getSetting() {
        var value = getCookie(COOKIE_NAME);
        return SETTINGS.indexOf(value) !== -1 ? value : 'system';
    }

    var button = null;

    function renderButton() {
        if (!button) {
            return;
        }
        var setting = getSetting();
        button.innerHTML = ICONS[setting];
        button.title = 'Theme: ' + LABELS[setting] + ' (click to change)';
        button.setAttribute('aria-label', button.title);
    }

    function apply() {
        var setting = getSetting();
        var resolved = setting === 'system' ? systemTheme() : setting;
        document.documentElement.setAttribute('data-theme', resolved);
        renderButton();
    }

    function cycle() {
        var setting = getSetting();
        var next = SETTINGS[(SETTINGS.indexOf(setting) + 1) % SETTINGS.length];
        setCookie(COOKIE_NAME, next);
        apply();
    }

    function initButton() {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'themeToggle';
        button.addEventListener('click', cycle);
        var host = document.getElementById('themeToggleSlot')
            || document.querySelector('.searchArea')
            || document.querySelector('.header');
        if (host) {
            host.appendChild(button);
        }
        renderButton();
    }

    apply();

    if (window.matchMedia) {
        var mql = window.matchMedia('(prefers-color-scheme: dark)');
        var onSystemChange = function () {
            if (getSetting() === 'system') {
                apply();
            }
        };
        if (mql.addEventListener) {
            mql.addEventListener('change', onSystemChange);
        } else if (mql.addListener) {
            mql.addListener(onSystemChange);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initButton);
    } else {
        initButton();
    }
})();
