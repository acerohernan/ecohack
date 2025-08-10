import { motion } from "motion/react";
import { animationProps } from "@/utils/transitions";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/login");
    }, 5000);
  }, [navigate]);

  return (
    <div className="h-full w-full bg-bg-primary min-h-dvh relative">
      <div className="min-h-dvh flex items-center justify-center flex-col text-white relative z-10">
        <motion.img {...animationProps} src="/logo.svg" className="w-[58px]" />
        <motion.h1 {...animationProps} className="font-black text-2xl mt-2.5">
          ECO-HACK
        </motion.h1>
        <motion.span {...animationProps} className="text-xs font-light mt-1 mb-30">
          cuidar el mundo es divertido
        </motion.span>
      </div>
      <motion.img {...animationProps} src="/splash-graphics.svg" className="w-full h-auto absolute bottom-0" />
    </div>
  );
}
