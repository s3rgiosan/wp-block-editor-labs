import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { Button, Modal, PanelBody } from '@wordpress/components';
import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import RichTextField from './RichTextField';

export default function Edit({ attributes, setAttributes }) {
	const { sidebarNote, modalNote } = attributes;
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<InspectorControls>
				<PanelBody title={__('RichText in Sidebar', 'wp-block-editor-labs')} initialOpen>
					<RichTextField
						value={sidebarNote}
						onChange={(value) => setAttributes({ sidebarNote: value })}
						placeholder={__('Type and select to see the toolbar…', 'wp-block-editor-labs')}
					/>
				</PanelBody>
			</InspectorControls>

			<div {...useBlockProps()}>
				<Button
					variant="primary"
					onClick={() => setIsOpen(true)}
					__next40pxDefaultSize
				>
					{__('Open modal', 'wp-block-editor-labs')}
				</Button>
			</div>

			{isOpen && (
				<Modal
					title={__('RichText in a Modal', 'wp-block-editor-labs')}
					onRequestClose={() => setIsOpen(false)}
					className="richtext-anywhere-modal"
				>
					<RichTextField
						value={modalNote}
						onChange={(value) => setAttributes({ modalNote: value })}
						placeholder={__('Type and select to see the toolbar…', 'wp-block-editor-labs')}
					/>
				</Modal>
			)}
		</>
	);
}
