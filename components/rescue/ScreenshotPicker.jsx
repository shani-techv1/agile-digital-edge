"use client";

import { useEffect, useMemo } from "react";
import { ImagePlus, X } from "lucide-react";
import { MAX_SCREENSHOTS, MAX_SCREENSHOT_BYTES, SCREENSHOT_TYPES } from "../../data/rescue/options";
import { ErrorText } from "./fields";

export default function ScreenshotPicker({ files, onChange, error, onError }) {
  const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);
  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  function add({ target }) {
    const picked = [...target.files];
    target.value = "";
    const usable = picked.filter((file) => SCREENSHOT_TYPES.includes(file.type) && file.size <= MAX_SCREENSHOT_BYTES);
    const next = [...files, ...usable];
    onChange(next.slice(0, MAX_SCREENSHOTS));
    if (usable.length < picked.length) onError("Screenshots must be PNG, JPEG or WebP images of 5 MB or less.");
    else if (next.length > MAX_SCREENSHOTS) onError(`You can add up to ${MAX_SCREENSHOTS} screenshots.`);
    else onError("");
  }

  return (
    <div className="mt-7">
      <p id="rescue-screenshots-label" className="font-medium text-white">
        Screenshots <span className="font-normal text-gray-300">(optional)</span>
      </p>
      <p id="rescue-screenshots-hint" className="mt-2 text-sm leading-relaxed text-gray-300">
        Up to {MAX_SCREENSHOTS} PNG, JPEG or WebP images, 5 MB each. Crop out private details first. Only our team can open them.
      </p>
      {files.length ? (
        <ul className="mt-4 flex flex-wrap gap-4">
          {files.map((file, index) => (
            <li key={previews[index]} className="relative">
              {/* A local preview, so there is nothing for next/image to optimise. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previews[index]} alt={`Screenshot ${index + 1}: ${file.name}`} className="h-24 w-32 rounded-lg border border-white/20 object-cover" />
              <button
                type="button"
                onClick={() => {
                  onChange(files.filter((item) => item !== file));
                  onError("");
                }}
                aria-label={`Remove ${file.name}`}
                className="absolute -right-3 -top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X aria-hidden="true" size={15} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {files.length < MAX_SCREENSHOTS ? (
        <label className="mt-4 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-dashed border-white/40 px-5 py-3 font-medium text-white hover:border-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary">
          <ImagePlus aria-hidden="true" size={19} />
          {files.length ? "Add another screenshot" : "Add screenshots"}
          <input
            type="file"
            name="screenshots"
            multiple
            accept={SCREENSHOT_TYPES.join(",")}
            onChange={add}
            aria-describedby="rescue-screenshots-hint"
            className="sr-only"
          />
        </label>
      ) : null}
      <div aria-live="polite">
        <ErrorText id="rescue-screenshots-error">{error}</ErrorText>
      </div>
    </div>
  );
}
