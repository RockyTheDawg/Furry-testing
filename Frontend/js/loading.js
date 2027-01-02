(function () {
	if (document.readyState === 'complete') return;

	var overlay = document.createElement('div');
	var spinner = document.createElement('div');
	var style = document.createElement('style');

	overlay.setAttribute('role', 'status');
	overlay.setAttribute('aria-label', 'Loading');
	overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:#fff';
	spinner.style.cssText = 'width:48px;height:48px;border:5px solid #ddd;border-top-color:#333;border-radius:50%;animation:page-loading-spin 0.8s linear infinite';
	style.textContent = '@keyframes page-loading-spin{to{transform:rotate(360deg)}}';
	overlay.appendChild(style);
	overlay.appendChild(spinner);

	// Hide all page content until every stylesheet and image has loaded.
	var hide = document.createElement('style');
	hide.textContent = 'body{visibility:hidden!important}';
	document.documentElement.appendChild(hide);
	document.documentElement.appendChild(overlay);

	function reveal() {
		hide.remove();
		overlay.remove();
	}

	window.addEventListener('load', reveal, { once: true });
	// Fallback so the page can never stay hidden if a resource hangs.
	setTimeout(reveal, 5000);
}());


/* Local account UI: never store or transmit passwords. */
document.addEventListener('DOMContentLoaded', () => {
    const key = 'furmeet-local-user';
    try { localStorage.removeItem('furmeet-demo-user'); } catch (_) {}
    let user = '';
    try { user = localStorage.getItem(key) || ''; } catch (_) {}
    const old = document.querySelector('nav .MenuRight > button');
    const legacy = document.querySelector('nav #login-menu');
    const userMenu = document.querySelector('nav #user-menu');
    if (old) {
        const item = old.parentElement;
        item.classList.add('auth-nav');
        item.replaceChildren();
        if (legacy) legacy.remove();
        if (userMenu) userMenu.remove();
        function link(label, href) {
            const a = document.createElement('a');
            a.textContent = label; a.href = href; item.append(a);
        }
        if (user) {
            link('Profile', 'userProfile.html');
            const logout = document.createElement('button');
            logout.type = 'button'; logout.textContent = 'Log out';
            logout.addEventListener('click', () => {
                try { localStorage.removeItem(key); } catch (_) {}
                location.href = 'index.html';
            });
            item.append(logout);
        } else {
            const inline = document.createElement('form');
            inline.className = 'nav-login';
            inline.method = 'post';
            inline.autocomplete = 'off';
            const panel = document.createElement('div');
            panel.id = 'nav-login-fields';
            panel.hidden = true;
            panel.innerHTML = '<input type="text" aria-label="Username" placeholder="Username" required disabled autocomplete="off"><input type="password" aria-label="Password" placeholder="Password" required disabled autocomplete="off">';
            const trigger = document.createElement('button');
            trigger.type = 'button';
            trigger.textContent = 'Login';
            trigger.setAttribute('aria-controls', panel.id);
            trigger.setAttribute('aria-expanded', 'false');
            const status = document.createElement('span');
            status.className = 'nav-login-status';
            status.setAttribute('role', 'status');
            const signup = document.createElement('a');
            signup.href = 'signup.html';
            signup.textContent = 'Sign up';
            signup.className = 'nav-signup';
            inline.append(panel, trigger, signup, status);
            item.append(inline);
            const inputs = [...panel.querySelectorAll('input')];
            const dirty = () => inputs.some(input => input.value.length > 0);
            function guard(event) {
                if (dirty()) { event.preventDefault(); event.returnValue = true; }
            }
            function syncGuard() {
                if (dirty()) window.addEventListener('beforeunload', guard);
                else window.removeEventListener('beforeunload', guard);
            }
            document.querySelectorAll('nav a[href="index.html"], nav a[href="groups.html"]').forEach(a => a.addEventListener('click', () => { inline.reset(); syncGuard(); }));
            inline.addEventListener('input', syncGuard);
            inline.addEventListener('change', syncGuard);
            trigger.addEventListener('click', event => {
                if (!panel.hidden) return;
                event.preventDefault();
                panel.hidden = false;
                inputs.forEach(input => input.disabled = false);
                trigger.textContent = 'Login';
                trigger.type = 'submit';
                trigger.setAttribute('aria-expanded', 'true');
                inputs[0].focus();
            });
            inline.addEventListener('submit', event => {
                event.preventDefault();
                if (panel.hidden || !inline.reportValidity()) return;
                if (!inputs[0].value.trim() || !inputs[1].value.trim()) { status.textContent = 'Enter a username and password.'; return; }
                try { localStorage.setItem(key, inputs[0].value.trim()); }
                catch (_) { status.textContent = 'Browser storage unavailable.'; return; }
                inline.reset();
                syncGuard();
                location.href = 'index.html';
            });
            inline.addEventListener('keydown', event => {
                if (event.key !== 'Escape' || panel.hidden) return;
                if (dirty() && !window.confirm('Discard entered information?')) return;
                inline.reset();
                syncGuard();
                panel.hidden = true;
                inputs.forEach(input => input.disabled = true);
                trigger.type = 'button';
                trigger.textContent = 'Login';
                trigger.setAttribute('aria-expanded', 'false');
                status.textContent = '';
                trigger.focus();
            });
        }
    }
    const form = document.querySelector('.auth-form');
    if (!form) return;
    const fields = [...form.querySelectorAll('input')];
    const status = document.querySelector('#auth-status');
    const dirty = () => fields.some(input => input.value.length > 0);
    function guard(event) {
        if (!dirty()) return;
        event.preventDefault();
        event.returnValue = true;
    }
    function syncGuard() {
        if (dirty()) window.addEventListener('beforeunload', guard);
        else window.removeEventListener('beforeunload', guard);
    }
    document.querySelectorAll('nav a[href="index.html"], nav a[href="groups.html"]').forEach(a => a.addEventListener('click', () => { form.reset(); window.removeEventListener('beforeunload', guard); }));
    form.addEventListener('input', syncGuard);
    form.addEventListener('change', syncGuard);
    window.addEventListener('pageshow', syncGuard);
    syncGuard();
    form.addEventListener('submit', event => {
        event.preventDefault();
        const username = fields[0].value.trim();
        if (!username || (fields[1] && !fields[1].value.trim())) {
            status.textContent = 'Enter a username and password.'; return;
        }
        if (fields[2] && fields[1].value !== fields[2].value) {
            status.textContent = 'Passwords do not match.'; fields[2].focus(); return;
        }
        try { localStorage.setItem(key, username); }
        catch (_) { status.textContent = 'Browser storage is unavailable. Enable it to continue.'; return; }
        window.removeEventListener('beforeunload', guard);
        form.reset(); location.href = 'index.html';
    });
});
