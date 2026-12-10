<?php
/**
 * Admin Settings Page for QuoteSnap.
 *
 * @package QuoteSnap
 */

defined( 'ABSPATH' ) || exit;

class QuoteSnap_Settings {

	public function __construct() {
		add_action( 'admin_menu', array( $this, 'add_settings_page' ) );
		add_action( 'admin_init', array( $this, 'register_settings' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_admin_assets' ) );
	}

	public function add_settings_page() {
		add_options_page(
			__( 'QuoteSnap Settings', 'quotesnap' ),
			__( 'QuoteSnap', 'quotesnap' ),
			'manage_options',
			'quotesnap-settings',
			array( $this, 'render_settings_page' )
		);
	}

	public function register_settings() {
		register_setting(
			'quotesnap_options_group',
			'quotesnap_options',
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $this, 'sanitize_options' ),
				'default'           => quotesnap_get_default_options(),
			)
		);
	}

	public function sanitize_options( $input ) {
		$defaults = quotesnap_get_default_options();
		$output   = array();

		$checkboxes = array(
			'auto_enhance',
			'show_copy',
			'show_download',
			'show_x',
			'show_whatsapp',
			'show_linkedin',
			'show_native',
			'include_url',
		);

		foreach ( $checkboxes as $key ) {
			$output[ $key ] = ! empty( $input[ $key ] ) ? 1 : 0;
		}

		$allowed_presets = array( 'editorial', 'card', 'obsidian', 'glass', 'creative', 'typewriter' );
		$output['preset'] = ( isset( $input['preset'] ) && in_array( $input['preset'], $allowed_presets, true ) )
			? $input['preset']
			: $defaults['preset'];

		$allowed_widths = array( 'compact', 'balanced', 'wide', 'full' );
		$output['card_width'] = ( isset( $input['card_width'] ) && in_array( $input['card_width'], $allowed_widths, true ) )
			? $input['card_width']
			: $defaults['card_width'];

		$allowed_aligns = array( 'center', 'left' );
		$output['card_align'] = ( isset( $input['card_align'] ) && in_array( $input['card_align'], $allowed_aligns, true ) )
			? $input['card_align']
			: $defaults['card_align'];

		$allowed_typo = array( 'serif', 'inherit' );
		$output['typography'] = ( isset( $input['typography'] ) && in_array( $input['typography'], $allowed_typo, true ) )
			? $input['typography']
			: $defaults['typography'];

		$allowed_formats = array( 'square', 'portrait', 'landscape' );
		$output['image_format'] = ( isset( $input['image_format'] ) && in_array( $input['image_format'], $allowed_formats, true ) )
			? $input['image_format']
			: $defaults['image_format'];

		$accent = isset( $input['accent_color'] ) ? sanitize_hex_color( $input['accent_color'] ) : '';
		$output['accent_color'] = $accent ? $accent : $defaults['accent_color'];

		$via = isset( $input['via_handle'] ) ? sanitize_text_field( $input['via_handle'] ) : '';
		$output['via_handle'] = ltrim( $via, '@' );

		$output['watermark_text'] = isset( $input['watermark_text'] )
			? sanitize_text_field( $input['watermark_text'] )
			: $defaults['watermark_text'];

		return $output;
	}

	public function enqueue_admin_assets( $hook ) {
		if ( 'settings_page_quotesnap-settings' !== $hook ) {
			return;
		}

		wp_enqueue_style(
			'quotesnap-frontend-preview',
			QUOTESNAP_PLUGIN_URL . 'assets/css/quotesnap-frontend.css',
			array(),
			QUOTESNAP_VERSION
		);

		wp_enqueue_style(
			'quotesnap-admin',
			QUOTESNAP_PLUGIN_URL . 'assets/css/quotesnap-admin.css',
			array( 'quotesnap-frontend-preview' ),
			QUOTESNAP_VERSION
		);

		wp_enqueue_script(
			'quotesnap-admin',
			QUOTESNAP_PLUGIN_URL . 'assets/js/quotesnap-admin.js',
			array(),
			QUOTESNAP_VERSION,
			true
		);
	}

