# Chefsito Orchestrator

Entorno de desarrollo local para coordinar los repos `chefsito-assistant` y
`chefsito-web` con PostgreSQL, Redis y MinIO. Este Compose crea sus propios
volúmenes y servicios; no usa ni modifica los contenedores que ya tengas
corriendo en la máquina.

## Requisitos y estructura

- Docker Engine y Docker Compose v2.
- Los tres repositorios como directorios hermanos:

```text
chefsito/
├── chefsito-assistant/
├── chefsito-web/
└── chefsito-orchestrator/
```

Clona los otros repos junto a este si todavía no están allí. El orquestador no
incluye copias del código de esos repositorios.

## Arranque

Desde este directorio:

```sh
cp .env.example .env
docker compose up --build
```

La primera ejecución crea PostgreSQL con la base `chefsito-db-dev`, aplica las
migraciones automáticamente e inicia el worker y el scheduler de Celery. El
backend crea el bucket `chefsito` cuando se sube el primer archivo. La web queda
en <http://localhost:5174> y la API en
<http://localhost:8001> (documentación: <http://localhost:8001/api/docs>).
Desde otra máquina de la red, usa la IP del host:
`http://<IP_DEL_HOST>:5174` para la web y `http://<IP_DEL_HOST>:8001` para la
API.

El proxy de Vite dirige `/api` al servicio `assistant`; la configuración de
proxy del repositorio web no se modifica. Los puertos de PostgreSQL, Redis y
MinIO quedan solo dentro de la red de Compose. Los puertos web/API usan 5174 y
8001 para no chocar con la instancia Chefsito preexistente en 5173 y 8000.

## Operaciones

```sh
docker compose ps
docker compose logs -f assistant web
docker compose down       # detiene servicios; conserva datos
# Para borrar también las bases/archivos de este entorno:
docker compose down -v
```

`down -v` elimina permanentemente los datos de PostgreSQL y MinIO de este
entorno. No lo ejecutes si quieres conservarlos.

## Configuración y seguridad

`.env.example` contiene valores solo para desarrollo local. Copia a `.env`, que
está ignorado por Git, y cambia las credenciales antes de exponer servicios en
una red. No uses estos valores por defecto en producción. `LLM_PROVIDER=mock`
permite iniciar sin API key; añade `LLM_API_KEY` para configurar un proveedor.

Las dependencias usan imágenes públicas: PostgreSQL y Redis de Docker Hub,
MinIO de Chainguard y Node.js de Docker Hub.
