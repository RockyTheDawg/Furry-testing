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


/* Main menu login slide-out; static UI only, no credential transmission. */
document.addEventListener('DOMContentLoaded', () => {
    const old = document.querySelector('nav .MenuRight > button');
    const legacy = document.querySelector('nav #login-menu');
    if (!old || !legacy) return;
    const item = old.parentElement;
    item.classList.add('login-slide');
    const form = document.createElement('form');
    form.method = 'post';
    form.className = 'login-slide-form';
    form.innerHTML = '<div id="login-fields" class="login-slide-fields" hidden>' +
        '<input type="email" name="email" aria-label="Email" placeholder="Email" autocomplete="username" required disabled>' +
        '<input type="password" name="password" aria-label="Password" placeholder="Password" autocomplete="current-password" required disabled>' +
        '<a class="login-signup" href="signup.html">Sign up</a>' +
        '<button type="button" class="login-cancel">Cancel</button></div>';
    const fields = form.firstElementChild;
    const inputs = [...fields.querySelectorAll('input')];
    old.removeAttribute('onclick');
    old.type = 'button';
    old.textContent = 'Login/Signup';
    old.setAttribute('aria-controls', 'login-fields');
    old.setAttribute('aria-expanded', 'false');
    form.append(old);
    item.append(form);
    legacy.remove();
    const status = document.createElement('p');
    status.className = 'login-status';
    status.setAttribute('role', 'status');
    status.hidden = true;
    item.append(status);

    function setOpen(open) {
        fields.hidden = !open;
        item.classList.toggle('login-open', open);
        inputs.forEach(input => { input.disabled = !open; });
        old.type = open ? 'submit' : 'button';
        old.textContent = open ? 'Submit' : 'Login/Signup';
        old.setAttribute('aria-expanded', String(open));
        status.hidden = true;
        status.textContent = '';
        if (open) inputs[0].focus();
        else { form.reset(); old.focus(); }
    }
    old.addEventListener('click', event => {
        if (fields.hidden) { event.preventDefault(); setOpen(true); }
    });
    fields.querySelector('.login-cancel').addEventListener('click', () => setOpen(false));
    form.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !fields.hidden) {
            event.preventDefault();
            setOpen(false);
        }
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (fields.hidden) return;
        inputs[1].value = '';
        status.textContent = 'Sign-in is not connected in this testing site yet.';
        status.hidden = false;
    });
});
