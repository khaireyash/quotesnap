<?php
/**
 * Native Gutenberg Block for QuoteSnap.
 *
 * @package QuoteSnap
 */

defined( 'ABSPATH' ) || exit;

class QuoteSnap_Block {

	public function __construct() {
		add_action( 'init', array( $this, 'register_block' ) );
	}

	public function register_block() {
		if ( ! function_exists( 'register_block_type' ) ) {
			return;
		}

		wp_register_script(
			'quotesnap-block-editor',
			QUOTESNAP_PLUGIN_URL . 'assets/js/quotesnap-block.js',
			array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-i18n' ),
			QUOTESNAP_VERSION,
			true
		);

		wp_register_style(
			'quotesnap-block-style',
			QUOTESNAP_PLUGIN_URL . 'assets/css/quotesnap-frontend.css',
			array(),
			QUOTESNAP_VERSION
		);

		$options = quotesnap_get_options();
		wp_localize_script(
			'quotesnap-block-editor',
			'QuoteSnapBlockDefaults',
			array(
				'preset'     => sanitize_key( $options['preset'] ),
				'cardWidth'  => sanitize_key( $options['card_width'] ),
				'cardAlign'  => sanitize_key( $options['card_align'] ),
				'typography' => sanitize_key( $options['typography'] ),
				'accent'     => sanitize_hex_color( $options['accent_color'] ) ?: '#30343A',
			)
		);

		register_block_type(
			'quotesnap/quote',
			array(
				'editor_script'   => 'quotesnap-block-editor',
				'editor_style'    => 'quotesnap-block-style',
				'render_callback' => array( $this, 'render_block' ),
				'attributes'      => array(
					'quote'  => array(
						'type'    => 'string',
						'default' => '',
					),
					'author' => array(
						'type'    => 'string',
						'default' => '',
					),
					'preset' => array(
						'type'    => 'string',
						'default' => '',
					),
					'width'  => array(
						'type'    => 'string',
						'default' => '',
					),
					'align'  => array(
						'type'    => 'string',
						'default' => '',
					),
				),
			)
		);
	}

	/**
	 * Server-side render for quotesnap/quote block.
	 *
	 * @param array $attributes Block attributes.
	 * @return string
	 */
	public function render_block( $attributes ) {
		$quote = isset( $attributes['quote'] ) ? trim( wp_kses_post( $attributes['quote'] ) ) : '';
		if ( '' === $quote ) {
			return '';
		}

		$allowed_presets = array( 'editorial', 'card', 'obsidian', 'glass', 'creative', 'typewriter' );
		$allowed_widths  = array( 'compact', 'balanced', 'wide', 'full' );
		$allowed_aligns  = array( 'center', 'left' );

		$attrs_html = '';

		$preset = isset( $attributes['preset'] ) ? sanitize_key( $attributes['preset'] ) : '';
		if ( in_array( $preset, $allowed_presets, true ) ) {
			$attrs_html .= ' data-qs-preset="' . esc_attr( $preset ) . '"';
		}

		$width = isset( $attributes['width'] ) ? sanitize_key( $attributes['width'] ) : '';
		if ( in_array( $width, $allowed_widths, true ) ) {
			$attrs_html .= ' data-qs-width="' . esc_attr( $width ) . '"';
		}

		$align = isset( $attributes['align'] ) ? sanitize_key( $attributes['align'] ) : '';
		if ( in_array( $align, $allowed_aligns, true ) ) {
			$attrs_html .= ' data-qs-align="' . esc_attr( $align ) . '"';
		}

		$author    = isset( $attributes['author'] ) ? trim( sanitize_text_field( $attributes['author'] ) ) : '';
		$cite_html = '' !== $author ? '<cite>' . esc_html( $author ) . '</cite>' : '';

		return sprintf(
			'<blockquote class="quotesnap-target"%s><p>%s</p>%s</blockquote>',
			$attrs_html,
			$quote,
			$cite_html
		);
	}
}
