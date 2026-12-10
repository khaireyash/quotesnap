<?php
/**
 * Frontend asset loading & shortcode for QuoteSnap.
 *
 * @package QuoteSnap
 */

defined( 'ABSPATH' ) || exit;

class QuoteSnap_Frontend {

	private $shortcode_used = false;

	public function __construct() {
		add_shortcode( 'quotesnap', array( $this, 'render_shortcode' ) );
		add_action( 'wp_enqueue_scripts', array( $this, 'maybe_enqueue_assets' ) );
		add_action( 'wp_footer', array( $this, 'enqueue_deferred_shortcode_assets' ), 5 );
	}

	private function should_load_assets() {
		if ( is_admin() ) {
			return false;
		}

		$options = quotesnap_get_options();
		$load    = false;

		if ( is_singular() ) {
			$post = get_queried_object();
			if ( $post instanceof WP_Post ) {
				if ( has_shortcode( $post->post_content, 'quotesnap' ) ) {
					$load = true;
				} elseif ( function_exists( 'has_block' ) && has_block( 'quotesnap/quote', $post ) ) {
					$load = true;
				} elseif ( ! empty( $options['auto_enhance'] ) && false !== stripos( $post->post_content, '<blockquote' ) ) {
					$load = true;
				}
			}
		} elseif ( ! empty( $options['auto_enhance'] ) && ( is_home() || is_archive() ) ) {
			$load = true;
		}

		return (bool) apply_filters( 'quotesnap_should_load_assets', $load );
	}

	public function maybe_enqueue_assets() {
		if ( ! $this->should_load_assets() ) {
			return;
		}
		$this->enqueue_assets();
	}

	public function enqueue_deferred_shortcode_assets() {
		if ( $this->shortcode_used && ! wp_script_is( 'quotesnap-frontend', 'enqueued' ) ) {
			$this->enqueue_assets();
		}
	}

	private function enqueue_assets() {
		$options = quotesnap_get_options();

		wp_enqueue_style(
			'quotesnap-frontend',
			QUOTESNAP_PLUGIN_URL . 'assets/css/quotesnap-frontend.css',
			array(),
			QUOTESNAP_VERSION
		);

		$custom_css = sprintf(
			':root { --qs-accent: %s; }',
			esc_attr( $options['accent_color'] )
		);
		wp_add_inline_style( 'quotesnap-frontend', $custom_css );

		wp_enqueue_script(
			'quotesnap-frontend',
			QUOTESNAP_PLUGIN_URL . 'assets/js/quotesnap-frontend.js',
			array(),
			QUOTESNAP_VERSION,
			true
		);

		wp_localize_script(
			'quotesnap-frontend',
			'QuoteSnapConfig',
			array(
				'autoEnhance'   => (bool) $options['auto_enhance'],
				'preset'        => sanitize_key( $options['preset'] ),
				'cardWidth'     => sanitize_key( $options['card_width'] ),
				'cardAlign'     => sanitize_key( $options['card_align'] ),
				'typography'    => sanitize_key( $options['typography'] ),
				'accentColor'   => sanitize_hex_color( $options['accent_color'] ) ?: '#30343A',
				'buttons'       => array(
					'copy'     => (bool) $options['show_copy'],
					'download' => (bool) $options['show_download'],
					'x'        => (bool) $options['show_x'],
					'whatsapp' => (bool) $options['show_whatsapp'],
					'linkedin' => (bool) $options['show_linkedin'],
					'native'   => (bool) $options['show_native'],
				),
				'includeUrl'    => (bool) $options['include_url'],
				'viaHandle'     => sanitize_text_field( $options['via_handle'] ),
				'watermarkText' => sanitize_text_field( $options['watermark_text'] ),
				'imageFormat'   => sanitize_key( $options['image_format'] ),
				'i18n'          => array(
					'copy'        => __( 'Copy', 'quotesnap' ),
					'copied'      => __( 'Copied', 'quotesnap' ),
					'download'    => __( 'Save PNG', 'quotesnap' ),
					'downloadNow' => __( 'Download PNG', 'quotesnap' ),
					'copyImage'   => __( 'Copy Image', 'quotesnap' ),
					'imageCopied' => __( 'Image copied to clipboard', 'quotesnap' ),
					'modalTitle'  => __( 'Quote Card Studio', 'quotesnap' ),
					'formatLabel' => __( 'Format', 'quotesnap' ),
					'themeLabel'  => __( 'Card Theme', 'quotesnap' ),
					'toastCopy'   => __( 'Quote copied to clipboard', 'quotesnap' ),
					'toastPng'    => __( 'Quote card downloaded as PNG', 'quotesnap' ),
					'shareX'      => __( 'Share on X', 'quotesnap' ),
					'shareWa'     => __( 'WhatsApp', 'quotesnap' ),
					'shareLi'     => __( 'LinkedIn', 'quotesnap' ),
					'shareMore'   => __( 'Share', 'quotesnap' ),
				),
			)
		);
	}

	public function render_shortcode( $atts, $content = null ) {
		$this->shortcode_used = true;

		$atts = shortcode_atts(
			array(
				'author' => '',
				'preset' => '',
				'width'  => '',
				'align'  => '',
			),
			$atts,
			'quotesnap'
		);

		$content = trim( wp_kses_post( do_shortcode( (string) $content ) ) );
		if ( '' === $content ) {
			return '';
		}

		$allowed_presets = array( 'editorial', 'card', 'obsidian', 'glass', 'creative', 'typewriter' );
		$allowed_widths  = array( 'compact', 'balanced', 'wide', 'full' );
		$allowed_aligns  = array( 'center', 'left' );

		$attrs_html = '';

		$preset_slug = sanitize_key( $atts['preset'] );
		if ( in_array( $preset_slug, $allowed_presets, true ) ) {
			$attrs_html .= ' data-qs-preset="' . esc_attr( $preset_slug ) . '"';
		}

		$width_slug = sanitize_key( $atts['width'] );
		if ( in_array( $width_slug, $allowed_widths, true ) ) {
			$attrs_html .= ' data-qs-width="' . esc_attr( $width_slug ) . '"';
		}

		$align_slug = sanitize_key( $atts['align'] );
		if ( in_array( $align_slug, $allowed_aligns, true ) ) {
			$attrs_html .= ' data-qs-align="' . esc_attr( $align_slug ) . '"';
		}

		$cite_html = $atts['author'] ? '<cite>' . esc_html( $atts['author'] ) . '</cite>' : '';

		return sprintf(
			'<blockquote class="quotesnap-target"%s><p>%s</p>%s</blockquote>',
			$attrs_html,
			$content,
			$cite_html
		);
	}
}
