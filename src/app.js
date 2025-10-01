// Imports

// Stylesheets

import './assets/base.scss';

// Vanilla JS Utilities
const $ = {
    // Element selection utilities
    select: (selector) => document.querySelector(selector),
    selectAll: (selector) => document.querySelectorAll(selector),
    
    // Event utilities
    ready: (callback) => {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
        } else {
            callback();
        }
    },
    
    // Class manipulation utilities
    addClass: (element, className) => element.classList.add(className),
    removeClass: (element, className) => element.classList.remove(className),
    toggleClass: (element, className) => element.classList.toggle(className),
    hasClass: (element, className) => element.classList.contains(className),
    
    // Element traversal utilities
    parent: (element) => element.parentElement,
    parents: (element, selector) => {
        const parents = [];
        let current = element.parentElement;
        while (current) {
            if (current.matches(selector)) {
                parents.push(current);
            }
            current = current.parentElement;
        }
        return parents;
    }
};

// Custom MetisMenu implementation for vanilla JS
class MetisMenu {
    constructor(element, options = {}) {
        this.element = element;
        this.options = Object.assign({
            toggle: true,
            doubleTapToGo: false,
            preventDefault: true,
            activeClass: 'mm-active',
            collapseClass: 'mm-collapse',
            collapsingClass: 'mm-collapsing',
            onTransitionStart: false,
            onTransitionEnd: false
        }, options);
        
        this.init();
    }
    
    init() {
        this.element.classList.add('metismenu');
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        const links = this.element.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', (e) => this.handleClick(e));
        });
    }
    
    handleClick(e) {
        const link = e.currentTarget;
        const listItem = link.parentElement;
        const submenu = listItem.querySelector('ul');
        
        if (submenu) {
            e.preventDefault();
            
            if (this.options.doubleTapToGo) {
                if (listItem.classList.contains(this.options.activeClass)) {
                    this.closeSubmenu(listItem);
                } else {
                    this.openSubmenu(listItem);
                }
            } else {
                this.toggleSubmenu(listItem);
            }
        }
    }
    
    toggleSubmenu(listItem) {
        if (listItem.classList.contains(this.options.activeClass)) {
            this.closeSubmenu(listItem);
        } else {
            this.openSubmenu(listItem);
        }
    }
    
    openSubmenu(listItem) {
        listItem.classList.add(this.options.activeClass);
        const submenu = listItem.querySelector('ul');
        if (submenu) {
            submenu.style.height = '0px';
            submenu.classList.add(this.options.collapseClass);
            
            setTimeout(() => {
                submenu.style.height = submenu.scrollHeight + 'px';
                submenu.classList.add(this.options.collapsingClass);
            }, 10);
            
            setTimeout(() => {
                submenu.style.height = '';
                submenu.classList.remove(this.options.collapseClass, this.options.collapsingClass);
            }, 350);
        }
    }
    
    closeSubmenu(listItem) {
        listItem.classList.remove(this.options.activeClass);
        const submenu = listItem.querySelector('ul');
        if (submenu) {
            submenu.style.height = submenu.scrollHeight + 'px';
            submenu.classList.add(this.options.collapseClass, this.options.collapsingClass);
            
            setTimeout(() => {
                submenu.style.height = '0px';
            }, 10);
            
            setTimeout(() => {
                submenu.style.height = '';
                submenu.classList.remove(this.options.collapseClass, this.options.collapsingClass);
            }, 350);
        }
    }
}

