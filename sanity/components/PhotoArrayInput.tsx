'use client';

import { UploadIcon } from '@sanity/icons/Upload';
import { Button } from '@sanity/ui';
import { useToast } from '@sanity/ui/toast';
import { type ChangeEvent, useRef, useState } from 'react';
import { type ArrayOfObjectsInputProps, insert, setIfMissing, useClient } from 'sanity';
import { apiVersion } from '../env';

const PARALLEL_UPLOADS = 3;

/** The normal photo list plus an "Upload photos" button that accepts many files at once. */
export default function PhotoArrayInput(props: ArrayOfObjectsInputProps) {
  const { onChange, readOnly, renderDefault } = props;
  const client = useClient({ apiVersion });
  const toast = useToast();
  const fileInput = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);

  const uploadAll = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = ''; // Lets the same files be picked again after a failure.
    if (files.length === 0) return;

    setProgress({ done: 0, total: files.length });
    const failed: string[] = [];
    const queue = [...files];

    const worker = async () => {
      for (let file = queue.shift(); file; file = queue.shift()) {
        try {
          const asset = await client.assets.upload('image', file, { filename: file.name });
          // Add each photo as soon as it is ready, so finished ones survive if the page is closed.
          onChange([
            setIfMissing([]),
            insert(
              [
                {
                  _type: 'image',
                  _key: crypto.randomUUID().replace(/-/g, '').slice(0, 12),
                  asset: { _type: 'reference', _ref: asset._id },
                },
              ],
              'after',
              [-1],
            ),
          ]);
        } catch (error) {
          console.error('[studio] Photo upload failed:', file.name, error);
          failed.push(file.name);
        }
        setProgress((current) => current && { ...current, done: current.done + 1 });
      }
    };
    await Promise.all(Array.from({ length: PARALLEL_UPLOADS }, worker));

    setProgress(null);
    const added = files.length - failed.length;
    if (added > 0) {
      toast.push({
        status: 'success',
        title: `${added} ${added === 1 ? 'photo' : 'photos'} added`,
        description: 'Click Publish to save them to the website.',
      });
    }
    if (failed.length > 0) {
      toast.push({
        status: 'error',
        closable: true,
        duration: 15000,
        title: `${failed.length} ${failed.length === 1 ? 'photo' : 'photos'} could not be uploaded`,
        description: failed.join(', '),
      });
    }
  };

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <input ref={fileInput} type="file" accept="image/*" multiple hidden onChange={uploadAll} />
      <Button
        icon={UploadIcon}
        text={
          progress
            ? `Uploading ${Math.min(progress.done + 1, progress.total)} of ${progress.total}…`
            : 'Upload photos (select as many as you like)'
        }
        tone="primary"
        disabled={readOnly || progress !== null}
        onClick={() => fileInput.current?.click()}
      />
      {renderDefault(props)}
    </div>
  );
}
