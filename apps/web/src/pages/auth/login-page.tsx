import { animationSecondProps } from "@/utils/transitions";
import { motion } from "motion/react";

export default function LoginPage() {
  return (
    <div className="min-h-dvh flex flex-col">
      <motion.div
        className="!w-[375px] h-[360px] rounded-b-lg bg-[url(./login-banner.png)] bg-center"
        {...animationSecondProps}
      />
      <div className="p-6 flex flex-col items-center">
        <motion.img {...animationSecondProps} src="/logo-green.svg" className="w-[58px]" />
        <motion.h1 {...animationSecondProps} className="font-black text-2xl mt-1 text-bg-primary">
          ECO-HACK
        </motion.h1>
        <div className="mt-14 urbanist w-full grid gap-4">
          <motion.button
            {...animationSecondProps}
            className="w-full bg-bg-dark text-white py-4 cursor-pointer rounded-md"
          >
            Iniciar sesión
          </motion.button>
          <motion.button
            {...animationSecondProps}
            className="w-full bg-white text-bg-dark border-bg-dark border py-4 cursor-pointer rounded-md"
          >
            Registrarse
          </motion.button>
        </div>
        <motion.span {...animationSecondProps} className="text-bg-primary underline urbanist mt-10">
          Continuar como invitado
        </motion.span>
      </div>
    </div>
  );
}