// Custom Tooltip implementation (vanilla JS)
function initializeTooltip(element) {
    let tooltip = null;
    let timeout = null;

    function createTooltip() {
        if (tooltip) return;

        const title = element.getAttribute('data-bs-original-title') || element.getAttribute('title');
        if (!title) return;

        tooltip = document.createElement('div');
        tooltip.className = 'tooltip fade show';
        tooltip.style.cssText = `
            position: absolute;
            z-index: 1070;
            display: block;
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            font-style: normal;
            font-weight: 400;
            line-height: 1.5;
            text-align: left;
            text-decoration: none;
            text-shadow: none;
            text-transform: none;
            letter-spacing: normal;
            word-break: normal;
            word-spacing: normal;
            white-space: normal;
            line-break: auto;
            font-size: 0.875rem;
            word-wrap: break-word;
            opacity: 0;
            transition: opacity 0.15s linear;
        `;

        const tooltipInner = document.createElement('div');
        tooltipInner.className = 'tooltip-inner';
        tooltipInner.style.cssText = `
            max-width: 200px;
            padding: 0.25rem 0.5rem;
            color: #fff;
            text-align: center;
            background-color: #000;
            border-radius: 0.25rem;
        `;
        tooltipInner.textContent = title;

        tooltip.appendChild(tooltipInner);
        document.body.appendChild(tooltip);

        // Position tooltip
        positionTooltip(element, tooltip);

        // Fade in
        setTimeout(() => {
            tooltip.style.opacity = '1';
        }, 10);
    }

    function positionTooltip(trigger, tooltip) {
        const rect = trigger.getBoundingClientRect();
        const tooltipRect = tooltip.getBoundingClientRect();
        
        let top = rect.top - tooltipRect.height - 8;
        let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);

        // Adjust if tooltip goes off screen
        if (left < 8) left = 8;
        if (left + tooltipRect.width > window.innerWidth - 8) {
            left = window.innerWidth - tooltipRect.width - 8;
        }
        if (top < 8) {
            top = rect.bottom + 8;
        }

        tooltip.style.top = top + window.scrollY + 'px';
        tooltip.style.left = left + window.scrollX + 'px';
    }

    function hideTooltip() {
        if (!tooltip) return;
        
        tooltip.style.opacity = '0';
        setTimeout(() => {
            if (tooltip && tooltip.parentNode) {
                tooltip.parentNode.removeChild(tooltip);
            }
            tooltip = null;
        }, 150);
    }

    // Event listeners
    element.addEventListener('mouseenter', function() {
        timeout = setTimeout(createTooltip, 500);
    });

    element.addEventListener('mouseleave', function() {
        if (timeout) {
            clearTimeout(timeout);
            timeout = null;
        }
        hideTooltip();
    });

    element.addEventListener('focus', createTooltip);
    element.addEventListener('blur', hideTooltip);
}

// Custom Popover implementation (vanilla JS)
function initializePopover(element) {
    let popover = null;
    let timeout = null;

    function createPopover() {
        if (popover) return;

        const title = element.getAttribute('data-bs-original-title') || element.getAttribute('data-bs-title');
        const content = element.getAttribute('data-bs-content');
        
        if (!content) return;

        popover = document.createElement('div');
        popover.className = 'popover fade show';
        popover.style.cssText = `
            position: absolute;
            z-index: 1070;
            display: block;
            max-width: 276px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            font-style: normal;
            font-weight: 400;
            line-height: 1.5;
            text-align: left;
            text-decoration: none;
            text-shadow: none;
            text-transform: none;
            letter-spacing: normal;
            word-break: normal;
            word-spacing: normal;
            white-space: normal;
            line-break: auto;
            font-size: 0.875rem;
            word-wrap: break-word;
            background-color: #fff;
            background-clip: padding-box;
            border: 1px solid rgba(0,0,0,.2);
            border-radius: 0.3rem;
            opacity: 0;
            transition: opacity 0.15s linear;
        `;

        const popoverArrow = document.createElement('div');
        popoverArrow.className = 'popover-arrow';
        popoverArrow.style.cssText = `
            position: absolute;
            display: block;
            width: 1rem;
            height: 0.5rem;
            margin: 0 0.3rem;
        `;

        const popoverArrowInner = document.createElement('div');
        popoverArrowInner.style.cssText = `
            position: absolute;
            display: block;
            width: 1rem;
            height: 0.5rem;
            margin: 0 0.3rem;
            content: "";
            border-color: transparent;
            border-style: solid;
            border-width: 0 0.5rem 0.5rem 0.5rem;
            border-bottom-color: rgba(0,0,0,.25);
        `;

        popoverArrow.appendChild(popoverArrowInner);
        popover.appendChild(popoverArrow);

        if (title) {
            const popoverHeader = document.createElement('div');
            popoverHeader.className = 'popover-header';
            popoverHeader.style.cssText = `
                padding: 0.5rem 0.75rem;
                margin-bottom: 0;
                font-size: 0.875rem;
                color: #6c757d;
                background-color: #f8f9fa;
                border-bottom: 1px solid #ebebeb;
                border-top-left-radius: calc(0.3rem - 1px);
                border-top-right-radius: calc(0.3rem - 1px);
            `;
            popoverHeader.textContent = title;
            popover.appendChild(popoverHeader);
        }

        const popoverBody = document.createElement('div');
        popoverBody.className = 'popover-body';
        popoverBody.style.cssText = `
            padding: 0.5rem 0.75rem;
            color: #212529;
        `;
        popoverBody.textContent = content;
        popover.appendChild(popoverBody);

        document.body.appendChild(popover);

        // Position popover
        positionPopover(element, popover);

        // Fade in
        setTimeout(() => {
            popover.style.opacity = '1';
        }, 10);
    }

    function positionPopover(trigger, popover) {
        const rect = trigger.getBoundingClientRect();
        const popoverRect = popover.getBoundingClientRect();
        
        let top = rect.top - popoverRect.height - 8;
        let left = rect.left + (rect.width / 2) - (popoverRect.width / 2);

        // Adjust if popover goes off screen
        if (left < 8) left = 8;
        if (left + popoverRect.width > window.innerWidth - 8) {
            left = window.innerWidth - popoverRect.width - 8;
        }
        if (top < 8) {
            top = rect.bottom + 8;
        }

        popover.style.top = top + window.scrollY + 'px';
        popover.style.left = left + window.scrollX + 'px';
    }

    function hidePopover() {
        if (!popover) return;
        
        popover.style.opacity = '0';
        setTimeout(() => {
            if (popover && popover.parentNode) {
                popover.parentNode.removeChild(popover);
            }
            popover = null;
        }, 150);
    }

    // Event listeners
    element.addEventListener('click', function(e) {
        e.preventDefault();
        if (popover) {
            hidePopover();
        } else {
            createPopover();
        }
    });

    // Hide popover when clicking outside
    document.addEventListener('click', function(e) {
        if (popover && !element.contains(e.target) && !popover.contains(e.target)) {
            hidePopover();
        }
    });
}