	public function render_settings_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		$options = quotesnap_get_options();

		$presets = array(
			'editorial'  => array(
				'name' => __( 'Minimal Editorial', 'quotesnap' ),
				'desc' => __( 'Warm ivory & left bar', 'quotesnap' ),
				'tag'  => '',
			),
			'card'       => array(
				'name' => __( 'Soft Elevated Card', 'quotesnap' ),
				'desc' => __( 'Clean white & shadow', 'quotesnap' ),
				'tag'  => '',
			),
			'obsidian'   => array(
				'name' => __( 'Dark Obsidian', 'quotesnap' ),
				'desc' => __( 'Moody dark mode', 'quotesnap' ),
				'tag'  => '',
			),
			'glass'      => array(
				'name' => __( 'Soft Frost Glass', 'quotesnap' ),
				'desc' => __( 'Translucent blur', 'quotesnap' ),
				'tag'  => '',
			),
			'creative'   => array(
				'name' => __( 'Creative Studio', 'quotesnap' ),
				'desc' => __( 'Dot-grid & offset shadow', 'quotesnap' ),
				'tag'  => __( 'Popular', 'quotesnap' ),
			),
			'typewriter' => array(
				'name' => __( 'Retro Typewriter', 'quotesnap' ),
				'desc' => __( 'Mono ink & archival paper', 'quotesnap' ),
				'tag'  => __( 'Popular', 'quotesnap' ),
			),
		);

		$wa_url     = 'https://wa.me/919552200427?text=' . rawurlencode( 'Hi Yash, I found you via QuoteSnap and would like to discuss a graphic design project.' );
		$paypal_url = 'https://paypal.me/yash2k';
		?>
		<div class="wrap qs-admin-wrap">
			<div class="qs-admin-header">
				<div>
					<h1 class="qs-admin-title">
						<?php esc_html_e( 'QuoteSnap', 'quotesnap' ); ?>
						<span class="qs-badge">v<?php echo esc_html( QUOTESNAP_VERSION ); ?></span>
					</h1>
					<p class="qs-admin-subtitle"><?php esc_html_e( 'Turn your blog quotes into clean, shareable snippets and downloadable PNG cards — 100% free, zero bloat.', 'quotesnap' ); ?></p>
				</div>
				<div class="qs-shortcode-hint">
					<span><?php esc_html_e( 'Block or Shortcode:', 'quotesnap' ); ?></span>
					<code>[quotesnap author="Name" preset="creative"]Quote[/quotesnap]</code>
				</div>
			</div>

			<div class="qs-admin-grid">
				<form method="post" action="options.php" class="qs-admin-form">
					<?php settings_fields( 'quotesnap_options_group' ); ?>

					<!-- Appearance Card -->
					<div class="qs-panel">
						<h2><?php esc_html_e( 'Visual Preset & Layout', 'quotesnap' ); ?></h2>
						<div class="qs-preset-grid" role="radiogroup" aria-label="<?php esc_attr_e( 'Visual Preset', 'quotesnap' ); ?>">
							<?php foreach ( $presets as $slug => $meta ) : ?>
								<label class="qs-preset-option <?php echo ( $options['preset'] === $slug ) ? 'qs-selected' : ''; ?>">
									<input type="radio" name="quotesnap_options[preset]" value="<?php echo esc_attr( $slug ); ?>" <?php checked( $options['preset'], $slug ); ?> />
									<span class="qs-preset-thumb qs-thumb-<?php echo esc_attr( $slug ); ?>" aria-hidden="true">
										<span class="qs-thumb-line qs-thumb-l1"></span>
										<span class="qs-thumb-line qs-thumb-l2"></span>
									</span>
									<span class="qs-preset-meta">
										<span class="qs-preset-name">
											<?php echo esc_html( $meta['name'] ); ?>
											<?php if ( ! empty( $meta['tag'] ) ) : ?>
												<span class="qs-new-pill"><?php echo esc_html( $meta['tag'] ); ?></span>
											<?php endif; ?>
										</span>
										<span class="qs-preset-desc"><?php echo esc_html( $meta['desc'] ); ?></span>
									</span>
								</label>
							<?php endforeach; ?>
						</div>

