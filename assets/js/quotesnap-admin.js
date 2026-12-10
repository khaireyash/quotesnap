(function () {
	'use strict';

	const preview = document.getElementById('qs-live-preview');
	if (!preview) return;

	const presetRadios = document.querySelectorAll('input[name="quotesnap_options[preset]"]');
	const widthSelect  = document.getElementById('qs-card-width');
	const alignSelect  = document.getElementById('qs-card-align');
	const typoSelect   = document.getElementById('qs-typography');
	const accentInput  = document.getElementById('qs-accent');
	const accentHex    = document.getElementById('qs-accent-hex');
	const metaPill     = document.getElementById('qs-preview-meta-pill');
	const btnToggles   = document.querySelectorAll('[data-preview-btn]');

	const ALL_PRESETS = [
		'qs-preset-editorial',
		'qs-preset-card',
		'qs-preset-obsidian',
		'qs-preset-glass',
		'qs-preset-creative',
		'qs-preset-typewriter'
	];

	const ALL_WIDTHS = ['qs-width-compact', 'qs-width-balanced', 'qs-width-wide', 'qs-width-full'];
	const ALL_ALIGNS = ['qs-align-center', 'qs-align-left'];

	function cap(str) {
		return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
	}

	function updateMetaPill() {
		if (!metaPill || !widthSelect || !alignSelect) return;
		metaPill.textContent = cap(widthSelect.value) + ' · ' + cap(alignSelect.value);
	}

	function updatePreset(val) {
		preview.classList.remove(...ALL_PRESETS);
		preview.classList.add('qs-preset-' + val);

		presetRadios.forEach((radio) => {
			const card = radio.closest('.qs-preset-option');
			if (card) {
				card.classList.toggle('qs-selected', radio.checked);
			}
		});
	}

	function updateLayout() {
		if (widthSelect) {
			preview.classList.remove(...ALL_WIDTHS);
			preview.classList.add('qs-width-' + widthSelect.value);
		}
		if (alignSelect) {
			preview.classList.remove(...ALL_ALIGNS);
			preview.classList.add('qs-align-' + alignSelect.value);
		}
		updateMetaPill();
	}

	function updateTypo() {
		preview.classList.remove('qs-typo-serif', 'qs-typo-inherit');
		preview.classList.add('qs-typo-' + typoSelect.value);
	}

	function updateAccent() {
		preview.style.setProperty('--qs-accent', accentInput.value);
		if (accentHex) accentHex.textContent = accentInput.value.toUpperCase();
	}

	function updateButtons() {
		btnToggles.forEach((chk) => {
			const key = chk.getAttribute('data-preview-btn');
			const target = preview.querySelector('[data-btn="' + key + '"]');
			if (target) {
				target.style.display = chk.checked ? '' : 'none';
			}
		});
	}

	presetRadios.forEach((radio) => {
		radio.addEventListener('change', () => {
			if (radio.checked) updatePreset(radio.value);
		});
	});

	if (widthSelect) widthSelect.addEventListener('change', updateLayout);
	if (alignSelect) alignSelect.addEventListener('change', updateLayout);
	if (typoSelect) typoSelect.addEventListener('change', updateTypo);
	if (accentInput) accentInput.addEventListener('input', updateAccent);
	btnToggles.forEach((chk) => chk.addEventListener('change', updateButtons));

	updateButtons();
	updateMetaPill();
})();
