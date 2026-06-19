# Simulador SQL

Este es un proyecto full-stack diseñado para simular o evaluar consultas SQL. La arquitectura se basa en tres componentes principales (Frontend, Backend y Base de Datos) que se ejecutan como contenedores de Docker mediante Docker Compose.

## 🚀 Tecnologías

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Base de Datos:** Microsoft SQL Server 2022
- **Infraestructura:** Docker y Docker Compose

## 📁 Estructura del Proyecto

- `frontend/`: Contiene el código de la aplicación cliente (React).
- `api/`: Contiene el código del servidor backend (Express + mssql).
- `db/`: Contiene scripts de inicialización (`init.sql`) que configuran y pueblan la base de datos (llamada `SimulacroDB`) en el primer arranque.
- `docker-compose.yml`: Archivo de orquestación para levantar y conectar todos los servicios fácilmente.

## 🛠️ Requisitos Previos

- [Docker](https://www.docker.com/products/docker-desktop) instalado y en ejecución en tu máquina (Docker Desktop).

## ⚙️ Cómo iniciar el proyecto

1. Asegúrate de tener Docker iniciado en tu máquina.
2. Abre una terminal (o PowerShell) en la carpeta raíz del proyecto (`simulador-sql`).
3. Ejecuta el siguiente comando para construir las imágenes y levantar los contenedores en segundo plano:

   ```bash
   docker compose up -d --build
   ```

4. Una vez que los contenedores estén levantados, los servicios estarán disponibles en:
   - **Frontend:** [http://localhost:5175](http://localhost:5175)
   - **API Backend:** [http://localhost:3005](http://localhost:3005)
   - **SQL Server:** Accesible en `localhost:14333` (Usuario: `sa`, Contraseña: `SuperSecretPassword123!`)

> **Nota sobre el arranque inicial:** La base de datos puede tardar unos segundos extra la primera vez que se crea el contenedor, ya que debe ejecutar el script `init.sql`.

### Detener los servicios

Para detener y eliminar los contenedores (sin perder los scripts, pero sí los datos si no configuraste volúmenes persistentes de DB), ejecuta:

```bash
docker compose down
```

## 🐛 Solución de Problemas Comunes

- **El frontend no carga o el puerto no responde:** 
  Asegúrate de que en el archivo `frontend/vite.config.js` esté configurada la opción `server: { host: true }`. Esto permite que Vite escuche en todas las interfaces de red (0.0.0.0) del contenedor Docker, de modo que el host (tu máquina) pueda acceder a través del puerto mapeado (5175). *(Nota: Esto ya fue solucionado y debería funcionar correctamente).*
