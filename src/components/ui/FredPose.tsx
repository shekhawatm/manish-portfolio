import Image from "next/image";
import { fred } from "@/content";

/** Pixel sizes of each 3D pose in public/fred (all 360px tall). */
const WIDTHS = { brief: 301, email: 201, hips: 214, laptop: 264, notes: 243, phone: 222, tasks: 188 } as const;
export type Pose = keyof typeof WIDTHS;

/**
 * One of Fred's 3D poses on a soft violet glow, with a shadow at his feet.
 * He floats gently, and lifts and tilts on hover. Still when reduced motion is on.
 */
export function FredPose({ pose, className = "", priority = false }: { pose: Pose; className?: string; priority?: boolean }) {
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
        className="fred-pose relative h-auto w-full"
      />
    </div>
  );
}
