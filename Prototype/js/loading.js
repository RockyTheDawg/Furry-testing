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


/* Demo account UI only: never store or transmit passwords. */
document.addEventListener('DOMContentLoaded', () => {
    const key = 'furmeet-demo-user';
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
            link('Log in', 'login.html'); link('Sign up', 'signup.html');
        }
    }
    const form = document.querySelector('.auth-form');
    if (!form) return;
    const fields = [...form.querySelectorAll('input')];
    const notice = document.querySelector('#leave-notice');
    const status = document.querySelector('#auth-status');
    let destination = 'index.html', leaving = false;
    const dirty = () => fields.some(input => input.value.length > 0);
    function guard(event) {
        if (dirty() && !leaving) { event.preventDefault(); event.returnValue = ''; }
    }
    window.addEventListener('beforeunload', guard);
    document.addEventListener('click', event => {
        const a = event.target.closest('a[href]');
        if (!a || !dirty() || leaving || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault(); destination = a.href;
        notice.hidden = false; notice.querySelector('button').focus();
    });
    notice.querySelector('[data-stay]').addEventListener('click', () => {
        notice.hidden = true; fields[0].focus();
    });
    notice.querySelector('[data-discard]').addEventListener('click', () => {
        leaving = true; form.reset(); location.href = destination;
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        const username = fields[0].value.trim();
        if (!username || !fields[1].value.trim()) {
            status.textContent = 'Enter a username and password.'; return;
        }
        if (fields[2] && fields[1].value !== fields[2].value) {
            status.textContent = 'Passwords do not match.'; fields[2].focus(); return;
        }
        try { localStorage.setItem(key, username); }
        catch (_) { status.textContent = 'Browser storage is unavailable. Enable it to continue.'; return; }
        leaving = true; form.reset(); location.href = 'index.html';
    });
});
