<?php
// This file is generated. Do not modify it manually.
return array(
	'richtext-anywhere' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'block-editor-labs/richtext-anywhere',
		'title' => 'RichText Anywhere',
		'category' => 'widgets',
		'icon' => 'edit',
		'description' => '',
		'textdomain' => 'wp-block-editor-labs',
		'attributes' => array(
			'sidebarNote' => array(
				'type' => 'string',
				'default' => ''
			),
			'modalNote' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'html' => false
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css'
	)
);
