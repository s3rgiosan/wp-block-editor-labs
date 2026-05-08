/* eslint-disable @wordpress/no-unsafe-wp-apis */
import { RichText } from '@wordpress/block-editor';
import {
	SlotFillProvider,
	__experimentalHStack as HStack,
} from '@wordpress/components';
import { useEffect, useRef, useState } from '@wordpress/element';

/**
 * Drop-in `RichText` field for use outside a block's `edit` context
 * (e.g. inside `InspectorControls`, a `Modal`, a custom panel).
 *
 * Handles the three things `RichText` doesn't get for free outside a block:
 *
 * 1. Local `SlotFillProvider` so the format-toolbar fills (which `RichText`
 *    routes through `BlockControls`) resolve inside this field instead of
 *    being captured by the surrounding block's toolbar slot — which is what
 *    happens, invisibly, when the field is rendered inside `InspectorControls`
 *    of a selected block.
 * 2. `inlineToolbar` so the format toolbar renders as a popover near the caret.
 * 3. Manual `isSelected` state (the block selection store is empty here) plus
 *    click-outside deselect, ignoring the inline toolbar and any popovers it
 *    spawns (e.g. the link URL input).
 *
 * @param {Object}                  props
 * @param {string}                  props.value            HTML string.
 * @param {(value: string) => void} props.onChange         Change handler.
 * @param {string}                  [props.placeholder]    Placeholder text.
 * @param {string}                  [props.tagName='p']    Element rendered by `RichText`.
 * @param {string[]}                [props.allowedFormats] Allowed format names (e.g. ['core/bold']).
 * @param {string}                  [props.className]      Class added to the wrapping element.
 */
export default function RichTextField({
	value,
	onChange,
	placeholder,
	tagName = 'p',
	allowedFormats,
	className,
}) {
	const [isSelected, setIsSelected] = useState(false);
	const ref = useRef(null);

	useEffect(() => {
		if (!isSelected) {
			return undefined;
		}

		const doc = ref.current?.ownerDocument;
		if (!doc) {
			return undefined;
		}

		const handleMouseDown = (event) => {
			if (ref.current?.contains(event.target)) {
				return;
			}
			if (event.target.closest?.('.block-editor-rich-text__inline-format-toolbar')) {
				return;
			}
			if (event.target.closest?.('.components-popover')) {
				return;
			}
			setIsSelected(false);
		};

		doc.addEventListener('mousedown', handleMouseDown);
		return () => doc.removeEventListener('mousedown', handleMouseDown);
	}, [isSelected]);

	return (
		<SlotFillProvider>
			<HStack
				ref={ref}
				className={className}
				onFocus={() => setIsSelected(true)}
				expanded
			>
				<RichText
					tagName={tagName}
					value={value}
					onChange={onChange}
					placeholder={placeholder}
					allowedFormats={allowedFormats}
					isSelected={isSelected}
					inlineToolbar
				/>
			</HStack>
		</SlotFillProvider>
	);
}
