<?php
/**
 * Uninstall QuoteSnap
 *
 * @package QuoteSnap
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

delete_option( 'quotesnap_options' );
