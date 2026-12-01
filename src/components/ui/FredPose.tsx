import Image from "next/image";
import { fred } from "@/content";

/** Pixel sizes of each 3D pose in public/fred (all 360px tall). */
const WIDTHS = { brief: 301, cal: 282, call: 285, capture: 264, email: 201, hips: 214, laptop: 264, notes: 243, phone: 222, rec: 235, tasks: 188 } as const;
export type Pose = keyof typeof WIDTHS;

/**
 * One of Fred's 3D poses on a soft violet glow, with a shadow at his feet.
 * He floats gently, and lifts and tilts on hover. Still when reduced motion is on.
 */
export function FredPose({
  pose,
  className = "",
  priority = false,
  fit = "width",
  emoji,
}: {
  pose: Pose;
  className?: string;
  priority?: boolean;
  /** "height": the stage sets the height and Fred keeps his shape inside it. */
  fit?: "width" | "height";
  /** A small emoji badge at his shoulder that names the mood. */
  emoji?: string;
}) {
  return (
    <div className={`fred-stage relative mx-auto ${className}`}>
      <span className="fred-halo" aria-hidden="true" />
      <span className="fred-shadow" aria-hidden="true" />
      <Image
        src={`/fred/pose-${pose}.webp`}
        alt={fred.poses[pose]}
        width={WIDTHS[pose]}
        height={360}
        priority={priority}
        className={`fred-pose relative ${fit === "height" ? "mx-auto h-full w-auto" : "h-auto w-full"}`}
      />
      {emoji && (
        <span key={emoji} className="fred-badge" aria-hidden="true">
          {emoji}
        </span>
      )}
    </div>
  );
}
