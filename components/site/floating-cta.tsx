"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { LeadDialog } from "@/components/lead-dialog";

export function FloatingCTA() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 left-6 z-40 hidden sm:block"
        >
          <LeadDialog
            type="Talk to an Advisor"
            title="Talk to an advisor"
            description="Get a free, no-obligation chat with a study-abroad expert who knows the German & Austrian systems inside out."
            trigger={
              <button className="group flex items-center gap-3 rounded-full bg-brand-600 py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-xl shadow-brand-600/40 transition-all hover:bg-brand-700 hover:shadow-brand-600/50">
                <span className="relative flex h-6 w-6 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" />
                  <MessageCircle className="h-5 w-5" />
                </span>
                Talk to an advisor
              </button>
            }
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