// Initialize when DOM is ready
$.ready(() => {

    // Sidebar Menu - Custom MetisMenu implementation
    setTimeout(function () {
        const verticalNavMenu = $.select(".vertical-nav-menu");
        if (verticalNavMenu) {
            new MetisMenu(verticalNavMenu);
        }
    }, 100);

    // Search wrapper trigger
    const searchIcon = $.select('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', function () {
            const searchWrapper = this.parentElement.parentElement;
            $.addClass(searchWrapper, 'active');
        });
    }

    const searchCloseBtn = $.select('.search-wrapper .btn-close');
    if (searchCloseBtn) {
        searchCloseBtn.addEventListener('click', function () {
            const searchWrapper = this.parentElement;
            $.removeClass(searchWrapper, 'active');
        });
    }

    // Stop Bootstrap 5 Dropdown for closing on click inside
    const dropdownMenus = $.selectAll('.dropdown-menu');
    dropdownMenus.forEach(dropdownMenu => {
        dropdownMenu.addEventListener('click', function (event) {
            // Prevent dropdown from closing when clicking inside
            event.stopPropagation();
        });
    });

    // Initialize Custom Popovers (vanilla JS)
    const popoverTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.forEach(function (popoverTriggerEl) {
        initializePopover(popoverTriggerEl);
    });

    // Initialize Custom Tooltips (vanilla JS)
    const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.forEach(function (tooltipTriggerEl) {
        initializeTooltip(tooltipTriggerEl);
    });

    // Mobile navigation toggle
    const mobileToggleNav = $.select('.mobile-toggle-nav');
    if (mobileToggleNav) {
        mobileToggleNav.addEventListener('click', function () {
            $.toggleClass(this, 'is-active');
            const appContainer = $.select('.app-container');
            if (appContainer) {
                $.toggleClass(appContainer, 'sidebar-mobile-open');
            }
        });
    }

    // Mobile header navigation toggle
    const mobileToggleHeaderNav = $.select('.mobile-toggle-header-nav');
    if (mobileToggleHeaderNav) {
        mobileToggleHeaderNav.addEventListener('click', function () {
            $.toggleClass(this, 'active');
            const headerContent = $.select('.app-header__content');
            if (headerContent) {
                $.toggleClass(headerContent, 'header-mobile-open');
            }
        });
    }

    // Responsive handling
    const resizeClass = function () {
        const win = document.body.clientWidth;
        const appContainer = $.select('.app-container');
        
        if (appContainer) {
        if (win < 1250) {
                $.addClass(appContainer, 'closed-sidebar-mobile');
                $.addClass(appContainer, 'closed-sidebar');
        } else {
                $.removeClass(appContainer, 'closed-sidebar-mobile');
                $.removeClass(appContainer, 'closed-sidebar');
            }
        }
    };

    // Window resize event listener
    window.addEventListener('resize', function () {
        resizeClass();
    });

    // Initial call
    resizeClass();

});

