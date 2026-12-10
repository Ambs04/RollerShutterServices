import { useEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import LoadingPage from "../Common Components/LoadingPage";

export default function Layout() {
  const isInitialMount = useRef(true);
  const [showInitialLoader, setShowInitialLoader] = useState(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      // Optional: hide after a timer, or let LoadingPage dismiss itself
      const timer = setTimeout(() => setShowInitialLoader(false), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      {showInitialLoader && (
        <LoadingPage onComplete={() => setShowInitialLoader(false)} />
      )}
      <Outlet />
    </>
  );
}
