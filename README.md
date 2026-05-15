
# 🏆 Sistema de Gestión Deportiva "Campeonato"

Una plataforma web integral y profesional diseñada para automatizar la organización de torneos de fútbol, desde la gestión de inscripciones hasta el seguimiento en vivo de partidos y estadísticas globales.

![Demo](https://res.cloudinary.com/dbcx5laqj/image/upload/v1715810000/placeholder_banner.png)

## 🚀 Características Principales

### 🛠️ Panel de Administración (Gestión Total)
- **Torneos:** Creación y edición de campeonatos (Liga, Eliminatorias, Grupos).
- **Equipos y Jugadores:** Registro centralizado con perfiles detallados.
- **Fixture Automático:** Generación de calendarios de encuentros con un solo clic.
- **Rosters:** Control estricto de las plantillas de jugadores por torneo.

### ⚽ Seguimiento de Partidos (Minuto a Minuto)
- **Timeline Profesional:** Registro de eventos en tiempo real (Goles, Tarjetas Amarillas/Rojas, Cambios).
- **Gestión de Alineaciones:** Marcado de titulares y suplentes para cada encuentro.
- **Estadísticas Técnicas:** Control de posesión, remates, córners y más.

### 📊 Experiencia del Usuario (Frontend Premium)
- **Dashboard en Tiempo Real:** Página principal con "Resultados Recientes" y "Próximos Partidos".
- **Tablas de Posiciones Automáticas:** Cálculo instantáneo de puntos, goles y diferencia.
- **Tabla de Goleadores:** Seguimiento de los máximos anotadores del torneo.
- **Perfiles Dinámicos:** Historial completo de cada jugador y equipo.

## 🛠️ Stack Tecnológico

**Backend:**
- [NestJS](https://nestjs.com/) - Framework de Node.js para aplicaciones escalables.
- [TypeORM](https://typeorm.io/) - ORM para la gestión de la base de datos.
- [PostgreSQL](https://www.postgresql.org/) - Base de datos relacional potente.
- [JWT](https://jwt.io/) & [Bcrypt](https://github.com/kelektiv/node.bcrypt.js) - Seguridad y encriptación.

**Frontend:**
- [Astro](https://astro.build/) - Framework moderno para sitios web ultra rápidos.
- [Tailwind CSS](https://tailwindcss.com/) - Estilizado moderno y responsivo.
- [Lucide Icons](https://lucide.dev/) - Iconografía minimalista.

**Multimedia:**
- [Cloudinary](https://cloudinary.com/) - Gestión de imágenes en la nube (Logos y Fotos).

## 📂 Estructura del Proyecto

```text
├── backend-nest/    # API RESTful y lógica de negocio
└── frontend-astro/   # Interfaz de usuario y dashboard público
```

## ⚙️ Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/carlosenriquesalva19-gif/Gesti-n_Deportivos..git
cd Gesti-n_Deportivos
```

### 2. Configurar el Backend
```bash
cd backend-nest
npm install
# Configurar el archivo .env con tus credenciales de DB y Cloudinary
npm run start:dev
```

### 3. Configurar el Frontend
```bash
cd ../frontend-astro
npm install
npm run dev
```

## 👤 Autor
- **Carlos Enrique Salva** - *Desarrollo y Visión* - [GitHub](https://github.com/carlosenriquesalva19-gif)

## 📄 Licencia
Este proyecto está bajo la Licencia MIT.