						<div class="qs-field-row" style="margin-top: 16px;">
							<div>
								<label for="qs-card-width"><?php esc_html_e( 'Card Width', 'quotesnap' ); ?></label>
								<p class="description"><?php esc_html_e( 'Keeps quote cards crisp and boxy on wide screens instead of stretching edge-to-edge.', 'quotesnap' ); ?></p>
							</div>
							<select id="qs-card-width" name="quotesnap_options[card_width]">
								<option value="compact" <?php selected( $options['card_width'], 'compact' ); ?>><?php esc_html_e( 'Compact (540px — Boxy)', 'quotesnap' ); ?></option>
								<option value="balanced" <?php selected( $options['card_width'], 'balanced' ); ?>><?php esc_html_e( 'Balanced (680px — Recommended)', 'quotesnap' ); ?></option>
								<option value="wide" <?php selected( $options['card_width'], 'wide' ); ?>><?php esc_html_e( 'Wide (840px — Long Quotes)', 'quotesnap' ); ?></option>
								<option value="full" <?php selected( $options['card_width'], 'full' ); ?>><?php esc_html_e( 'Full Container (100%)', 'quotesnap' ); ?></option>
							</select>
						</div>

						<div class="qs-field-row">
							<label for="qs-card-align"><?php esc_html_e( 'Card Alignment', 'quotesnap' ); ?></label>
							<select id="qs-card-align" name="quotesnap_options[card_align]">
								<option value="center" <?php selected( $options['card_align'], 'center' ); ?>><?php esc_html_e( 'Centered (Recommended)', 'quotesnap' ); ?></option>
								<option value="left" <?php selected( $options['card_align'], 'left' ); ?>><?php esc_html_e( 'Left Aligned', 'quotesnap' ); ?></option>
							</select>
						</div>

						<div class="qs-field-row">
							<label for="qs-typography"><?php esc_html_e( 'Quote Font Style', 'quotesnap' ); ?></label>
							<select id="qs-typography" name="quotesnap_options[typography]">
								<option value="serif" <?php selected( $options['typography'], 'serif' ); ?>><?php esc_html_e( 'Editorial Serif (Recommended)', 'quotesnap' ); ?></option>
								<option value="inherit" <?php selected( $options['typography'], 'inherit' ); ?>><?php esc_html_e( 'Match Active Theme Font', 'quotesnap' ); ?></option>
							</select>
						</div>

						<div class="qs-field-row">
							<label for="qs-accent"><?php esc_html_e( 'Accent Color', 'quotesnap' ); ?></label>
							<div class="qs-color-wrap">
								<input type="color" id="qs-accent" name="quotesnap_options[accent_color]" value="<?php echo esc_attr( $options['accent_color'] ); ?>" />
								<span id="qs-accent-hex" class="qs-hex-label"><?php echo esc_html( strtoupper( $options['accent_color'] ) ); ?></span>
							</div>
						</div>

						<div class="qs-field-row qs-toggle-row">
							<div>
								<label for="qs-auto-enhance"><?php esc_html_e( 'Auto-Enhance All Blockquotes', 'quotesnap' ); ?></label>
								<p class="description"><?php esc_html_e( 'Automatically upgrade every standard <blockquote> across your posts. Add class "no-quotesnap" to skip any quote.', 'quotesnap' ); ?></p>
							</div>
							<input type="checkbox" id="qs-auto-enhance" name="quotesnap_options[auto_enhance]" value="1" <?php checked( $options['auto_enhance'], 1 ); ?> />
						</div>
					</div>

