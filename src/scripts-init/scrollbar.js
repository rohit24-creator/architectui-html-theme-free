// Perfect Scrollbar - Vanilla JS Implementation

import PerfectScrollbar from 'perfect-scrollbar';

// Vanilla JS Utilities
const $ = {
    select: (selector) => document.querySelector(selector),
    selectAll: (selector) => document.querySelectorAll(selector),
    
    ready: (callback) => {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
        } else {
            callback();
        }
    }
};

$.ready(() => {

    setTimeout(function () {
        // Check if scrollbar containers exist
        const scrollbarContainers = $.selectAll('.scrollbar-container');
        
        if (scrollbarContainers.length > 0) {
            // Initialize PerfectScrollbar on each container
            scrollbarContainers.forEach(container => {
                const ps = new PerfectScrollbar(container, {
                    wheelSpeed: 2,
                    wheelPropagation: false,
                    minScrollbarLength: 20
                });
            });

            // Initialize sidebar scrollbar
            const sidebarScrollbar = $.select('.scrollbar-sidebar');
            if (sidebarScrollbar) {
                const ps = new PerfectScrollbar(sidebarScrollbar, {
                    wheelSpeed: 2,
                    wheelPropagation: false,
                    minScrollbarLength: 20
                });
            }
        }

    }, 1000);
});