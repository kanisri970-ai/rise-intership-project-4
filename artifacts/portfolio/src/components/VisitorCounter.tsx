import { useEffect } from "react";
import { useGetVisitorCount, useTrackVisit } from "@workspace/api-client-react";
import { Eye, Users } from "lucide-react";
import { motion } from "framer-motion";

export function VisitorCounter() {
  const { data, refetch } = useGetVisitorCount();
  const trackVisit = useTrackVisit();

  useEffect(() => {
    // Track visit once per session using sessionStorage
    const tracked = sessionStorage.getItem("visit_tracked");
    if (!tracked) {
      trackVisit.mutate(
        { data: {} },
        {
          onSuccess: () => {
            sessionStorage.setItem("visit_tracked", "1");
            refetch();
          },
        }
      );
    }
  }, []);

  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="flex items-center gap-6 mt-6 pt-6 border-t border-gray-200 dark:border-gray-800"
    >
      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
        <Users size={14} className="text-blue-500" />
        <span>
          <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-total-visitors">
            {data.total.toLocaleString()}
          </span>{" "}
          total visitors
        </span>
      </div>
      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
        <Eye size={14} className="text-purple-500" />
        <span>
          <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-today-visitors">
            {data.today.toLocaleString()}
          </span>{" "}
          today
        </span>
      </div>
    </motion.div>
  );
}
