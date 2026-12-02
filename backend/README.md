# DriveMax Backend

API Node.js (Express) + Prisma + PostgreSQL.

## Prérequis

- Node.js 20+
- PostgreSQL en cours d'exécution (service local `postgresql-x64-17`)

## Installation

```bash
cd backend
npm install
```

## Configuration

Copier `.env.example` en `.env` et renseigner le mot de passe PostgreSQL :

```
DATABASE_URL="postgresql://postgres:VOTRE_MOT_DE_PASSE@localhost:5432/drivemax?schema=public"
```

## Créer la base de données

Via psql (une seule fois) :

```sql
CREATE DATABASE drivemax;
```

## Initialiser le schéma et les données

```bash
npm run db:push     # crée les tables
npm run db:seed     # insère les 30 véhicules
```

## Lancer le serveur

```bash
npm run dev    # mode watch (rechargement auto)
npm start      # production
```

API disponible sur `http://localhost:4000`.

## Endpoints

| Méthode | Route | Description |
|---|---|---|
| GET | `/api/health` | Vérification de l'API |
| GET | `/api/cars` | Liste des véhicules (filtres : `search`, `brand`, `maxPrice`, `sort`) |
| GET | `/api/cars/brands/list` | Marques uniques |
| GET | `/api/cars/:id` | Détail d'un véhicule |
| POST | `/api/enquiries` | Créer une demande (name, phone, email, message, carId?) |
| GET | `/api/enquiries` | Lister les demandes |
| PATCH | `/api/enquiries/:id` | Mettre à jour le statut (new/contacted/closed) |

## Outils

```bash
npm run db:studio   # interface graphique Prisma Studio
```
