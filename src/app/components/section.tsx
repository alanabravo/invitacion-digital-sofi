import { motion } from "framer-motion";
import Image from "next/image";

type Props = {
  image: string;
  children?: React.ReactNode;
  title?: string;
};

export default function Section({ children, title, image }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md my-10 px-6 m-auto"
    >
      <div className="relative rounded-3xl overflow-hidden border border-white/10 min-h-[500px]">
        {/* Background image */}
        <Image
          src={image}
          alt="Background"
          priority
          className="object-cover opacity-80"
          fill
        />

        {/* Content */}
        <div className="relative z-10 p-6 text-center text-white flex flex-col items-center justify-center min-h-[500px]">
          {title && <h3 className="text-xl font-serif mb-4">{title}</h3>}
          {children}
        </div>
      </div>
    </motion.section>
  );
}
