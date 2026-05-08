<?php
/**
 * Plugin Name:       Block Editor Labs
 * Description:       Small, focused experiments for the WordPress block editor.
 * Plugin URI:        https://github.com/s3rgiosan/wp-block-editor-labs
 * Requires at least: 6.7
 * Requires PHP:      8.0
 * Version:           0.1.0
 * Author:            Sérgio Santos
 * Author URI:        https://s3rgiosan.dev/?utm_source=wp-plugins&utm_medium=wp-block-editor-labs&utm_campaign=author-uri
 * License:           GPL-3.0-or-later
 * License URI:       https://spdx.org/licenses/GPL-3.0-or-later.html
 * Update URI:        https://s3rgiosan.dev/
 * GitHub Plugin URI: https://github.com/s3rgiosan/wp-block-editor-labs
 * Text Domain:       wp-block-editor-labs
 *
 * @package wp-block-editor-labs
 */

namespace S3S\WP\BlockEditorLabs;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die;
}

define( 'S3S_BLOCK_EDITOR_LABS_PATH', plugin_dir_path( __FILE__ ) );
define( 'S3S_BLOCK_EDITOR_LABS_URL', plugin_dir_url( __FILE__ ) );

/**
 * Registers all blocks under build/* using their block.json metadata.
 *
 * @see https://developer.wordpress.org/reference/functions/register_block_type/
 */
function init() {

	$build_dir = S3S_BLOCK_EDITOR_LABS_PATH . 'build';
	$manifest  = $build_dir . '/blocks-manifest.php';

	if ( file_exists( $manifest ) ) {
		wp_register_block_metadata_collection( $build_dir, $manifest );
	}

	$block_json_files = glob( $build_dir . '/*/block.json' );

	foreach ( $block_json_files as $filename ) {

		$block_folder = dirname( $filename );
		$block_type   = register_block_type_from_metadata( $block_folder );

		if ( ! empty( $block_type->editor_script_handles ) ) {
			foreach ( $block_type->editor_script_handles as $handle ) {
				wp_set_script_translations(
					$handle,
					'wp-block-editor-labs',
					S3S_BLOCK_EDITOR_LABS_PATH . 'languages'
				);
			}
		}
	}
}
add_action( 'init', __NAMESPACE__ . '\init' );

/**
 * Registers the plugin textdomain.
 *
 * @return void
 */
function i18n() {
	load_plugin_textdomain( 'wp-block-editor-labs', false, plugin_basename( S3S_BLOCK_EDITOR_LABS_PATH ) . '/languages' );
}
add_action( 'init', __NAMESPACE__ . '\i18n' );