					<!-- Action Buttons Card -->
					<div class="qs-panel">
						<h2><?php esc_html_e( 'Share & Action Controls', 'quotesnap' ); ?></h2>
						<div class="qs-checkbox-grid">
							<label class="qs-check-card">
								<input type="checkbox" name="quotesnap_options[show_copy]" value="1" data-preview-btn="copy" <?php checked( $options['show_copy'], 1 ); ?> />
								<span><?php esc_html_e( 'Copy Text', 'quotesnap' ); ?></span>
							</label>
							<label class="qs-check-card">
								<input type="checkbox" name="quotesnap_options[show_download]" value="1" data-preview-btn="download" <?php checked( $options['show_download'], 1 ); ?> />
								<span><?php esc_html_e( 'PNG Card Studio', 'quotesnap' ); ?></span>
							</label>
							<label class="qs-check-card">
								<input type="checkbox" name="quotesnap_options[show_x]" value="1" data-preview-btn="x" <?php checked( $options['show_x'], 1 ); ?> />
								<span><?php esc_html_e( 'X (Twitter)', 'quotesnap' ); ?></span>
							</label>
							<label class="qs-check-card">
								<input type="checkbox" name="quotesnap_options[show_whatsapp]" value="1" data-preview-btn="whatsapp" <?php checked( $options['show_whatsapp'], 1 ); ?> />
								<span><?php esc_html_e( 'WhatsApp', 'quotesnap' ); ?></span>
							</label>
							<label class="qs-check-card">
								<input type="checkbox" name="quotesnap_options[show_linkedin]" value="1" data-preview-btn="linkedin" <?php checked( $options['show_linkedin'], 1 ); ?> />
								<span><?php esc_html_e( 'LinkedIn', 'quotesnap' ); ?></span>
							</label>
							<label class="qs-check-card">
								<input type="checkbox" name="quotesnap_options[show_native]" value="1" data-preview-btn="native" <?php checked( $options['show_native'], 1 ); ?> />
								<span><?php esc_html_e( 'Mobile Native Share', 'quotesnap' ); ?></span>
							</label>
						</div>
					</div>

					<!-- Quote-to-Image & Branding Card -->
					<div class="qs-panel">
						<h2><?php esc_html_e( 'Quote-to-Image & Attribution', 'quotesnap' ); ?></h2>

						<div class="qs-field-row">
							<label for="qs-watermark"><?php esc_html_e( 'PNG Card Watermark', 'quotesnap' ); ?></label>
							<input type="text" id="qs-watermark" name="quotesnap_options[watermark_text]" value="<?php echo esc_attr( $options['watermark_text'] ); ?>" class="regular-text" placeholder="yoursite.com" />
						</div>

						<div class="qs-field-row">
							<label for="qs-image-format"><?php esc_html_e( 'Default PNG Aspect Ratio', 'quotesnap' ); ?></label>
							<select id="qs-image-format" name="quotesnap_options[image_format]">
								<option value="square" <?php selected( $options['image_format'], 'square' ); ?>><?php esc_html_e( 'Square 1:1 (Instagram / LinkedIn — 1080×1080)', 'quotesnap' ); ?></option>
								<option value="portrait" <?php selected( $options['image_format'], 'portrait' ); ?>><?php esc_html_e( 'Story 9:16 (Instagram / WhatsApp Status — 1080×1920)', 'quotesnap' ); ?></option>
								<option value="landscape" <?php selected( $options['image_format'], 'landscape' ); ?>><?php esc_html_e( 'Landscape 16:9 (X / Blog Share — 1200×675)', 'quotesnap' ); ?></option>
							</select>
						</div>

						<div class="qs-field-row">
							<label for="qs-via"><?php esc_html_e( 'X / Twitter Handle (Optional)', 'quotesnap' ); ?></label>
							<input type="text" id="qs-via" name="quotesnap_options[via_handle]" value="<?php echo esc_attr( $options['via_handle'] ); ?>" class="regular-text" placeholder="username (without @)" />
						</div>

						<div class="qs-field-row qs-toggle-row">
							<div>
								<label for="qs-include-url"><?php esc_html_e( 'Append Post URL on Copy & Share', 'quotesnap' ); ?></label>
								<p class="description"><?php esc_html_e( 'Automatically include your article link when readers share quotes.', 'quotesnap' ); ?></p>
							</div>
							<input type="checkbox" id="qs-include-url" name="quotesnap_options[include_url]" value="1" <?php checked( $options['include_url'], 1 ); ?> />
						</div>
					</div>

