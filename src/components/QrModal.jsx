import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import QRCode from "qrcode";
import { profile } from "../data/profile";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function QrModal({ open, onClose, t }) {
  const [dataUrl, setDataUrl] = useState("");
  const [pageUrl, setPageUrl] = useState("");
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const openerRef = useRef(null);
  const backdropPressRef = useRef(false);
  const titleId = useId();
  const descriptionId = useId();

  useLockBodyScroll(open);

  // Genera el QR localmente (sin servicios externos) con la URL actual.
  useEffect(() => {
    if (!open) return;

    const url = window.location.href;
    setPageUrl(url);

    let active = true;
    QRCode.toDataURL(url, {
      errorCorrectionLevel: "M",
      margin: 2,
      width: 640,
      color: { dark: "#050507", light: "#ffffff" },
    })
      .then((result) => {
        if (active) setDataUrl(result);
      })
      .catch(() => {
        if (active) setDataUrl("");
      });

    return () => {
      active = false;
    };
  }, [open]);

  // Guarda el foco previo, enfoca el modal y lo devuelve al cerrar.
  useEffect(() => {
    if (!open) return undefined;

    openerRef.current = document.activeElement;
    closeRef.current?.focus();

    return () => {
      if (openerRef.current instanceof HTMLElement) openerRef.current.focus();
    };
  }, [open]);

  // Escape cierra; Tab queda atrapado dentro del diálogo.
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const nodes = dialogRef.current?.querySelectorAll(FOCUSABLE);
      if (!nodes?.length) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  const host = pageUrl ? new URL(pageUrl).host : "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm"
      onMouseDown={(event) => {
        backdropPressRef.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        // Cierra sólo si el gesto empieza Y termina en el fondo: así no se
        // cierra al arrastrar desde dentro, ni con el clic que lo abrió.
        if (backdropPressRef.current && event.target === event.currentTarget) {
          onClose();
        }
        backdropPressRef.current = false;
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="relative w-full max-w-[340px] rounded-3xl border border-hairline bg-surface p-6
          shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.qr.close}
          className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full
            text-text-secondary transition-colors duration-200 hover:bg-white/5 hover:text-text-primary"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center">
          <img
            src={profile.photoUrl}
            alt={t.avatarAlt}
            width="48"
            height="48"
            className="h-12 w-12 rounded-full border border-hairline object-cover object-[center_22%]"
          />

          <h2
            id={titleId}
            className="mt-3 font-mono text-base font-bold text-text-primary"
          >
            {t.qr.title}
          </h2>

          <p id={descriptionId} className="mt-1.5 text-[13px] text-text-secondary">
            {t.qr.description}
          </p>

          <div className="mt-5 rounded-2xl bg-white p-3">
            {dataUrl ? (
              <img
                src={dataUrl}
                alt={t.qr.alt}
                width="220"
                height="220"
                className="h-[220px] w-[220px]"
              />
            ) : (
              <div className="flex h-[220px] w-[220px] items-center justify-center text-xs text-slate-500">
                {t.qr.generating}
              </div>
            )}
          </div>

          <p className="mt-4 font-mono text-xs break-all text-text-secondary">{host}</p>
        </div>
      </div>
    </div>
  );
}
