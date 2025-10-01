// Demo Theme Options - Vanilla JS Implementation

// Vanilla JS Utilities (reusing from app.js)
const $ = {
    select: (selector) => document.querySelector(selector),
    selectAll: (selector) => document.querySelectorAll(selector),
    
    ready: (callback) => {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
        } else {
            callback();
        }
    },
    
    addClass: (element, className) => element.classList.add(className),
    removeClass: (element, className) => element.classList.remove(className),
    toggleClass: (element, className) => element.classList.toggle(className),
    hasClass: (element, className) => element.classList.contains(className),
    
    parent: (element) => element.parentElement,
    attr: (element, attribute, value) => {
        if (value !== undefined) {
            element.setAttribute(attribute, value);
        } else {
            return element.getAttribute(attribute);
        }
    }
};

$.ready(() => {

    // Theme options toggle
    const btnOpenOptions = $.select('.btn-open-options');
    if (btnOpenOptions) {
        btnOpenOptions.addEventListener('click', function () {
            const uiThemeSettings = $.select('.ui-theme-settings');
            if (uiThemeSettings) {
                $.toggleClass(uiThemeSettings, 'settings-open');
            }
        });
    }

    // Close sidebar button
    const closeSidebarBtn = $.select('.close-sidebar-btn');
    if (closeSidebarBtn) {
        closeSidebarBtn.addEventListener('click', function () {
            const classToSwitch = $.attr(this, 'data-class');
            const containerElement = $.select('.app-container');
            
            if (containerElement && classToSwitch) {
                $.toggleClass(containerElement, classToSwitch);
            }

            if ($.hasClass(this, 'is-active')) {
                $.removeClass(this, 'is-active');
            } else {
                $.addClass(this, 'is-active');
            }
        });
    }

    // Switch container class
    const switchContainerClassElements = $.selectAll('.switch-container-class');
    switchContainerClassElements.forEach(element => {
        element.addEventListener('click', function () {
            const classToSwitch = $.attr(this, 'data-class');
            const containerElement = $.select('.app-container');
            
            if (containerElement && classToSwitch) {
                $.toggleClass(containerElement, classToSwitch);
            }

            // Remove active class from siblings and add to current
            const parent = $.parent(this);
            if (parent) {
                const siblings = parent.querySelectorAll('.switch-container-class');
                siblings.forEach(sibling => $.removeClass(sibling, 'active'));
                $.addClass(this, 'active');
            }
        });
    });

    // Switch theme class
    const switchThemeClassElements = $.selectAll('.switch-theme-class');
    switchThemeClassElements.forEach(element => {
        element.addEventListener('click', function () {
            const classToSwitch = $.attr(this, 'data-class');
            const containerElement = $.select('.app-container');
            
            if (containerElement && classToSwitch) {
                if (classToSwitch === 'body-tabs-line') {
                    $.removeClass(containerElement, 'body-tabs-shadow');
                    $.addClass(containerElement, classToSwitch);
                }

                if (classToSwitch === 'body-tabs-shadow') {
                    $.removeClass(containerElement, 'body-tabs-line');
                    $.addClass(containerElement, classToSwitch);
                }
            }

            // Remove active class from siblings and add to current
            const parent = $.parent(this);
            if (parent) {
                const siblings = parent.querySelectorAll('.switch-theme-class');
                siblings.forEach(sibling => $.removeClass(sibling, 'active'));
                $.addClass(this, 'active');
            }
        });
    });

    // Switch header class
    const switchHeaderCsClassElements = $.selectAll('.switch-header-cs-class');
    switchHeaderCsClassElements.forEach(element => {
        element.addEventListener('click', function () {
            const classToSwitch = $.attr(this, 'data-class');
            const containerElement = $.select('.app-header');
            
            if (containerElement && classToSwitch) {
                // Remove active class from all siblings
                switchHeaderCsClassElements.forEach(sibling => $.removeClass(sibling, 'active'));
                $.addClass(this, 'active');

                // Reset header classes and apply new ones
                containerElement.className = 'app-header';
                $.addClass(containerElement, 'header-shadow');
                $.addClass(containerElement, classToSwitch);
            }
        });
    });

    // Switch sidebar class
    const switchSidebarCsClassElements = $.selectAll('.switch-sidebar-cs-class');
    switchSidebarCsClassElements.forEach(element => {
        element.addEventListener('click', function () {
            const classToSwitch = $.attr(this, 'data-class');
            const containerElement = $.select('.app-sidebar');
            
            if (containerElement && classToSwitch) {
                // Remove active class from all siblings
                switchSidebarCsClassElements.forEach(sibling => $.removeClass(sibling, 'active'));
                $.addClass(this, 'active');

                // Reset sidebar classes and apply new ones
                containerElement.className = 'app-sidebar';
                $.addClass(containerElement, 'sidebar-shadow');
                $.addClass(containerElement, classToSwitch);
            }
        });
    });

});