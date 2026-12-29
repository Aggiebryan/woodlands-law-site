import { Node, mergeAttributes } from '@tiptap/core';
import Image from '@tiptap/extension-image';

// Sizes and positions are saved as class names. Their styles are in article-content.css, which the public pages use too.
const fromClass = (prefix: string, values: string[], fallback: string) => (element: HTMLElement) =>
  values.find(value => element.classList.contains(prefix + value)) ?? fallback;

export const Photo = Image.extend({
  addAttributes() {
    return {
      src: { default: null },
      alt: { default: '' },
      size: { default: 'full', parseHTML: fromClass('photo-', ['small', 'medium', 'large', 'full'], 'full'), renderHTML: () => ({}) },
      position: { default: 'center', parseHTML: fromClass('photo-', ['left', 'center', 'right'], 'center'), renderHTML: () => ({}) },
    };
  },
  renderHTML({ node, HTMLAttributes }) {
    return ['img', mergeAttributes(HTMLAttributes, { class: `photo photo-${node.attrs.size} photo-${node.attrs.position}`, loading: 'lazy' })];
  },
});

export function youtubeEmbed(address: string): string | null {
  const id = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(address)?.[1];
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

/** Keeps the YouTube videos that are already in older posts, and lets staff add new ones. */
export const Video = Node.create({
  name: 'video',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() { return { src: { default: null }, title: { default: 'YouTube video' } }; },
  parseHTML() { return [{ tag: 'iframe[src*="youtube"]' }]; },
  renderHTML({ HTMLAttributes }) {
    return ['iframe', mergeAttributes(HTMLAttributes, { class: 'article-video', width: '640', height: '360', loading: 'lazy', allowfullscreen: 'true' })];
  },
});
