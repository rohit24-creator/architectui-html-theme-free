// Toastr - Vanilla JS Implementation

// Custom Toastr implementation (replacing jQuery toastr)
class Toastr {
    constructor() {
        this.container = null;
        this.toasts = [];
        this.init();
    }
    
    init() {
        this.createContainer();
    }
    
    createContainer() {
        this.container = document.createElement('div');
        this.container.className = 'toastr-container';
        this.container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(this.container);
    }
    
    show(message, title = '', type = 'info', options = {}) {
        const toast = this.createToast(message, title, type, options);
        this.container.appendChild(toast);
        this.toasts.push(toast);
        
        // Animate in
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        // Auto remove
        if (options.timeOut !== 0) {
            setTimeout(() => {
                this.remove(toast);
            }, options.timeOut || 5000);
        }
        
        return toast;
    }
    
    createToast(message, title, type, options) {
        const toast = document.createElement('div');
        toast.className = `toastr toastr-${type}`;
        toast.style.cssText = `
            background: white;
            border-left: 4px solid ${this.getTypeColor(type)};
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            margin-bottom: 10px;
            padding: 15px;
            min-width: 300px;
            max-width: 400px;
            border-radius: 4px;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
            pointer-events: auto;
            position: relative;
        `;
        
        toast.innerHTML = `
            ${title ? `<div style="font-weight: bold; margin-bottom: 5px;">${title}</div>` : ''}
            <div>${message}</div>
            ${options.closeButton ? '<button class="toastr-close" style="position: absolute; top: 5px; right: 10px; background: none; border: none; font-size: 18px; cursor: pointer;">&times;</button>' : ''}
        `;
        
        // Close button handler
        const closeBtn = toast.querySelector('.toastr-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.remove(toast));
        }
        
        // Click handler
        if (options.onclick) {
            toast.addEventListener('click', options.onclick);
        }
        
        return toast;
    }
    
    getTypeColor(type) {
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        };
        return colors[type] || colors.info;
    }
    
    remove(toast) {
        toast.classList.add('hide');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
            const index = this.toasts.indexOf(toast);
            if (index > -1) {
                this.toasts.splice(index, 1);
            }
        }, 300);
    }
    
    clear() {
        this.toasts.forEach(toast => this.remove(toast));
    }
    
    // Static methods for easy access
    static success(message, title, options) {
        return window.toastrInstance.show(message, title, 'success', options);
    }
    
    static error(message, title, options) {
        return window.toastrInstance.show(message, title, 'error', options);
    }
    
    static warning(message, title, options) {
        return window.toastrInstance.show(message, title, 'warning', options);
    }
    
    static info(message, title, options) {
        return window.toastrInstance.show(message, title, 'info', options);
    }
}

// Initialize global toastr instance
window.toastrInstance = new Toastr();
const toastr = {
    success: Toastr.success,
    error: Toastr.error,
    warning: Toastr.warning,
    info: Toastr.info,
    clear: () => window.toastrInstance.clear(),
    options: {
        closeButton: true,
        debug: false,
        newestOnTop: true,
        progressBar: false,
        positionClass: 'toast-top-right',
        preventDuplicates: false,
        onclick: null,
        showDuration: 300,
        hideDuration: 1000,
        timeOut: 5000,
        extendedTimeOut: 1000,
        showEasing: 'swing',
        hideEasing: 'linear',
        showMethod: 'fadeIn',
        hideMethod: 'fadeOut'
    }
};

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
    },
    
    // Form utilities
    val: (element) => element.value,
    prop: (element, property, value) => {
        if (value !== undefined) {
            element[property] = value;
        } else {
            return element[property];
        }
    },
    
    // Text utilities
    text: (element, text) => {
        if (text !== undefined) {
            element.textContent = text;
        } else {
            return element.textContent;
        }
    },
    
    // Event delegation utilities
    delegate: (parent, selector, event, handler) => {
        parent.addEventListener(event, function(e) {
            if (e.target.matches(selector)) {
                handler.call(e.target, e);
            }
        });
    },
    
    // Element utilities
    find: (element, selector) => element.querySelector(selector),
    length: (elements) => elements.length,
    is: (element, selector) => element.matches(selector)
};

