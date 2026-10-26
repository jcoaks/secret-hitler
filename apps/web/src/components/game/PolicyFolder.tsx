import type { Policy } from '@sh/engine';
import { motion } from 'motion/react';
import { art } from '../../lib/assets';
import { POLICY_NAME } from '../../lib/text';

/*
 * The folder art comes in three pieces drawn on one canvas, with the spine at its middle: the
 * inside (right half, with the tab), the cover's front (right half) and the cover's back (left
 * half). Turning the cover 180° around the spine opens the folder to the left.
 */
const SPINE = 297.5 / 419; // spine from the left edge, in folder heights
const COVER_WIDTH = 595 / 419;

/** The original's reveal: a closed folder slides aside and opens on the enacted policy. */
export function PolicyFolder({ policy, className = '' }: { policy: Policy; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Política ${POLICY_NAME[policy]}`}
      className={`relative [perspective:1200px] ${className}`}
      style={{ aspectRatio: `${COVER_WIDTH}` }}
    >
      {/* Closed, only the right half is drawn: shift it to the middle, then back as it opens. */}
      <motion.div
        initial={{ x: '-25%' }}
        animate={{ x: '0%' }}
        transition={{ delay: 0.5, duration: 0.5, ease: 'easeInOut' }}
        className="absolute inset-0"
      >
        <img src={art.folder.back} alt="" className="absolute top-0 left-0 h-full max-w-none" />
        <img
          src={art.policy[policy]}
          alt=""
          className="absolute top-[7%] h-[86%] rounded-[4%]"
          style={{ left: `${(SPINE / COVER_WIDTH) * 100 + 3}%` }}
        />
        <motion.div
          initial={{ rotateY: 0 }}
          animate={{ rotateY: -180 }}
          transition={{ delay: 0.9, duration: 1, ease: 'easeInOut' }}
          className="absolute inset-0 [transform-style:preserve-3d]"
        >
          <img
            src={art.folder.coverFront}
            alt=""
            className="absolute inset-0 h-full w-full [backface-visibility:hidden]"
          />
          <img
            src={art.folder.coverBack}
            alt=""
            className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
