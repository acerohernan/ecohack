import { Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import { AnimatePresence, motion } from "motion/react";
import SplashPage from "./pages/splash-page";
import LoginPage from "./pages/auth/login-page";
import HomePage from "./pages/home-page";

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

function App() {
  const location = useLocation();

  return (
    <Suspense fallback={null}>
      <div className="app-container">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                >
                  <SplashPage />
                </motion.div>
              }
            />
            <Route
              path="/login"
              element={
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                >
                  <LoginPage />
                </motion.div>
              }
            />
            <Route
              path="/home"
              element={
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                >
                  <HomePage />
                </motion.div>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>
    </Suspense>
  );
}

export default App;