$.ready(() => {

    // Toastr initialization and demo
    (function () {
        var i = -1;
        var toastCount = 0;
        var $toastlast;
        
        var getMessage = function () {
            var msgs = ['My name is Inigo Montoya. You killed my father. Prepare to die!',
                '<div><input class="input-small" value="textbox"/>&nbsp;<a href="http://johnpapa.net" target="_blank">This is a hyperlink</a></div><div><button type="button" id="okBtn" class="btn btn-primary">Close me</button><button type="button" id="surpriseBtn" class="btn" style="margin: 0 8px 0 8px">Surprise me</button></div>',
                'Are you the six fingered man?',
                'Inconceivable!',
                'I do not think that means what you think it means.',
                'Have fun storming the castle!'
            ];
            i++;
            if (i === msgs.length) {
                i = 0;
            }
            return msgs[i];
        };
        
        var getMessageWithClearButton = function (msg) {
            msg = msg ? msg : 'Clear itself?';
            msg += '<br /><br /><button type="button" class="btn clear">Yes</button>';
            return msg;
        };
        
        // Close button functionality
        const closeButton = $.select('#closeButton');
        if (closeButton) {
            closeButton.addEventListener('change', function() {
                const addBehaviorElement = $.select('#addBehaviorOnToastCloseClick');
                if (addBehaviorElement) {
                    if ($.prop(this, 'checked')) {
                        $.prop(addBehaviorElement, 'disabled', false);
                    } else {
                        $.prop(addBehaviorElement, 'disabled', true);
                        $.prop(addBehaviorElement, 'checked', false);
                    }
                }
            });
        }
        
        // Show toast button
        const showToastBtn = $.select('#showtoast');
        if (showToastBtn) {
            showToastBtn.addEventListener('click', function () {
                const toastTypeGroup = $.select('#toastTypeGroup');
                const checkedRadio = toastTypeGroup ? toastTypeGroup.querySelector('input:checked') : null;
                const shortCutFunction = checkedRadio ? checkedRadio.value : 'success';
                
                const messageInput = $.select('#message');
                const titleInput = $.select('#title');
                const msg = messageInput ? $.val(messageInput) : '';
                const title = titleInput ? $.val(titleInput) : '';
                
                const $showDuration = $.select('#showDuration');
                const $hideDuration = $.select('#hideDuration');
                const $timeOut = $.select('#timeOut');
                const $extendedTimeOut = $.select('#extendedTimeOut');
                const $showEasing = $.select('#showEasing');
                const $hideEasing = $.select('#hideEasing');
                const $showMethod = $.select('#showMethod');
                const $hideMethod = $.select('#hideMethod');
                
                const toastIndex = toastCount++;
                const addClearCheckbox = $.select('#addClear');
                const addClear = addClearCheckbox ? $.prop(addClearCheckbox, 'checked') : false;
                
                // Configure toastr options
                toastr.options = {
                    closeButton: closeButton ? $.prop(closeButton, 'checked') : false,
                    debug: $.select('#debugInfo') ? $.prop($.select('#debugInfo'), 'checked') : false,
                    newestOnTop: $.select('#newestOnTop') ? $.prop($.select('#newestOnTop'), 'checked') : true,
                    progressBar: $.select('#progressBar') ? $.prop($.select('#progressBar'), 'checked') : true,
                    rtl: $.select('#rtl') ? $.prop($.select('#rtl'), 'checked') : false,
                    positionClass: $.select('#positionGroup input:checked') ? $.select('#positionGroup input:checked').value : 'toast-top-right',
                    preventDuplicates: $.select('#preventDuplicates') ? $.prop($.select('#preventDuplicates'), 'checked') : false,
                    onclick: null
                };
                
                // Add click behavior
                const addBehaviorOnToastClick = $.select('#addBehaviorOnToastClick');
                if (addBehaviorOnToastClick && $.prop(addBehaviorOnToastClick, 'checked')) {
                    toastr.options.onclick = function () {
                        alert('You can perform some custom action after a toast goes away');
                    };
                }
                
                // Add close click behavior
                const addBehaviorOnToastCloseClick = $.select('#addBehaviorOnToastCloseClick');
                if (addBehaviorOnToastCloseClick && $.prop(addBehaviorOnToastCloseClick, 'checked')) {
                    toastr.options.onCloseClick = function () {
                        alert('You can perform some custom action when the close button is clicked');
                    };
                }
                
                // Set durations
                if ($showDuration && $.val($showDuration).length) {
                    toastr.options.showDuration = parseInt($.val($showDuration));
                }
                if ($hideDuration && $.val($hideDuration).length) {
                    toastr.options.hideDuration = parseInt($.val($hideDuration));
                }
                if ($timeOut && $.val($timeOut).length) {
                    toastr.options.timeOut = addClear ? 0 : parseInt($.val($timeOut));
                }
                if ($extendedTimeOut && $.val($extendedTimeOut).length) {
                    toastr.options.extendedTimeOut = addClear ? 0 : parseInt($.val($extendedTimeOut));
                }
                if ($showEasing && $.val($showEasing).length) {
                    toastr.options.showEasing = $.val($showEasing);
                }
                if ($hideEasing && $.val($hideEasing).length) {
                    toastr.options.hideEasing = $.val($hideEasing);
                }
                if ($showMethod && $.val($showMethod).length) {
                    toastr.options.showMethod = $.val($showMethod);
                }
                if ($hideMethod && $.val($hideMethod).length) {
                    toastr.options.hideMethod = $.val($hideMethod);
                }
                
                if (addClear) {
                    msg = getMessageWithClearButton(msg);
                    toastr.options.tapToDismiss = false;
                }
                
                const finalMsg = msg || getMessage();
                
                // Update options display
                const toastrOptionsElement = $.select('#toastrOptions');
                if (toastrOptionsElement) {
                    $.text(toastrOptionsElement, 'Command: toastr["'
                        + shortCutFunction
                        + '"]("'
                        + finalMsg
                        + (title ? '", "' + title : '')
                        + '")\n\ntoastr.options = '
                        + JSON.stringify(toastr.options, null, 2)
                    );
                }
                
                // Show toast
                var $toast = toastr[shortCutFunction](finalMsg, title);
                $toastlast = $toast;
                
                if (typeof $toast === 'undefined') {
                    return;
                }
                
                // Handle buttons in toast
                if ($toast && $.find($toast, '#okBtn')) {
                    $.delegate($toast, '#okBtn', 'click', function () {
                        alert('you clicked me. i was toast #' + toastIndex + '. goodbye!');
                        $toast.remove();
                    });
                }
                
                if ($toast && $.find($toast, '#surpriseBtn')) {
                    $.delegate($toast, '#surpriseBtn', 'click', function () {
                        alert('Surprise! you clicked me. i was toast #' + toastIndex + '. You could perform an action here.');
                    });
                }
                
                if ($toast && $.find($toast, '.clear')) {
                    $.delegate($toast, '.clear', 'click', function () {
                        toastr.clear($toast, { force: true });
                    });
                }
            });
        }
        
        function getLastToast() {
            return $toastlast;
        }
        
        // Clear last toast
        const clearLastToastBtn = $.select('#clearlasttoast');
        if (clearLastToastBtn) {
            clearLastToastBtn.addEventListener('click', function () {
                toastr.clear(getLastToast());
            });
        }
        
        // Clear all toasts
        const clearToastsBtn = $.select('#cleartoasts');
        if (clearToastsBtn) {
            clearToastsBtn.addEventListener('click', function () {
                toastr.clear();
            });
        }
    })();

    // Example toastr usage
    const showToastrExampleBtn = $.select('.show-toastr-example');
    if (showToastrExampleBtn) {
        showToastrExampleBtn.addEventListener('click', function() {
            toastr.options = {
                "closeButton": true,
                "debug": false,
                "newestOnTop": true,
                "progressBar": true,
                "positionClass": "toast-bottom-center",
                "preventDuplicates": false,
                "onclick": null,
                "showDuration": "300",
                "hideDuration": "1000",
                "timeOut": "5000",
                "extendedTimeOut": "1000",
                "showEasing": "swing",
                "hideEasing": "linear",
                "showMethod": "fadeIn",
                "hideMethod": "fadeOut"
            };
            toastr["info"]("You don't have any new items in your calendar today!", "Example Toastr");
        });
    }

});