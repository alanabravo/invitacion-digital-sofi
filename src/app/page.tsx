"use client";

import { useState } from "react";
import ModalDatos from "./components/datos-mp";
import MusicPlayer from "./components/music-player";
import Section from "./components/section";
import CountdownTimer from "./components/countdown";
import { Rouge_Script } from "next/font/google";

const pinyon = Rouge_Script({
  subsets: ["latin"],
  weight: "400",
});

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="w-full min-h-screen bg-black text-white flex flex-col items-center overflow-x-hidden">
      {/* Música */}
      <MusicPlayer />

      {/* Principal */}
      <Section image="/fondo.png">
        <h1 className="text-4xl font-serif">XV</h1>
        <h2 className={`${pinyon.className} text-6xl mt-4`}>Sofia</h2>

        <div className="mt-6 border-t border-white/30 pt-4 text-sm">
          <p>SÁBADO</p>
          <p className="text-5xl my-1">18</p>
          <p>ABRIL · 21:00 HS</p>
        </div>
      </Section>

      <Section image="/image1.jpeg" />

      {/* Frase */}
      <Section image="/fondo.png">
        <div className="space-y-4 max-w-[270px]">
          <p>
            Los momentos más esperados se sueñan, se imaginan, se construyen...
          </p>

          <p className="font-light">
            Y hoy, que el día ha llegado, lo más importante es que{" "}
            <span className="font-semibold">estés a mi lado</span>.
          </p>

          <p className="italic text-xl mt-6 font-serif">
            Te invito a festejar mis 15 años
          </p>
        </div>
      </Section>

      <CountdownTimer />

      {/* Ubicación */}
      <Section title="Ubicación" image="/fondo.png">
        <div className="space-y-4 max-w-[270px]">
          <p>Salón de Eventos Saiti</p>
          <p className="opacity-70">Roque Sáenz Peña 2140</p>

          <a
            href={process.env.NEXT_PUBLIC_ADDRESS}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block bg-white/10 px-6 py-2 rounded-full hover:bg-white/20 transition-colors"
          >
            Ver en Google Maps
          </a>
        </div>
      </Section>

      {/* Carpeta compartida */}
      <Section image="/fondo-silver.png">
        <div
          className="space-y-4 max-w-[320px] mx-auto
                  bg-black/55 backdrop-blur-md
                  px-6 py-6 rounded-2xl text-white"
        >
          <p className="opacity-90 leading-relaxed">
            Creamos una carpeta para que puedas subir fotos y videos de la
            fiesta
          </p>

          <a
            href={process.env.NEXT_PUBLIC_DRIVE}
            className="inline-block bg-white/15 hover:bg-white/25
                 transition px-6 py-3 rounded-full font-medium"
            target="_blank"
          >
            Compartinos tus fotos aquí
          </a>
        </div>
      </Section>

      {/* Regalo */}
      <Section image="/fondo.png">
        <div className="space-y-4 max-w-[270px]">
          <p>
            Tu presencia es el mejor regalo, pero si deseas obsequiar algo
            más...
          </p>

          <button
            onClick={() => setModalOpen(true)}
            className="mt-4 bg-white/10 px-6 py-2 rounded-full hover:bg-white/20 transition-colors"
          >
            Mis datos
          </button>
        </div>
      </Section>

      {/* Confirmación */}
      <Section title="Confirmar asistencia" image="/fondo.png">
        <div className="space-y-4 max-w-[270px]">
          <p className="opacity-70">
            Por favor confirmá tu asistencia. Tenés tiempo hasta el 25/03/2026
          </p>

          <a
            href={process.env.NEXT_PUBLIC_PHONE}
            className="inline-block bg-white/10 px-6 py-3 rounded-full"
            target="_blank"
          >
            Confirmar por WhatsApp
          </a>
        </div>
      </Section>

      <Section image="/image2.jpeg" />

      <footer className="py-10 text-xs opacity-40">
        Diseñado por Alana Bravo | +5492954447268
      </footer>

      {/* Datos pago */}
      <ModalDatos isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
