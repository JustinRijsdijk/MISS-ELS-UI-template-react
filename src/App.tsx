import type { CSSProperties } from "react";
import { horn, setSiren, toggleHighBeam, toggleStage } from "./els";
import { useEls } from "./useEls";

export const App = () => {
  const { vehicle, canControl, panelOpen, settings } = useEls();

  // nothing outside an ELS vehicle, or when the server hides the HUD
  if (!vehicle || (!settings.showHud && !panelOpen)) return null;

  // the mouse only reaches the theme while the control panel is open
  const interactive = panelOpen && canControl;

  return (
    <div
      className={`hud pos-${settings.position}${interactive ? " interactive" : ""}`}
      style={{ "--scale": settings.scale } as CSSProperties}
    >
      <div className="row">
        {vehicle.stages.map((stage) => (
          <button
            key={stage.number}
            className={stage.isEmergency ? "emergency" : undefined}
            aria-pressed={stage.on}
            disabled={!interactive}
            onClick={() => toggleStage(stage.number)}
          >
            {stage.key && <kbd>{stage.key}</kbd>}
            {stage.name}
          </button>
        ))}
      </div>

      <div className="row">
        {[0, ...vehicle.sirens].map((tone) => (
          <button
            key={tone}
            aria-pressed={vehicle.siren === tone}
            disabled={!interactive}
            onClick={() => setSiren(tone)}
          >
            {tone === 0 ? "Siren off" : `Tone ${tone}`}
          </button>
        ))}
      </div>

      <div className="row">
        <button
          aria-pressed={vehicle.highBeam}
          disabled={!interactive}
          onClick={toggleHighBeam}
        >
          High beams
        </button>
        {vehicle.hornAllowed && (
          <button
            aria-pressed={vehicle.horn}
            disabled={!interactive}
            onPointerDown={() => horn(true)}
            onPointerUp={() => horn(false)}
            onPointerLeave={() => vehicle.horn && horn(false)}
          >
            Horn
          </button>
        )}
      </div>
    </div>
  );
};