					<?php submit_button( __( 'Save Changes', 'quotesnap' ), 'primary large' ); ?>
				</form>

				<!-- Live Preview & Maker Card Sidebar -->
				<aside class="qs-admin-sidebar">
					<div class="qs-panel qs-sticky">
						<div class="qs-preview-header">
							<h2><?php esc_html_e( 'Live Preview', 'quotesnap' ); ?></h2>
							<span id="qs-preview-meta-pill" class="qs-live-dot"><?php echo esc_html( ucfirst( $options['card_width'] ) . ' · ' . ucfirst( $options['card_align'] ) ); ?></span>
						</div>

						<div class="qs-preview-stage">
							<blockquote id="qs-live-preview" class="qs-blockquote qs-preset-<?php echo esc_attr( $options['preset'] ); ?> qs-typo-<?php echo esc_attr( $options['typography'] ); ?> qs-width-<?php echo esc_attr( $options['card_width'] ); ?> qs-align-<?php echo esc_attr( $options['card_align'] ); ?>" style="--qs-accent: <?php echo esc_attr( $options['accent_color'] ); ?>;">
								<span class="qs-quote-mark" aria-hidden="true">“</span>
								<div class="qs-quote-body">
									<p><?php esc_html_e( 'Creativity is intelligence having fun. Start where you are, use what you have, and craft something timeless.', 'quotesnap' ); ?></p>
									<cite>Studio Note</cite>
								</div>
								<div class="qs-toolbar">
									<div class="qs-toolbar-left">
										<button type="button" class="qs-btn qs-btn-soft" data-btn="copy">
											<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
											<span><?php esc_html_e( 'Copy', 'quotesnap' ); ?></span>
										</button>
										<button type="button" class="qs-btn" data-btn="download">
											<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
											<span><?php esc_html_e( 'Save PNG', 'quotesnap' ); ?></span>
										</button>
									</div>
									<div class="qs-toolbar-right">
										<button type="button" class="qs-icon-btn" data-btn="x" data-qs-tip="Share on X">𝕏</button>
										<button type="button" class="qs-icon-btn" data-btn="whatsapp" data-qs-tip="WhatsApp">WA</button>
										<button type="button" class="qs-icon-btn" data-btn="linkedin" data-qs-tip="LinkedIn">in</button>
									</div>
								</div>
							</blockquote>
						</div>

						<!-- Clean Maker & Support Card -->
						<div class="qs-maker-card">
							<span class="qs-maker-pill"><?php esc_html_e( '100% Free & Open', 'quotesnap' ); ?></span>
							<h3><?php esc_html_e( 'Crafted by YashK.Design', 'quotesnap' ); ?></h3>
							<p><?php esc_html_e( 'Graphic design & visual problem-solving. If QuoteSnap improves your blog, consider supporting its development or reach out for graphic design work.', 'quotesnap' ); ?></p>
							<div class="qs-maker-actions">
								<a href="<?php echo esc_url( $paypal_url ); ?>" target="_blank" rel="noopener noreferrer" class="qs-maker-btn qs-maker-btn-primary">
									<?php esc_html_e( '☕ Support via PayPal', 'quotesnap' ); ?>
								</a>
								<a href="<?php echo esc_url( $wa_url ); ?>" target="_blank" rel="noopener noreferrer" class="qs-maker-btn qs-maker-btn-ghost">
									<?php esc_html_e( 'Graphic Design Inquiry (WhatsApp)', 'quotesnap' ); ?>
								</a>
							</div>
							<div class="qs-maker-links">
								<a href="https://yashk.design/quotesnap" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Plugin Page', 'quotesnap' ); ?></a>
								<span>·</span>
								<a href="https://yashk.design" target="_blank" rel="noopener noreferrer">yashk.design</a>
							</div>
						</div>
					</div>
				</aside>
			</div>
		</div>
		<?php
	}
}
