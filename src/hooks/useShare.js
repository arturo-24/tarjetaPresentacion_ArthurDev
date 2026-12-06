import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Compartir con navigator.share y fallback a portapapeles.
 * Devuelve `shared` para mostrar feedback temporal ("Enlace copiado").
 */
export function useShare({ title, text }) {
  const [shared, setShared] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const flagShared = useCallback(() => {
    setShared(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setShared(false), 2200);
  }, []);

  const share = useCallback(async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        // El usuario canceló la hoja de compartir: no es un error que reportar.
        if (error?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      flagShared();
    } catch {
      // Último recurso para navegadores sin Clipboard API o sin permisos.
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
      flagShared();
    }
  }, [flagShared, text, title]);

  return { share, shared };
}
