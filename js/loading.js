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
