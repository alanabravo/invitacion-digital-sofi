'use client'

import { useState, useEffect } from 'react'
import Countdown from 'react-countdown'
import Section from './section';

export default function CountdownTimer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Section title='Cuenta regresiva' image="/fondo.png">
        <h2 className="text-2xl mb-6">Faltan</h2>
        <div className="flex gap-4 text-center justify-center">
          <TimeBox label="Días" value={0} />
          <TimeBox label="Horas" value={0} />
          <TimeBox label="Min" value={0} />
          <TimeBox label="Seg" value={0} />
        </div>
      </Section>
    );
  }

  return (
    <Section title='Cuenta regresiva' image="/fondo.png">
      <h2 className="text-2xl mb-6">Faltan</h2>

      <Countdown
        date={new Date('2026-04-18T21:00:00')}
        renderer={({ days, hours, minutes, seconds }) => (
          <div className="flex gap-4 text-center justify-center">
            <TimeBox label="Días" value={days} />
            <TimeBox label="Horas" value={hours} />
            <TimeBox label="Min" value={minutes} />
            <TimeBox label="Seg" value={seconds} />
          </div>
        )}
      />
    </Section>
  )
}

function TimeBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white/5 rounded-xl p-3 min-w-[70px]">
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-xs uppercase opacity-70 mt-1">{label}</p>
    </div>
  )
}