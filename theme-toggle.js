// ==========================================================================
// Global Floating Theme Toggle — Works on every page
// ==========================================================================

(function() {
    // Apply saved theme immediately
    var root = document.documentElement;
    var saved = localStorage.getItem('theme') || 'dark';
    root.setAttribute('data-theme', saved);

    // Don't add floating toggle if page already has visible toggle in topbar/header
    // Only add on pages that might need it as backup
    document.addEventListener('DOMContentLoaded', function() {
        // Check if a floating toggle already exists
        if (document.getElementById('floatingThemeToggle')) return;

        var btn = document.createElement('button');
        btn.id = 'floatingThemeToggle';
        btn.setAttribute('aria-label', 'Toggle dark/light mode');
        btn.innerHTML = '<svg class="ft-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>' +
            '<svg class="ft-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

        // Style
        var s = btn.style;
        s.position = 'fixed';
        s.bottom = '1.5rem';
        s.left = '1.5rem';
        s.width = '42px';
        s.height = '42px';
        s.borderRadius = '50%';
        s.border = '1px solid var(--border-primary, rgba(255,255,255,.08))';
        s.background = 'var(--bg-card, rgba(20,20,20,.85))';
        s.color = 'var(--text-secondary, #b0b0b5)';
        s.display = 'flex';
        s.alignItems = 'center';
        s.justifyContent = 'center';
        s.cursor = 'pointer';
        s.zIndex = '9980';
        s.transition = 'all 0.3s ease';
        s.backdropFilter = 'blur(12px)';
        s.webkitBackdropFilter = 'blur(12px)';
        s.boxShadow = '0 4px 15px rgba(0,0,0,.15)';

        btn.addEventListener('mouseenter', function() {
            s.transform = 'scale(1.1)';
            s.borderColor = 'var(--accent-blue, #e63946)';
            s.color = 'var(--accent-blue, #e63946)';
        });
        btn.addEventListener('mouseleave', function() {
            s.transform = 'scale(1)';
            s.borderColor = 'var(--border-primary, rgba(255,255,255,.08))';
            s.color = 'var(--text-secondary, #b0b0b5)';
        });

        btn.addEventListener('click', function() {
            var current = root.getAttribute('data-theme');
            var next = current === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            // Animate
            s.transform = 'scale(0.8) rotate(180deg)';
            setTimeout(function() { s.transform = 'scale(1) rotate(0deg)'; }, 300);
        });

        document.body.appendChild(btn);

        // CSS for sun/moon visibility
        var style = document.createElement('style');
        style.textContent = '[data-theme="dark"] .ft-sun{display:block}[data-theme="dark"] .ft-moon{display:none}[data-theme="light"] .ft-sun{display:none}[data-theme="light"] .ft-moon{display:block}';
        document.head.appendChild(style);
    });
})();
