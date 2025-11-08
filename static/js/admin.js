// Admin Dashboard JavaScript

/**
 * Toast notification system
 */
class Toast {
    static show(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="flex items-center gap-2 flex-1">
                ${this.getIcon(type)}
                <span class="text-sm">${message}</span>
            </div>
            <button class="ml-4 text-gray-400 hover:text-gray-600" onclick="this.parentElement.remove()">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        `;

        container.appendChild(toast);

        if (duration > 0) {
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(20px)';
                setTimeout(() => toast.remove(), 300);
            }, duration);
        }

        return toast;
    }

    static getIcon(type) {
        const icons = {
            success: '<svg class="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 24 24"><path d="M10 15l-3-3 1.41-1.42L10 12.17l6.59-6.59L18 7l-8 8z"></path></svg>',
            error: '<svg class="w-5 h-5 text-error" fill="currentColor" viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"></path></svg>',
            warning: '<svg class="w-5 h-5 text-warning" fill="currentColor" viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"></path></svg>',
            info: '<svg class="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path></svg>'
        };
        return icons[type] || icons.info;
    }
}

/**
 * Modal management
 */
class Modal {
    static show(title, content, actions = []) {
        const container = document.getElementById('modals-container');
        if (!container) return;

        const modal = document.createElement('div');
        modal.className = 'modal show';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="text-xl font-bold">${title}</h2>
                    <button onclick="this.closest('.modal').remove()" class="text-gray-400 hover:text-gray-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
                ${actions.length > 0 ? `
                    <div class="modal-footer">
                        ${actions.map(action => `
                            <button class="btn btn-${action.type || 'secondary'}" onclick="${action.onclick || ''}">
                                ${action.label}
                            </button>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;

        container.appendChild(modal);

        // Close modal on overlay click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        return modal;
    }

    static close() {
        const modal = document.querySelector('.modal.show');
        if (modal) modal.remove();
    }
}

/**
 * API calls with CSRF token
 */
class API {
    static async get(url) {
        return fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': this.getCookie('csrftoken')
            }
        }).then(r => r.json());
    }

    static async post(url, data) {
        return fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': this.getCookie('csrftoken')
            },
            body: JSON.stringify(data)
        }).then(r => r.json());
    }

    static async put(url, data) {
        return fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': this.getCookie('csrftoken')
            },
            body: JSON.stringify(data)
        }).then(r => r.json());
    }

    static async delete(url) {
        return fetch(url, {
            method: 'DELETE',
            headers: {
                'X-CSRFToken': this.getCookie('csrftoken')
            }
        });
    }

    static getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }
}

/**
 * Responsive utilities
 */
class Responsive {
    static isMobile() {
        return window.innerWidth < 768;
    }

    static isTablet() {
        return window.innerWidth >= 768 && window.innerWidth < 1024;
    }

    static isDesktop() {
        return window.innerWidth >= 1024;
    }

    static onResize(callback) {
        window.addEventListener('resize', callback);
    }
}

/**
 * Data table utilities
 */
class DataTable {
    static sort(table, column, direction = 'asc') {
        const tbody = table.querySelector('tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));

        rows.sort((a, b) => {
            const aVal = a.querySelector(`td:nth-child(${column})`).textContent.trim();
            const bVal = b.querySelector(`td:nth-child(${column})`).textContent.trim();

            if (direction === 'asc') {
                return aVal.localeCompare(bVal);
            } else {
                return bVal.localeCompare(aVal);
            }
        });

        rows.forEach(row => tbody.appendChild(row));
    }

    static filter(table, column, term) {
        const rows = table.querySelectorAll('tbody tr');
        let visibleCount = 0;

        rows.forEach(row => {
            const cell = row.querySelector(`td:nth-child(${column})`);
            if (cell.textContent.toLowerCase().includes(term.toLowerCase())) {
                row.style.display = '';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });

        return visibleCount;
    }
}

/**
 * Form utilities
 */
class Form {
    static validate(form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        let valid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('border-error');
                valid = false;
            } else {
                input.classList.remove('border-error');
            }
        });

        return valid;
    }

    static reset(form) {
        form.reset();
        form.querySelectorAll('input, textarea, select').forEach(input => {
            input.classList.remove('border-error');
        });
    }

    static getFormData(form) {
        const formData = new FormData(form);
        const data = {};
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        return data;
    }
}

/**
 * Debounce and throttle utilities
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Floating action button menu
 */
function showCreateMenu() {
    const menu = document.getElementById('create-menu');
    if (menu) {
        menu.classList.toggle('hidden');
    } else {
        Toast.show('Create menu not available', 'info');
    }
}

/**
 * Dark mode toggle
 */
function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.classList.contains('dark');
    if (isDark) {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
}

/**
 * Initialize theme on page load
 */
document.addEventListener('DOMContentLoaded', function() {
    // Load theme preference
    const theme = localStorage.getItem('theme') || 'light';
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    }

    // Initialize tooltips
    initializeTooltips();

    // Handle keyboard shortcuts
    initializeKeyboardShortcuts();
});

/**
 * Initialize tooltips
 */
function initializeTooltips() {
    const tooltips = document.querySelectorAll('[title]');
    tooltips.forEach(tooltip => {
        tooltip.addEventListener('mouseenter', function() {
            // Tooltip logic here
        });
    });
}

/**
 * Keyboard shortcuts
 */
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Cmd/Ctrl + K = Search
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            document.querySelector('input[type="search"]')?.focus();
        }

        // Escape = Close modal
        if (e.key === 'Escape') {
            Modal.close();
        }
    });
}

/**
 * Smooth scroll for anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/**
 * Prevent multiple form submissions
 */
document.addEventListener('submit', function(e) {
    const form = e.target;
    const button = form.querySelector('button[type="submit"]');
    
    if (button && button.dataset.submitted) {
        e.preventDefault();
        return false;
    }
    
    if (button) {
        button.dataset.submitted = 'true';
        button.disabled = true;
        setTimeout(() => {
            button.disabled = false;
            delete button.dataset.submitted;
        }, 2000);
    }
}, true);

/**
 * Handle prefetching for links
 */
if ('requestIdleCallback' in window) {
    document.addEventListener('mouseover', (e) => {
        if (e.target.tagName === 'A' && e.target.href) {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = e.target.href;
            document.head.appendChild(link);
        }
    });
}

// Export utilities for use in templates
window.Toast = Toast;
window.Modal = Modal;
window.API = API;
window.Responsive = Responsive;
window.DataTable = DataTable;
window.Form = Form;
window.debounce = debounce;
window.throttle = throttle;
