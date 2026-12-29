import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { EditorContent, useEditor, useEditorState, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TextStyleKit } from '@tiptap/extension-text-style';
import TextAlign from '@tiptap/extension-text-align';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import { TableKit } from '@tiptap/extension-table';
import { Placeholder } from '@tiptap/extensions';
import { AlignCenter, AlignJustify, AlignLeft, AlignRight, Baseline, Bold, Highlighter, ImagePlus, Indent, Italic, Link as LinkIcon, List, ListOrdered, Minus, Outdent, Quote, Redo2, RemoveFormatting, Strikethrough, Subscript as SubscriptIcon, Superscript as SuperscriptIcon, Table, Underline, Undo2, Video as VideoIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { articleProse } from '@/lib/article-prose';
import { uploadPhoto } from './api';
import { Photo, Video, youtubeEmbed } from './nodes';

const sizes = ['12', '14', '16', '18', '20', '24', '28', '32', '40', '48'];
const fonts = [['Georgia, serif', 'Georgia'], ['"Times New Roman", serif', 'Times New Roman'], ['Arial, sans-serif', 'Arial'], ['Poppins, sans-serif', 'Poppins']];
const textColors = [['#423242', 'Plum'], ['#72553a', 'Bronze'], ['#8c1c2b', 'Red'], ['#1f4e79', 'Blue'], ['#2f5d3a', 'Green'], ['#666666', 'Grey']];
const highlights = [['#fff1a8', 'Yellow'], ['#f6d9dc', 'Rose'], ['#d8ead9', 'Green'], ['#d9e6f2', 'Blue']];
const trimEnd = (html: string) => html.replace(/(?:<p><\/p>)+$/, '');

/** Text copied from Word or a web page keeps bold, lists, links and headings, but not its own fonts, sizes and colors. */
function cleanPaste(html: string) {
  if (html.includes('data-pm-slice')) return html; // copied from this editor
  const page = new DOMParser().parseFromString(html, 'text/html');
  page.querySelectorAll<HTMLElement>('[style]').forEach(element => {
    for (const name of ['font-family', 'font-size', 'color', 'background', 'background-color']) element.style.removeProperty(name);
  });
  page.querySelectorAll('img').forEach(image => { if (!/^(https:\/\/|\/(?!\/))/.test(image.getAttribute('src') || '')) image.remove(); });
  return page.body.innerHTML;
}

function linkAddress(value: string) {
  const address = value.trim();
  if (/^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(address)) return address;
  if (/^[^\s@/:]+@[^\s@/:]+\.[^\s@/:]+$/.test(address)) return 'mailto:' + address;
  return /^[^\s:]+\.[^\s:]+$/.test(address) ? 'https://' + address : null;
}

function Tool({ icon: Icon, label, active, disabled, onClick }: { icon: ComponentType; label: string; active?: boolean; disabled?: boolean; onClick: () => void }) {
  return <button type="button" className="tool" title={label} aria-label={label} aria-pressed={active} disabled={disabled} onMouseDown={event => event.preventDefault()} onClick={onClick}><Icon /></button>;
}

function ColorMenu({ icon: Icon, label, colors, none, value, onPick, onClosed }: { icon: ComponentType; label: string; colors: string[][]; none: string; value?: string; onPick: (color: string | null) => void; onClosed: () => void }) {
  const [open, setOpen] = useState(false);
  const pick = (color: string | null) => { onPick(color); setOpen(false); };
  return <Popover open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild><button type="button" className="tool" title={label} aria-label={label}><Icon /><i style={{ background: value || 'transparent' }} /></button></PopoverTrigger>
    <PopoverContent className="color-menu" align="start" onCloseAutoFocus={event => { event.preventDefault(); onClosed(); }}>
      {colors.map(([color, name]) => <button key={color} type="button" title={name} aria-label={name} style={{ background: color }} onClick={() => pick(color)} />)}
      <Button variant="outline" size="sm" onClick={() => pick(null)}>{none}</Button>
    </PopoverContent>
  </Popover>;
}

const readState = ({ editor }: { editor: Editor | null }) => {
  if (!editor) return null;
  const text = editor.getAttributes('textStyle');
  const heading = [1, 2, 3, 4, 5, 6].find(level => editor.isActive('heading', { level }));
  return {
    block: heading ? String(heading) : 'p',
    size: text.fontSize as string | undefined, font: text.fontFamily as string | undefined, color: text.color as string | undefined, highlight: text.backgroundColor as string | undefined,
    bold: editor.isActive('bold'), italic: editor.isActive('italic'), underline: editor.isActive('underline'), strike: editor.isActive('strike'), sub: editor.isActive('subscript'), sup: editor.isActive('superscript'),
    align: ['center', 'right', 'justify'].find(value => editor.isActive({ textAlign: value })) || 'left',
    bullets: editor.isActive('bulletList'), numbers: editor.isActive('orderedList'), quote: editor.isActive('blockquote'), link: editor.isActive('link'), table: editor.isActive('table'),
    canIndent: editor.can().sinkListItem('listItem'), canOutdent: editor.can().liftListItem('listItem'), canUndo: editor.can().undo(), canRedo: editor.can().redo(),
    photo: editor.isActive('image') ? editor.getAttributes('image') as { alt: string; size: string; position: string } : null,
  };
};

type Props = { id: string; label: string; value: string; placeholder: string; disabled?: boolean; onChange: (html: string) => void; onMessage: (message: string) => void; onUploading: (uploading: boolean) => void };

/** Mount with a `key` for the document being edited: `value` is only read when the editor opens. */
export default function RichTextEditor({ id, label, value, placeholder, disabled, onChange, onMessage, onUploading }: Props) {
  const callbacks = useRef({ onChange, onMessage, onUploading });
  callbacks.current = { onChange, onMessage, onUploading };
  const lastHtml = useRef<string | null>(null);
  const instance = useRef<Editor | null>(null);
  const photoInput = useRef<HTMLInputElement>(null);
  const replacing = useRef(false);
  const [panel, setPanel] = useState<'link' | 'video' | null>(null), [address, setAddress] = useState('');

  const addPhotos = async (files: File[], at?: number) => {
    const target = instance.current;
    if (!target || !files.length) return;
    callbacks.current.onUploading(true);
    callbacks.current.onMessage(files.length > 1 ? 'Adding photos…' : 'Adding photo…');
    try {
      for (const file of files) {
        const src = await uploadPhoto(file);
        if (target.isDestroyed) return;
        if (replacing.current) target.chain().focus().updateAttributes('image', { src, alt: '' }).run();
        else if (at !== undefined) target.chain().focus().insertContentAt(Math.min(at, target.state.doc.content.size), { type: 'image', attrs: { src } }).run();
        else target.chain().focus().insertContent({ type: 'image', attrs: { src } }).run();
      }
      callbacks.current.onMessage('Photo added. Click it to change its size, position, or description.');
    } catch (error) { callbacks.current.onMessage((error as Error).message); } finally { replacing.current = false; callbacks.current.onUploading(false); }
  };
  const photoFiles = (data: DataTransfer | null) => [...(data?.files || [])].filter(file => file.type.startsWith('image/'));

  const editor = useEditor({
    immediatelyRender: true, // this component only ever runs in the browser
    extensions: [
      StarterKit.configure({ link: { openOnClick: false, autolink: false, defaultProtocol: 'https', HTMLAttributes: { target: null, rel: null } } }),
      TextStyleKit, TextAlign.configure({ types: ['heading', 'paragraph'] }), Subscript, Superscript, TableKit, Photo, Video,
      Placeholder.configure({ placeholder }),
    ],
    content: value,
    editorProps: {
      // Keeps the line being typed clear of the bars that stay at the top of the screen.
      scrollThreshold: { top: 260, bottom: 40, left: 0, right: 0 }, scrollMargin: { top: 270, bottom: 60, left: 0, right: 0 },
      attributes: { id, role: 'textbox', 'aria-multiline': 'true', 'aria-label': label, class: articleProse },
      transformPastedHTML: cleanPaste,
      handlePaste: (_view, event) => {
        const files = photoFiles(event.clipboardData);
        if (!files.length || event.clipboardData?.getData('text/html')) return false;
        void addPhotos(files); return true;
      },
      handleDrop: (view, event, _slice, moved) => {
        const files = photoFiles(event.dataTransfer);
        if (moved || !files.length) return false;
        event.preventDefault();
        void addPhotos(files, view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos); return true;
      },
    },
    onCreate: ({ editor }) => { instance.current = editor; lastHtml.current = trimEnd(editor.getHTML()); },
    onUpdate: ({ editor }) => {
      const html = trimEnd(editor.getHTML());
      if (html !== lastHtml.current) { lastHtml.current = html; callbacks.current.onChange(html); }
    },
  });
  useEffect(() => { editor?.setEditable(!disabled, false); }, [editor, disabled]);
  const state = useEditorState({ editor, selector: readState });
  if (!editor || !state) return <p className="editor-help">Opening the editor…</p>;

  const run = () => editor.chain().focus();
  const openPanel = (next: 'link' | 'video') => { setAddress(next === 'link' ? editor.getAttributes('link').href || '' : ''); setPanel(panel === next ? null : next); };
  const applyPanel = () => {
    if (panel === 'video') {
      const src = youtubeEmbed(address);
      if (!src) { onMessage('Paste the address of a YouTube video.'); return; }
      run().insertContent({ type: 'video', attrs: { src } }).run();
    } else {
      const href = linkAddress(address);
      if (!href) { onMessage('Enter a web address, an email address, or a page on this website such as /contact.'); return; }
      if (editor.state.selection.empty && !state.link) run().insertContent({ type: 'text', text: address.trim(), marks: [{ type: 'link', attrs: { href } }] }).run();
      else {
        // Leaves the cursor after the link, so the next key does not replace the linked words.
        run().extendMarkRange('link').setLink({ href }).run();
        editor.commands.setTextSelection(editor.state.selection.to);
      }
    }
    onMessage(''); setPanel(null);
  };
  const row = (name: string, children: ReactNode) => <div className="tool-context" role="group" aria-label={name}>{children}</div>;

  return <div className="rich-text">
    <fieldset className="toolbar" disabled={disabled} aria-label="Text formatting">
      <div className="toolbar-row">
        <select aria-label="Paragraph style" value={state.block} onChange={event => { const level = Number(event.target.value) as 2 | 3 | 4; if (level) run().setHeading({ level }).run(); else run().setParagraph().run(); }}>
          <option value="p">Normal text</option><option value="2">Heading</option><option value="3">Subheading</option><option value="4">Small heading</option>
          {['1', '5', '6'].includes(state.block) && <option value={state.block}>Heading {state.block}</option>}
        </select>
        <select aria-label="Font" value={state.font || ''} onChange={event => event.target.value ? run().setFontFamily(event.target.value).run() : run().unsetFontFamily().run()}>
          <option value="">Website font</option>{fonts.map(([font, name]) => <option key={font} value={font}>{name}</option>)}
          {state.font && !fonts.some(([font]) => font === state.font) && <option value={state.font}>Other font</option>}
        </select>
        <select aria-label="Font size" value={state.size || ''} onChange={event => event.target.value ? run().setFontSize(event.target.value).run() : run().unsetFontSize().run()}>
          <option value="">Auto size</option>{sizes.map(size => <option key={size} value={size + 'px'}>{size}</option>)}
          {state.size && !sizes.includes(state.size.replace('px', '')) && <option value={state.size}>{state.size}</option>}
        </select>
        <span className="tool-group">
          <Tool icon={Bold} label="Bold" active={state.bold} onClick={() => run().toggleBold().run()} />
          <Tool icon={Italic} label="Italic" active={state.italic} onClick={() => run().toggleItalic().run()} />
          <Tool icon={Underline} label="Underline" active={state.underline} onClick={() => run().toggleUnderline().run()} />
          <Tool icon={Strikethrough} label="Strikethrough" active={state.strike} onClick={() => run().toggleStrike().run()} />
          <ColorMenu onClosed={() => editor.commands.focus()} icon={Baseline} label="Text color" colors={textColors} none="Standard color" value={state.color} onPick={color => color ? run().setColor(color).run() : run().unsetColor().run()} />
          <ColorMenu onClosed={() => editor.commands.focus()} icon={Highlighter} label="Highlight" colors={highlights} none="No highlight" value={state.highlight} onPick={color => color ? run().setBackgroundColor(color).run() : run().unsetBackgroundColor().run()} />
        </span>
        <span className="tool-group">
          <Tool icon={Undo2} label="Undo" disabled={!state.canUndo} onClick={() => run().undo().run()} />
          <Tool icon={Redo2} label="Redo" disabled={!state.canRedo} onClick={() => run().redo().run()} />
        </span>
      </div>
      <div className="toolbar-row">
        <span className="tool-group">
          <Tool icon={AlignLeft} label="Align left" active={state.align === 'left'} onClick={() => run().unsetTextAlign().run()} />
          <Tool icon={AlignCenter} label="Center" active={state.align === 'center'} onClick={() => run().setTextAlign('center').run()} />
          <Tool icon={AlignRight} label="Align right" active={state.align === 'right'} onClick={() => run().setTextAlign('right').run()} />
          <Tool icon={AlignJustify} label="Justify" active={state.align === 'justify'} onClick={() => run().setTextAlign('justify').run()} />
        </span>
        <span className="tool-group">
          <Tool icon={List} label="Bulleted list" active={state.bullets} onClick={() => run().toggleBulletList().run()} />
          <Tool icon={ListOrdered} label="Numbered list" active={state.numbers} onClick={() => run().toggleOrderedList().run()} />
          <Tool icon={Outdent} label="Move list item out" disabled={!state.canOutdent} onClick={() => run().liftListItem('listItem').run()} />
          <Tool icon={Indent} label="Move list item in" disabled={!state.canIndent} onClick={() => run().sinkListItem('listItem').run()} />
          <Tool icon={Quote} label="Quotation" active={state.quote} onClick={() => run().toggleBlockquote().run()} />
        </span>
        <span className="tool-group">
          <Tool icon={SuperscriptIcon} label="Superscript" active={state.sup} onClick={() => run().unsetSubscript().toggleSuperscript().run()} />
          <Tool icon={SubscriptIcon} label="Subscript" active={state.sub} onClick={() => run().unsetSuperscript().toggleSubscript().run()} />
          <Tool icon={Minus} label="Dividing line" onClick={() => run().setHorizontalRule().run()} />
          <Tool icon={RemoveFormatting} label="Clear formatting" onClick={() => run().unsetAllMarks().clearNodes().unsetTextAlign().run()} />
        </span>
        <span className="tool-group tool-words">
          <button type="button" className="tool" aria-pressed={state.link} onMouseDown={event => event.preventDefault()} onClick={() => openPanel('link')}><LinkIcon />Link</button>
          <button type="button" className="tool" onMouseDown={event => event.preventDefault()} onClick={() => { replacing.current = false; photoInput.current?.click(); }}><ImagePlus />Photo</button>
          <button type="button" className="tool" onMouseDown={event => event.preventDefault()} onClick={() => openPanel('video')}><VideoIcon />Video</button>
          <button type="button" className="tool" disabled={state.table} onMouseDown={event => event.preventDefault()} onClick={() => run().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}><Table />Table</button>
        </span>
      </div>
      {panel && row(panel === 'link' ? 'Link' : 'Video', <>
        <Input autoFocus aria-label={panel === 'link' ? 'Link address' : 'YouTube address'} placeholder={panel === 'link' ? 'Web address, email, or a page such as /contact' : 'YouTube address'} value={address} onChange={event => setAddress(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); applyPanel(); } if (event.key === 'Escape') setPanel(null); }} />
        <Button size="sm" disabled={!address.trim()} onClick={applyPanel}>{panel === 'link' ? 'Apply link' : 'Add video'}</Button>
        {panel === 'link' && state.link && <Button size="sm" variant="outline" onClick={() => { run().extendMarkRange('link').unsetLink().run(); setPanel(null); }}>Remove link</Button>}
        <Button size="sm" variant="outline" onClick={() => setPanel(null)}>Cancel</Button>
      </>)}
      {state.photo && row('Selected photo', <>
        <select aria-label="Photo size" value={state.photo.size} onChange={event => editor.commands.updateAttributes('image', { size: event.target.value })}><option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option><option value="full">Full width</option></select>
        <select aria-label="Photo position" value={state.photo.position} onChange={event => editor.commands.updateAttributes('image', { position: event.target.value })}><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select>
        <Input aria-label="Photo description" placeholder="Describe the photo for people who cannot see it" value={state.photo.alt || ''} onChange={event => editor.commands.updateAttributes('image', { alt: event.target.value })} />
        <Button size="sm" variant="outline" onClick={() => { replacing.current = true; photoInput.current?.click(); }}>Change photo</Button>
        <Button size="sm" variant="outline" onClick={() => run().deleteSelection().run()}>Remove</Button>
      </>)}
      {state.table && row('Table', <>
        <Button size="sm" variant="outline" onClick={() => run().addRowAfter().run()}>Add row</Button><Button size="sm" variant="outline" onClick={() => run().addColumnAfter().run()}>Add column</Button>
        <Button size="sm" variant="outline" onClick={() => run().deleteRow().run()}>Delete row</Button><Button size="sm" variant="outline" onClick={() => run().deleteColumn().run()}>Delete column</Button><Button size="sm" variant="outline" onClick={() => run().deleteTable().run()}>Delete table</Button>
      </>)}
    </fieldset>
    <input ref={photoInput} type="file" hidden accept="image/*" multiple aria-label="Add photos to the text" onChange={event => { const files = [...(event.target.files || [])]; event.target.value = ''; void addPhotos(replacing.current ? files.slice(0, 1) : files); }} />
    <EditorContent editor={editor} />
  </div>;
}
