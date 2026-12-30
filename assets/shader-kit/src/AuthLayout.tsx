import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocation, Outlet } from "react-router-dom";
import { AuthField } from "./shaders/AuthField";

/**
 * Shared by /login /signup /verify-email /forgot-password /reset-password /invite/:token.
 * Mount it ONCE as a layout route so the right pane (and its WebGL context) survives navigation.
 * Only the left column swaps. Keep your existing form markup and styling inside <Outlet />.
 * (No react-router? Replace useLocation().pathname with whatever your router gives you, and Outlet with children.)
 */
export function AuthLayout({ caption }: { caption?: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div className="grid min-h-dvh grid-cols-1 min-[900px]:grid-cols-2">
      <div className="flex items-center justify-center p-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={pathname} className="w-full max-w-sm"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.18 } }} exit={{ opacity: 0, transition: { duration: 0.12 } }}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right pane: hidden under 900px, so no shader runs on phones */}
      <aside className="relative isolate hidden overflow-hidden bg-[var(--lx-app)] min-[900px]:block">
        <AuthField />
        {caption && (
          <motion.div className="absolute left-8 top-8 z-10 max-w-xs"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.18 }}>
            {caption}
          </motion.div>
        )}
      </aside>
    </div>
  );
}
