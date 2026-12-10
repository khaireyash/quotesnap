<?php
/**
 * Plugin Name:       QuoteSnap
 * Plugin URI:        https://yashk.design/quotesnap
 * Description:       Transform ordinary WordPress blockquotes into shareable, copyable, and downloadable PNG quote cards with an interactive preview studio. 100% free, zero jQuery, ultra-lightweight.
 * Version:           1.3.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            YashK.Design
 * Author URI:        https://yashk.design
 * License:           GPL v2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       quotesnap
 */

defined( 'ABSPATH' ) || exit;

define( 'QUOTESNAP_VERSION', '1.3.0' );
define( 'QUOTESNAP_PLUGIN_FILE', __FILE__ );
define( 'QUOTESNAP_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'QUOTESNAP_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

/**
 * Default plugin options.
 *
 * @return array
 */
function quotesnap_get_default_options() {
	return array(
		'auto_enhance'   => 1,
		'preset'         => 'editorial',
		'card_width'     => 'balanced',
		'card_align'     => 'center',
		'typography'     => 'serif',
		'accent_color'   => '#30343A',
		'show_copy'      => 1,
		'show_download'  => 1,
		'show_x'         => 1,
		'show_whatsapp'  => 1,
		'show_linkedin'  => 1,
		'show_native'    => 1,
		'include_url'    => 1,
		'via_handle'     => '',
		'watermark_text' => wp_parse_url( home_url(), PHP_URL_HOST ),
		'image_format'   => 'square',
	);
}

/**
 * Get merged plugin options.
 *
 * @return array
 */
function quotesnap_get_options() {
	$saved = get_option( 'quotesnap_options', array() );
	if ( ! is_array( $saved ) ) {
		$saved = array();
	}
	return wp_parse_args( $saved, quotesnap_get_default_options() );
}

require_once QUOTESNAP_PLUGIN_DIR . 'includes/class-quotesnap-settings.php';
require_once QUOTESNAP_PLUGIN_DIR . 'includes/class-quotesnap-frontend.php';
require_once QUOTESNAP_PLUGIN_DIR . 'includes/class-quotesnap-block.php';

/**
 * Initialize plugin classes.
 */
function quotesnap_init() {
	new QuoteSnap_Settings();
	new QuoteSnap_Frontend();
	new QuoteSnap_Block();
}
add_action( 'plugins_loaded', 'quotesnap_init' );

/**
 * Add Settings link on Plugins page.
 *
 * @param array $links Existing action links.
 * @return array
 */
function quotesnap_plugin_action_links( $links ) {
	$settings_link = sprintf(
		'<a href="%s">%s</a>',
		esc_url( admin_url( 'options-general.php?page=quotesnap-settings' ) ),
		esc_html__( 'Settings', 'quotesnap' )
	);
	array_unshift( $links, $settings_link );
	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'quotesnap_plugin_action_links' );
