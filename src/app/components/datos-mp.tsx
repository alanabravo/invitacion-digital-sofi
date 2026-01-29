"use client";

import { motion, AnimatePresence } from "framer-motion";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ModalDatos({ isOpen, onClose }: Props) {
  const copiarTexto = (texto: string, nombre: string) => {
    navigator.clipboard.writeText(texto);
    alert(`${nombre} copiado ✓`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
          >
            <div className="bg-gradient-to-br from-gray-800 to-black border border-white/20 rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
              <h3 className="text-2xl font-serif mb-6 text-center">
                Datos para transferencia
              </h3>

              {/* Primer cuenta */}
              <div className="mb-6 pb-6 border-b border-white/10">
                <h4 className="font-semibold mb-4 text-blue-400">
                  Cuenta 1
                </h4>

                <div className="space-y-3">
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm opacity-70 mb-1">Alias</p>
                    <p className="font-semibold">
                      {process.env.NEXT_PUBLIC_ALIAS1}
                    </p>
                    <button
                      onClick={() =>
                        copiarTexto(
                          process.env.NEXT_PUBLIC_ALIAS1 as string,
                          "Alias",
                        )
                      }
                      className="mt-2 text-sm text-blue-400 hover:text-blue-300"
                    >
                      Copiar
                    </button>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm opacity-70 mb-1">CVU</p>
                    <p className="font-semibold break-all">
                      {process.env.NEXT_PUBLIC_CVU1}
                    </p>
                    <button
                      onClick={() =>
                        copiarTexto(
                          process.env.NEXT_PUBLIC_CVU1 as string,
                          "CVU",
                        )
                      }
                      className="mt-2 text-sm text-blue-400 hover:text-blue-300"
                    >
                      Copiar
                    </button>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm opacity-70 mb-1">Titular</p>
                    <p className="font-semibold">
                      {process.env.NEXT_PUBLIC_TITULAR1}
                    </p>
                  </div>
                </div>
              </div>

              {/* Segunda cuenta */}
              <div className="mb-6">
                <h4 className="font-semibold mb-4 text-purple-400">
                  Cuenta 2
                </h4>

                <div className="space-y-3">
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm opacity-70 mb-1">Alias</p>
                    <p className="font-semibold">
                      {process.env.NEXT_PUBLIC_ALIAS2}
                    </p>
                    <button
                      onClick={() =>
                        copiarTexto(
                          process.env.NEXT_PUBLIC_ALIAS2 as string,
                          "Alias",
                        )
                      }
                      className="mt-2 text-sm text-purple-400 hover:text-purple-300"
                    >
                      Copiar
                    </button>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm opacity-70 mb-1">CVU</p>
                    <p className="font-semibold break-all">
                      {process.env.NEXT_PUBLIC_CVU2}
                    </p>
                    <button
                      onClick={() =>
                        copiarTexto(process.env.NEXT_PUBLIC_CVU2 as string, "CVU")
                      }
                      className="mt-2 text-sm text-purple-400 hover:text-purple-300"
                    >
                      Copiar
                    </button>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm opacity-70 mb-1">Titular</p>
                    <p className="font-semibold">
                      {process.env.NEXT_PUBLIC_TITULAR2}
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="mt-4 w-full bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full transition-colors"
              >
                Cerrar
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}