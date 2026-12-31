import type { Attachment } from 'svelte/attachments';

/** Adds the `visible` class once the element scrolls into view. */
export function reveal(delay = 0): Attachment<HTMLElement> {
	return (node) => {
		let timer: ReturnType<typeof setTimeout>;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				timer = setTimeout(() => node.classList.add('visible'), delay);
				observer.disconnect();
			},
			{ threshold: 0.1 }
		);
		observer.observe(node);
		return () => {
			clearTimeout(timer);
			observer.disconnect();
		};
	};
}

/** Exposes the pointer position as CSS variables for the card glow. */
export const glow: Attachment<HTMLElement> = (node) => {
	const move = (event: MouseEvent) => {
		const rect = node.getBoundingClientRect();
		node.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
		node.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
	};
	node.addEventListener('mousemove', move);
	return () => node.removeEventListener('mousemove', move);
};
