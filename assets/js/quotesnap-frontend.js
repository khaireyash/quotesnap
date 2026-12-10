(function () {
	'use strict';

	if (typeof window.QuoteSnapConfig === 'undefined') {
		return;
	}

	const cfg = window.QuoteSnapConfig;

	const ICONS = {
		copy: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
		check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
		image: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
		download: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
		x: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
		whatsapp: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.16 8.16 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.24-8.24zm-3.52 3.66c-.16 0-.43.06-.66.31-.22.25-.87.86-.87 2.07s.89 2.39 1 2.56c.14.17 1.76 2.67 4.25 3.73.59.27 1.05.42 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.27-.25-.14-1.47-.74-1.69-.82-.23-.08-.37-.12-.56.12-.16.25-.64.81-.78.97-.15.17-.29.19-.53.07-.26-.13-1.06-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.12-.24-.01-.39.11-.5.11-.11.27-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43z"/></svg>',
		linkedin: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
		share: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>'
	};

	const CARD_THEMES = {
		editorial:  { label: 'Warm Ivory',      bg: '#F5F1E9', text: '#24272B', muted: '#6A6E75', border: '#E4DEC9', accent: null,      style: 'standard' },
		creative:   { label: 'Creative Studio', bg: '#FAF8F4', text: '#1B1D21', muted: '#575B62', border: '#1B1D21', accent: null,      style: 'creative' },
		typewriter: { label: 'Typewriter',      bg: '#FCF9F0', text: '#24211E', muted: '#70685A', border: '#C9C0AC', accent: null,      style: 'typewriter' },
		obsidian:   { label: 'Obsidian',        bg: '#181A1F', text: '#F3F4F6', muted: '#9CA3AF', border: '#2D3139', accent: '#DDAF9C', style: 'standard' },
		card:       { label: 'Clean White',     bg: '#FFFFFF', text: '#1F2328', muted: '#656D76', border: '#E6E8EC', accent: null,      style: 'standard' },
		sage:       { label: 'Muted Sage',      bg: '#E9EFE6', text: '#222B24', muted: '#57685A', border: '#D2DDD0', accent: '#5A715D', style: 'standard' },
		dusty:      { label: 'Dusty Blue',      bg: '#EAF0F5', text: '#1F2A36', muted: '#5A6B7D', border: '#D2DDE8', accent: '#5A7894', style: 'standard' }
	};

	const FORMAT_DIMS = {
		square:    { label: '1:1 Square', w: 1080, h: 1080 },
		portrait:  { label: '9:16 Story', w: 1080, h: 1920 },
		landscape: { label: '16:9 Wide',  w: 1200, h: 675 }
	};

	const isTouchMobile = (
		(window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
		/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
	);

	let toastEl = null;
	let toastTimer = null;

	function showToast(message) {
		if (!toastEl) {
			toastEl = document.createElement('div');
			toastEl.className = 'qs-toast';
			toastEl.setAttribute('role', 'status');
			toastEl.setAttribute('aria-live', 'polite');
			document.body.appendChild(toastEl);
		}
		toastEl.textContent = message;
		toastEl.classList.add('qs-toast-visible');
		clearTimeout(toastTimer);
		toastTimer = setTimeout(() => {
			toastEl.classList.remove('qs-toast-visible');
		}, 2400);
	}

	async function copyText(text) {
		if (navigator.clipboard && window.isSecureContext) {
			await navigator.clipboard.writeText(text);
			return true;
		}
		const area = document.createElement('textarea');
		area.value = text;
		area.style.position = 'fixed';
		area.style.left = '-9999px';
		document.body.appendChild(area);
		area.focus();
		area.select();
		try {
			document.execCommand('copy');
			return true;
		} finally {
			document.body.removeChild(area);
		}
	}

	function extractQuoteData(bq) {
		const clone = bq.cloneNode(true);
		const existingToolbar = clone.querySelector('.qs-toolbar');
		if (existingToolbar) existingToolbar.remove();
		const mark = clone.querySelector('.qs-quote-mark');
		if (mark) mark.remove();

		let author = '';
		const citeEl = clone.querySelector('cite');
		if (citeEl) {
			author = citeEl.textContent.trim().replace(/^—\s*/, '');
			citeEl.remove();
		}

		const text = clone.textContent.replace(/\s+/g, ' ').trim();
		return { text, author };
	}

	function wrapCanvasText(ctx, text, maxWidth) {
		const words = text.split(/\s+/);
		const lines = [];
		let line = '';

		for (let i = 0; i < words.length; i++) {
			const testLine = line ? line + ' ' + words[i] : words[i];
			if (ctx.measureText(testLine).width > maxWidth && line) {
				lines.push(line);
				line = words[i];
			} else {
				line = testLine;
			}
		}
		if (line) lines.push(line);
		return lines;
	}

	function drawQuoteCanvas(canvas, text, author, themeKey, formatKey) {
		const size = FORMAT_DIMS[formatKey] || FORMAT_DIMS.square;
		const palette = CARD_THEMES[themeKey] || CARD_THEMES.editorial;
		const accent = palette.accent || cfg.accentColor || '#30343A';

		canvas.width = size.w;
		canvas.height = size.h;
		const ctx = canvas.getContext('2d');

		ctx.fillStyle = palette.bg;
		ctx.fillRect(0, 0, size.w, size.h);

		const pad = Math.round(size.w * 0.09);

		if (palette.style === 'creative') {
			ctx.fillStyle = 'rgba(27, 29, 33, 0.12)';
			for (let x = 28; x < size.w; x += 34) {
				for (let y = 28; y < size.h; y += 34) {
					ctx.beginPath();
					ctx.arc(x, y, 1.5, 0, Math.PI * 2);
					ctx.fill();
				}
			}

			const cardX = Math.round(pad * 0.65);
			const cardY = Math.round(pad * 0.65);
			const cardW = size.w - cardX * 2 - 12;
			const cardH = size.h - cardY * 2 - 12;

			ctx.fillStyle = accent;
			ctx.fillRect(cardX + 16, cardY + 16, cardW, cardH);

			ctx.fillStyle = '#FFFFFF';
			ctx.fillRect(cardX, cardY, cardW, cardH);
			ctx.strokeStyle = '#1B1D21';
			ctx.lineWidth = 4;
			ctx.strokeRect(cardX, cardY, cardW, cardH);

			const innerPad = cardX + 64;
			ctx.fillStyle = accent;
			ctx.fillRect(innerPad, cardY + 64, 68, 68);
			ctx.fillStyle = '#FFFFFF';
			ctx.font = '700 64px Georgia, serif';
			ctx.fillText('“', innerPad + 16, cardY + 124);

			const maxTextWidth = cardW - 128;
			let fontSize = text.length > 220 ? 36 : text.length > 120 ? 44 : 52;
			if (formatKey === 'landscape') fontSize = Math.round(fontSize * 0.8);
			const lineHeight = Math.round(fontSize * 1.48);

			ctx.font = `500 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
			ctx.fillStyle = palette.text;

			const lines = wrapCanvasText(ctx, text, maxTextWidth);
			const totalH = lines.length * lineHeight;
			const startY = Math.max(cardY + 210, (size.h - totalH) / 2);

			lines.forEach((line, idx) => {
				ctx.fillText(line, innerPad, startY + idx * lineHeight);
			});

			if (author) {
				ctx.font = '700 26px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
				ctx.fillStyle = palette.muted;
				ctx.fillText('— ' + author, innerPad, startY + totalH + 50);
			}

			if (cfg.watermarkText) {
				ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
				ctx.fillStyle = palette.muted;
				ctx.fillText(cfg.watermarkText, innerPad, cardY + cardH - 52);
			}
			return;
		}

		if (palette.style === 'typewriter') {
			ctx.strokeStyle = 'rgba(36, 33, 30, 0.06)';
			ctx.lineWidth = 1.5;
			for (let y = 90; y < size.h - 60; y += 54) {
				ctx.beginPath();
				ctx.moveTo(pad * 0.6, y);
				ctx.lineTo(size.w - pad * 0.6, y);
				ctx.stroke();
			}

			ctx.strokeStyle = '#8F8776';
			ctx.lineWidth = 3;
			ctx.beginPath();
			ctx.moveTo(pad, pad);
			ctx.lineTo(size.w - pad, pad);
			ctx.moveTo(pad, pad + 8);
			ctx.lineTo(size.w - pad, pad + 8);
			ctx.moveTo(pad, size.h - pad - 8);
			ctx.lineTo(size.w - pad, size.h - pad - 8);
			ctx.moveTo(pad, size.h - pad);
			ctx.lineTo(size.w - pad, size.h - pad);
			ctx.stroke();

			ctx.font = '600 22px "Courier New", Courier, monospace';
			ctx.fillStyle = palette.muted;
			ctx.fillText('EXCERPT // ARCHIVE', pad, pad + 54);

			const maxTextWidth = size.w - pad * 2;
			let fontSize = text.length > 220 ? 30 : text.length > 120 ? 36 : 42;
			if (formatKey === 'landscape') fontSize = Math.round(fontSize * 0.82);
			const lineHeight = Math.round(fontSize * 1.62);

			ctx.font = `400 ${fontSize}px "Courier New", Courier, monospace`;
			ctx.fillStyle = palette.text;

			const lines = wrapCanvasText(ctx, text, maxTextWidth);
			const totalH = lines.length * lineHeight;
			const startY = Math.max(pad + 150, (size.h - totalH) / 2);

			lines.forEach((line, idx) => {
				ctx.fillText(line, pad, startY + idx * lineHeight);
			});

			if (author) {
				ctx.font = '700 24px "Courier New", Courier, monospace';
				ctx.fillStyle = palette.muted;
				ctx.fillText('— ' + author.toUpperCase(), pad, startY + totalH + 54);
			}

			if (cfg.watermarkText) {
				ctx.font = '600 22px "Courier New", Courier, monospace';
				ctx.fillStyle = palette.muted;
				ctx.fillText(cfg.watermarkText.toUpperCase(), pad, size.h - pad - 32);
			}
			return;
		}

		ctx.strokeStyle = palette.border;
		ctx.lineWidth = 2;
		ctx.strokeRect(pad * 0.52, pad * 0.52, size.w - pad * 1.04, size.h - pad * 1.04);

		ctx.fillStyle = accent;
		ctx.fillRect(pad, pad, 76, 6);

		ctx.font = '700 132px Georgia, serif';
		ctx.fillStyle = accent;
		ctx.globalAlpha = 0.22;
		ctx.fillText('“', pad - 8, pad + 132);
		ctx.globalAlpha = 1;

		const maxTextWidth = size.w - pad * 2;
		let fontSize = text.length > 240 ? 38 : text.length > 130 ? 48 : 58;
		if (formatKey === 'landscape') {
			fontSize = Math.round(fontSize * 0.8);
		}
		const lineHeight = Math.round(fontSize * 1.5);

		ctx.font = `400 ${fontSize}px Georgia, "Times New Roman", serif`;
		ctx.fillStyle = palette.text;

		const lines = wrapCanvasText(ctx, text, maxTextWidth);
		const totalTextHeight = lines.length * lineHeight;
		const startY = Math.max(pad + 185, (size.h - totalTextHeight) / 2);

		lines.forEach((line, idx) => {
			ctx.fillText(line, pad, startY + idx * lineHeight);
		});

		if (author) {
			ctx.font = '600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
			ctx.fillStyle = palette.muted;
			ctx.fillText('— ' + author, pad, startY + totalTextHeight + 52);
		}

		if (cfg.watermarkText) {
			ctx.font = '500 24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
			ctx.fillStyle = palette.muted;
			ctx.fillText(cfg.watermarkText, pad, size.h - pad);
		}
	}

	let modalState = {
		el: null,
		canvas: null,
		text: '',
		author: '',
		theme: 'editorial',
		format: cfg.imageFormat || 'square'
	};

	function ensureModal() {
		if (modalState.el) return modalState.el;

		const backdrop = document.createElement('div');
		backdrop.className = 'qs-modal-backdrop';
		backdrop.setAttribute('role', 'dialog');
		backdrop.setAttribute('aria-modal', 'true');
		backdrop.setAttribute('aria-label', cfg.i18n.modalTitle);

		const canCopyImage = !!(navigator.clipboard && window.ClipboardItem && window.isSecureContext);

		backdrop.innerHTML = `
			<div class="qs-modal-dialog">
				<div class="qs-modal-header">
					<h3 class="qs-modal-title">${cfg.i18n.modalTitle}</h3>
					<button type="button" class="qs-modal-close" aria-label="Close">&times;</button>
				</div>
				<div class="qs-modal-body">
					<div class="qs-modal-canvas-wrap">
						<canvas id="qs-studio-canvas"></canvas>
					</div>
					<div class="qs-modal-controls">
						<div>
							<span class="qs-control-group-label">${cfg.i18n.formatLabel}</span>
							<div class="qs-pill-row" data-qs-formats></div>
						</div>
						<div>
							<span class="qs-control-group-label">${cfg.i18n.themeLabel}</span>
							<div class="qs-swatch-row" data-qs-themes></div>
						</div>
						<div class="qs-modal-actions">
							<button type="button" class="qs-modal-cta" data-qs-action="download">
								${ICONS.download}<span>${cfg.i18n.downloadNow}</span>
							</button>
							${canCopyImage ? `<button type="button" class="qs-modal-secondary" data-qs-action="copy-img">${ICONS.copy}<span>${cfg.i18n.copyImage}</span></button>` : ''}
						</div>
					</div>
				</div>
			</div>
		`;

		document.body.appendChild(backdrop);
		modalState.el = backdrop;
		modalState.canvas = backdrop.querySelector('#qs-studio-canvas');

		const fmtContainer = backdrop.querySelector('[data-qs-formats]');
		Object.keys(FORMAT_DIMS).forEach((key) => {
			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'qs-pill-choice';
			btn.dataset.format = key;
			btn.textContent = FORMAT_DIMS[key].label;
			btn.addEventListener('click', () => {
				modalState.format = key;
				renderModalCanvas();
			});
			fmtContainer.appendChild(btn);
		});

		const themeContainer = backdrop.querySelector('[data-qs-themes]');
		Object.keys(CARD_THEMES).forEach((key) => {
			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'qs-swatch';
			btn.dataset.theme = key;
			btn.title = CARD_THEMES[key].label;
			btn.setAttribute('aria-label', CARD_THEMES[key].label);
			btn.style.background = CARD_THEMES[key].bg;
			if (key === 'creative') {
				btn.style.borderColor = '#1B1D21';
			}
			btn.addEventListener('click', () => {
				modalState.theme = key;
				renderModalCanvas();
			});
			themeContainer.appendChild(btn);
		});

		backdrop.querySelector('.qs-modal-close').addEventListener('click', closeModal);
		backdrop.addEventListener('click', (e) => {
			if (e.target === backdrop) closeModal();
		});
		document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape' && backdrop.classList.contains('qs-modal-open')) {
				closeModal();
			}
		});

		backdrop.querySelector('[data-qs-action="download"]').addEventListener('click', () => {
			const link = document.createElement('a');
			link.download = 'quote-' + modalState.theme + '-' + modalState.format + '-' + Date.now() + '.png';
			link.href = modalState.canvas.toDataURL('image/png');
			link.click();
			showToast(cfg.i18n.toastPng);
		});

		const copyImgBtn = backdrop.querySelector('[data-qs-action="copy-img"]');
		if (copyImgBtn) {
			copyImgBtn.addEventListener('click', () => {
				modalState.canvas.toBlob(async (blob) => {
					if (!blob) return;
					try {
						await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
						showToast(cfg.i18n.imageCopied);
					} catch (err) {
						// Fallback silently
					}
				}, 'image/png');
			});
		}

		return backdrop;
	}

	function renderModalCanvas() {
		drawQuoteCanvas(
			modalState.canvas,
			modalState.text,
			modalState.author,
			modalState.theme,
			modalState.format
		);
		modalState.el.querySelectorAll('[data-format]').forEach((b) => {
			b.classList.toggle('qs-active', b.dataset.format === modalState.format);
		});
		modalState.el.querySelectorAll('[data-theme]').forEach((b) => {
			b.classList.toggle('qs-active', b.dataset.theme === modalState.theme);
		});
	}

	function openStudioModal(text, author, presetKey) {
		ensureModal();
		modalState.text = text;
		modalState.author = author;
		modalState.theme = CARD_THEMES[presetKey] ? presetKey : 'editorial';
		modalState.format = FORMAT_DIMS[cfg.imageFormat] ? cfg.imageFormat : 'square';
		renderModalCanvas();
		modalState.el.classList.add('qs-modal-open');
		document.body.style.overflow = 'hidden';
	}

	function closeModal() {
		if (!modalState.el) return;
		modalState.el.classList.remove('qs-modal-open');
		document.body.style.overflow = '';
	}

	function enhanceBlockquote(bq) {
		if (bq.dataset.qsEnhanced === '1' || bq.classList.contains('no-quotesnap')) {
			return;
		}
		bq.dataset.qsEnhanced = '1';

		const presetKey = bq.dataset.qsPreset || cfg.preset || 'editorial';
		const widthKey  = bq.dataset.qsWidth  || cfg.cardWidth || 'balanced';
		const alignKey  = bq.dataset.qsAlign  || cfg.cardAlign || 'center';
		const typoKey   = cfg.typography || 'serif';
		const { text, author } = extractQuoteData(bq);
		if (!text) return;

		bq.classList.add(
			'qs-blockquote',
			'qs-preset-' + presetKey,
			'qs-width-' + widthKey,
			'qs-align-' + alignKey,
			'qs-typo-' + typoKey
		);

		const body = document.createElement('div');
		body.className = 'qs-quote-body';
		while (bq.firstChild) {
			body.appendChild(bq.firstChild);
		}

		const mark = document.createElement('span');
		mark.className = 'qs-quote-mark';
		mark.setAttribute('aria-hidden', 'true');
		mark.textContent = '“';

		bq.appendChild(mark);
		bq.appendChild(body);

		const toolbar = document.createElement('div');
		toolbar.className = 'qs-toolbar';

		const leftGroup = document.createElement('div');
		leftGroup.className = 'qs-toolbar-left';

		const rightGroup = document.createElement('div');
		rightGroup.className = 'qs-toolbar-right';

		const pageUrl = window.location.href;
		const formattedQuote = author ? `"${text}" — ${author}` : `"${text}"`;
		const sharePayload = cfg.includeUrl ? `${formattedQuote}\n\n${pageUrl}` : formattedQuote;

		if (cfg.buttons.copy) {
			const copyBtn = document.createElement('button');
			copyBtn.type = 'button';
			copyBtn.className = 'qs-btn qs-btn-soft';
			copyBtn.innerHTML = `${ICONS.copy}<span>${cfg.i18n.copy}</span>`;
			copyBtn.addEventListener('click', async () => {
				try {
					await copyText(sharePayload);
					copyBtn.classList.add('qs-is-done');
					copyBtn.innerHTML = `${ICONS.check}<span>${cfg.i18n.copied}</span>`;
					showToast(cfg.i18n.toastCopy);
					setTimeout(() => {
						copyBtn.classList.remove('qs-is-done');
						copyBtn.innerHTML = `${ICONS.copy}<span>${cfg.i18n.copy}</span>`;
					}, 1800);
				} catch (e) {
					// Silent fallback
				}
			});
			leftGroup.appendChild(copyBtn);
		}

		if (cfg.buttons.download) {
			const dlBtn = document.createElement('button');
			dlBtn.type = 'button';
			dlBtn.className = 'qs-btn';
			dlBtn.innerHTML = `${ICONS.image}<span>${cfg.i18n.download}</span>`;
			dlBtn.addEventListener('click', () => {
				openStudioModal(text, author, presetKey);
			});
			leftGroup.appendChild(dlBtn);
		}

		if (cfg.buttons.x) {
			const xBtn = document.createElement('button');
			xBtn.type = 'button';
			xBtn.className = 'qs-icon-btn';
			xBtn.setAttribute('aria-label', cfg.i18n.shareX);
			xBtn.setAttribute('data-qs-tip', cfg.i18n.shareX);
			xBtn.innerHTML = ICONS.x;
			xBtn.addEventListener('click', () => {
				const params = new URLSearchParams({ text: formattedQuote });
				if (cfg.includeUrl) params.set('url', pageUrl);
				if (cfg.viaHandle) params.set('via', cfg.viaHandle);
				window.open('https://twitter.com/intent/tweet?' + params.toString(), '_blank', 'noopener,noreferrer,width=600,height=420');
			});
			rightGroup.appendChild(xBtn);
		}

		if (cfg.buttons.whatsapp) {
			const waBtn = document.createElement('button');
			waBtn.type = 'button';
			waBtn.className = 'qs-icon-btn';
			waBtn.setAttribute('aria-label', cfg.i18n.shareWa);
			waBtn.setAttribute('data-qs-tip', cfg.i18n.shareWa);
			waBtn.innerHTML = ICONS.whatsapp;
			waBtn.addEventListener('click', () => {
				window.open('https://wa.me/?text=' + encodeURIComponent(sharePayload), '_blank', 'noopener,noreferrer');
			});
			rightGroup.appendChild(waBtn);
		}

		if (cfg.buttons.linkedin) {
			const liBtn = document.createElement('button');
			liBtn.type = 'button';
			liBtn.className = 'qs-icon-btn';
			liBtn.setAttribute('aria-label', cfg.i18n.shareLi);
			liBtn.setAttribute('data-qs-tip', cfg.i18n.shareLi);
			liBtn.innerHTML = ICONS.linkedin;
			liBtn.addEventListener('click', () => {
				window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(pageUrl), '_blank', 'noopener,noreferrer,width=600,height=520');
			});
			rightGroup.appendChild(liBtn);
		}

		if (cfg.buttons.native && navigator.share && isTouchMobile) {
			const nativeBtn = document.createElement('button');
			nativeBtn.type = 'button';
			nativeBtn.className = 'qs-icon-btn';
			nativeBtn.setAttribute('aria-label', cfg.i18n.shareMore);
			nativeBtn.setAttribute('data-qs-tip', cfg.i18n.shareMore);
			nativeBtn.innerHTML = ICONS.share;
			nativeBtn.addEventListener('click', () => {
				navigator.share({
					title: document.title,
					text: formattedQuote,
					url: cfg.includeUrl ? pageUrl : undefined
				}).catch(() => {});
			});
			rightGroup.appendChild(nativeBtn);
		}

		toolbar.appendChild(leftGroup);
		toolbar.appendChild(rightGroup);
		bq.appendChild(toolbar);
	}

	function init() {
		const selector = cfg.autoEnhance ? 'blockquote' : 'blockquote.quotesnap-target';
		document.querySelectorAll(selector).forEach(enhanceBlockquote);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
