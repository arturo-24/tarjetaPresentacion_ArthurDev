/**
 * Capa ambiental fija: tres orbes de luz difusos sobre el obsidiana,
 * con deriva lenta, y un grano fino encima contra el banding en OLED.
 * Puramente decorativa — invisible para lectores de pantalla.
 */
export function AuroraBackground() {
  return (
    <>
      <div className="aurora" aria-hidden="true">
        <span className="aurora__orb aurora__orb--teal" />
        <span className="aurora__orb aurora__orb--blue" />
        <span className="aurora__orb aurora__orb--cyan" />
      </div>
      <div className="aurora__grain" aria-hidden="true" />
    </>
  );
}
