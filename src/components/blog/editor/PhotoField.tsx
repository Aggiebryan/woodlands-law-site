import { useRef, useState } from 'react';
import { ImagePlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { uploadPhoto } from './api';

export type Media = { source_url: string; alt_text?: string };
type Props = { id: string; label: string; help: string; photo?: Media; onChange: (photo: Media | null) => void; onMessage: (message: string) => void; onUploading: (uploading: boolean) => void };

export default function PhotoField({ id, label, help, photo, onChange, onMessage, onUploading }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const upload = async (file?: File) => {
    if (!file) return;
    onUploading(true); onMessage('Adding photo…');
    try { onChange({ source_url: await uploadPhoto(file), alt_text: '' }); onMessage('Photo added. Save to keep it.'); } catch (error) { onMessage((error as Error).message); } finally { onUploading(false); }
  };
  return <div className={'photo-field' + (over ? ' is-over' : '')} role="group" aria-label={label} onDragOver={event => { event.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={event => { event.preventDefault(); setOver(false); void upload(event.dataTransfer.files[0]); }}>
    <input ref={input} id={id} type="file" hidden accept="image/*" onChange={event => { void upload(event.target.files?.[0]); event.target.value = ''; }} />
    {photo ? <>
      <img src={photo.source_url} alt={photo.alt_text || ''} />
      <div><label htmlFor={id + '-alt'}>{label} description</label><Input id={id + '-alt'} placeholder="Describe the photo for people who cannot see it" value={photo.alt_text || ''} onChange={event => onChange({ ...photo, alt_text: event.target.value })} />
        <div className="editor-buttons"><Button size="sm" variant="outline" onClick={() => input.current?.click()}>Change photo</Button><Button size="sm" variant="outline" onClick={() => onChange(null)}>Remove photo</Button></div></div>
    </> : <><Button variant="outline" onClick={() => input.current?.click()}><ImagePlus />Add {label.toLowerCase()}</Button><p className="editor-help">{help}</p></>}
  </div>;
}
