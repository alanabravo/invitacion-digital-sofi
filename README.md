# 🎉 Invitación Digital XV años - Sofia

Invitación web elegante y moderna para celebración de XV años, desarrollada con Next.js y Tailwind CSS.

## 🌟 Características

- Diseño elegante con animaciones fluidas
- Reproductor de música integrado
- Contador regresivo hasta el evento
- Modal con datos bancarios para regalos
- Completamente responsive
- Fuente personalizada Rouge Script

## 🚀 Tecnologías

- **Next.js 14+** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **Google Fonts** - Tipografía

## 📦 Instalación

```bash
# Clonar el repositorio
git clone [tu-repositorio]

# Instalar dependencias
npm install
# o
yarn install
# o
pnpm install

# Ejecutar en desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Configuración

Crear un archivo `.env.local` en la raíz del proyecto con las siguientes variables:

```env
# Datos de contacto
NEXT_PUBLIC_PHONE=https://wa.me/5491234567890

# Ubicación del evento
NEXT_PUBLIC_ADDRESS=https://maps.google.com/?q=direccion-del-salon

# Cuenta bancaria 1
NEXT_PUBLIC_ALIAS1=tu.alias.mp
NEXT_PUBLIC_CVU1=0000000000000000000000
NEXT_PUBLIC_TITULAR1=Nombre Completo

# Cuenta bancaria 2
NEXT_PUBLIC_ALIAS2=otro.alias.mp
NEXT_PUBLIC_CVU2=0000000000000000000000
NEXT_PUBLIC_TITULAR2=Otro Nombre
```

## 📁 Estructura del Proyecto

```
├── app/
│   ├── components/
│   │   ├── countdown.tsx      # Contador regresivo
│   │   ├── datos-mp.tsx       # Modal con datos bancarios
│   │   ├── music-player.tsx   # Reproductor de música
│   │   └── section.tsx        # Componente de sección reutilizable
│   ├── page.tsx               # Página principal
│   └── layout.tsx             # Layout base
├── public/
│   ├── fondo.png              # Imagen de fondo
│   ├── image1.jpeg            # Imagen decorativa 1
│   └── image2.jpeg            # Imagen decorativa 2
└── README.md
```

## Personalización

### Cambiar colores
Editar las clases de Tailwind en los componentes o agregar colores personalizados en `tailwind.config.ts`

### Cambiar fuentes
Modificar la importación en `page.tsx`:
```typescript
import { Rouge_Script } from "next/font/google";
```

## Scripts Disponibles

```bash
npm run dev      # Desarrollo
```

## Licencia

Este proyecto fue creado para uso personal.

---

Hecho con amor para Sofia