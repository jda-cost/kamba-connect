# Kamba Tour — Frontend MVP

> Descubra Angola. Viva a nossa cultura.

**Kamba Tour** é uma plataforma digital que conecta turistas a **guias turísticos verificados** em Angola. Esta primeira versão (MVP) foca-se exclusivamente na província de **Malanje** e é composta apenas por **frontend**, consumindo **dados mockados em JSON**, e está preparada para futura integração com um backend REST.

---

## Índice

1. [Estrutura do projeto](#1-estrutura-do-projeto)
2. [Páginas](#2-páginas)
3. [Componentes reutilizáveis](#3-componentes-reutilizáveis)
4. [Rotas do Frontend](#4-rotas-do-frontend)
5. [Backend API Contract](#5-backend-api-contract)
6. [Payloads da API](#6-payloads-da-api)
7. [Modelos de Dados](#7-modelos-de-dados)
8. [Dados Mockados](#8-dados-mockados)
9. [Fluxos da Aplicação](#9-fluxos-da-aplicação)
10. [Melhorias Futuras](#10-melhorias-futuras)
11. [Stack & Nota sobre Routing](#stack--nota-sobre-routing)

---

## Stack & Nota sobre Routing

- **React 19 + TypeScript + Vite 7**
- **Tailwind CSS v4** (design tokens em `src/styles.css`)
- **TanStack Router** (file-based) + **TanStack Query** — o template já vem configurado com TanStack Router. Toda a estrutura de páginas, `Link`, `useNavigate`, `useParams` e loaders é equivalente ao React Router DOM, com melhor DX e type-safety. A migração para React Router DOM (se realmente desejada) é trivial: cada `createFileRoute` corresponde a uma `<Route>`.
- **React Hook Form + Zod** para formulários e validação
- **Axios** já instalado e configurado em `src/services/api.ts` para futura integração REST
- **Lucide React** para ícones
- **Sonner** para toasts

Paleta oficial: Saddle Brown `#874F2E`, Dark Walnut `#511E01`, Fern Green `#4D7A57`, Soft Linen `#E7E4DA`.

---

## 1. Estrutura do projeto

```
src/
├── assets/          → imagens/ficheiros estáticos
├── components/      → componentes reutilizáveis (Navbar, GuideCard, ...)
├── contexts/        → React Contexts (AuthContext)
├── hooks/           → custom hooks
├── layouts/         → layouts partilhados (MainLayout)
├── mocks/           → ficheiros JSON com dados fictícios
├── routes/          → páginas (file-based routing)
├── services/        → camada de acesso a dados (mock → futura API)
├── styles/          → (design tokens já em src/styles.css)
├── types/           → tipos TypeScript partilhados
└── utils/           → utilitários genéricos
```

## 2. Páginas

| Página | Ficheiro | Objetivo | Componentes principais |
| --- | --- | --- | --- |
| Home | `routes/index.tsx` | Landing com hero, pesquisa, destaques | Navbar, Footer, GuideCard, AttractionCard, HotelCard |
| Login | `routes/login.tsx` | Autenticação simulada | Form (RHF + Zod) |
| Registo | `routes/register.tsx` | Criação de conta de turista | Form (RHF + Zod) |
| Encontrar Guia | `routes/guides.index.tsx` | Lista + filtros de guias | SearchBar, GuideCard, filtros |
| Perfil do Guia | `routes/guides.$id.tsx` | Detalhe do guia + avaliações | Rating, botão Solicitar |
| Solicitar Guia | `routes/guides.$id.request.tsx` | Formulário de pedido | Form, tela de sucesso |
| Explorar | `routes/explore.tsx` | Malanje em destaque | Mapa placeholder + cartões |
| Pontos Turísticos | `routes/attractions.index.tsx` | Lista de pontos | AttractionCard |
| Ponto Turístico | `routes/attractions.$id.tsx` | Detalhe do local | Galeria, WeatherCard, HotelCard |
| Hotéis | `routes/hotels.index.tsx` | Lista de hotéis | HotelCard |
| Hotel | `routes/hotels.$id.tsx` | Detalhe do hotel | Rating, amenities |
| Painel Turista | `routes/tourist.dashboard.tsx` | Perfil, pedidos, notificações | Cards, tabela |
| Painel Guia | `routes/guide.dashboard.tsx` | Pedidos recebidos, histórico | Cards, tabela |
| Notificações | `routes/notifications.tsx` | Lista de notificações | — |
| Perfil | `routes/profile.tsx` | Perfil do utilizador | — |
| Sobre | `routes/about.tsx` | Missão da plataforma | Features |
| Contacto | `routes/contact.tsx` | Formulário de contacto | Form (RHF + Zod) |

Todas as páginas com dados assíncronos suportam estados: **loading (skeleton)**, **erro**, **vazio**, **sucesso**.

## 3. Componentes reutilizáveis

- **Navbar** (`components/Navbar.tsx`) — cabeçalho com navegação, mobile drawer, estado autenticado.
- **Footer** (`components/Footer.tsx`) — rodapé com links e redes sociais.
- **SearchBar** (`components/SearchBar.tsx`) — input de pesquisa arredondado.
- **GuideCard** (`components/GuideCard.tsx`) — cartão do guia (foto, nome, avaliação, verificação, preço).
- **AttractionCard** (`components/AttractionCard.tsx`) — cartão de ponto turístico.
- **HotelCard** (`components/HotelCard.tsx`) — cartão de hotel.
- **WeatherCard** (`components/WeatherCard.tsx`) — cartão de previsão do tempo.
- **Rating** (`components/Rating.tsx`) — estrela + valor + contagem.
- **Skeleton / CardSkeleton** (`components/Skeleton.tsx`) — placeholders de loading.
- **EmptyState / ErrorState** (`components/States.tsx`) — estados vazio e de erro.
- **MainLayout** (`layouts/MainLayout.tsx`) — Navbar + `<Outlet />` + Footer.

## 4. Rotas do Frontend

```
/                        → Home
/login                   → Entrar
/register                → Criar conta (turista)
/guides                  → Lista de guias (?q=...)
/guides/:id              → Perfil do guia
/guides/:id/request      → Solicitar guia
/guide/dashboard         → Painel do guia
/tourist/dashboard       → Painel do turista
/explore                 → Explorar Malanje
/attractions             → Pontos turísticos
/attractions/:id         → Detalhe do ponto turístico
/hotels                  → Hotéis
/hotels/:id              → Detalhe do hotel
/notifications           → Notificações
/profile                 → Perfil do utilizador
/about                   → Sobre
/contact                 → Contacto
/sitemap.xml             → Sitemap (SEO)
```

## 5. Backend API Contract

Endpoints que o backend REST deverá implementar (Base URL: `VITE_API_URL`).

```
POST   /auth/register
POST   /auth/login
POST   /auth/logout
GET    /auth/me

GET    /guides
GET    /guides/:id
POST   /guides/request
GET    /guides/requests

GET    /attractions
GET    /attractions/:id

GET    /hotels
GET    /hotels/:id

GET    /weather/:location

GET    /notifications
PATCH  /notifications/:id/read

POST   /reviews
GET    /reviews?targetType=&targetId=

GET    /profile
PUT    /profile

GET    /dashboard/tourist
GET    /dashboard/guide

POST   /admin/guides
PUT    /admin/guides/:id
DELETE /admin/guides/:id
```

## 6. Payloads da API

### Autenticação

**POST `/auth/register`**
- Body: `{ "name": "string", "email": "string", "password": "string" }`
- 201: `{ "user": User, "token": "jwt" }`
- 400: `{ "error": "Validação falhou", "fields": {...} }`

**POST `/auth/login`**
- Body: `{ "email": "string", "password": "string" }`
- 200: `{ "user": User, "token": "jwt" }`
- 401: `{ "error": "Credenciais inválidas" }`

**POST `/auth/logout`** → 204

**GET `/auth/me`** → 200: `User` · 401 se sem sessão.

### Guias

**GET `/guides`**
- Query: `q, municipality, language, specialty, minExperience, availability, page, limit`
- 200: `{ "data": Guide[], "total": number, "page": number }`

**GET `/guides/:id`** → 200: `Guide` · 404 se não existir.

**POST `/guides/request`**
- Body: `{ "guideId": "g-1", "date": "2026-08-01", "time": "09:00", "destination": "Kalandula", "notes": "opcional" }`
- 201: `GuideRequest`
- 400 se validação falhar; 404 se guia inexistente.

**GET `/guides/requests`** → 200: `GuideRequest[]` (do turista autenticado ou do guia autenticado).

### Atrações & Hotéis

**GET `/attractions`** → 200: `Attraction[]`
**GET `/attractions/:id`** → 200: `Attraction` · 404 se não existir.
**GET `/hotels`** → 200: `Hotel[]`
**GET `/hotels/:id`** → 200: `Hotel` · 404 se não existir.

### Clima

**GET `/weather/:location`** → 200: `Weather` · 404 se localidade não suportada.

### Notificações

**GET `/notifications`** → 200: `Notification[]`
**PATCH `/notifications/:id/read`** → 204

### Avaliações

**POST `/reviews`**
- Body: `{ "targetType": "guide"|"attraction"|"hotel", "targetId": "id", "rating": 1..5, "comment": "..." }`
- 201: `Review`

**GET `/reviews?targetType=&targetId=`** → 200: `Review[]`

### Perfil

**GET `/profile`** → 200: `User`
**PUT `/profile`** → 200: `User`

### Dashboards

**GET `/dashboard/tourist`** → 200: `{ requests: GuideRequest[], notifications: Notification[], reviews: Review[] }`
**GET `/dashboard/guide`** → 200: `{ pending: GuideRequest[], history: GuideRequest[], notifications: Notification[] }`

### Admin (guias)

**POST `/admin/guides`** → 201: `Guide`
**PUT `/admin/guides/:id`** → 200: `Guide`
**DELETE `/admin/guides/:id`** → 204

### Códigos HTTP usados

- `200 OK`, `201 Created`, `204 No Content`
- `400 Bad Request` (validação), `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `500 Internal Server Error`

## 7. Modelos de Dados

```ts
User          { id, name, email, role: 'tourist'|'guide'|'admin', createdAt }
Tourist       extends User { role: 'tourist' }
Guide         { id, name, age, photo, bio, province, municipality,
                zones: string[], languages: string[], specialties: string[],
                experienceYears, toursCompleted, rating, reviewsCount,
                verified: boolean, availability: 'Disponível'|'Ocupado', pricePerDay }
GuideRequest  { id, touristId, guideId, date, time, destination,
                status: 'pendente'|'confirmado'|'cancelado'|'concluído', createdAt }
Attraction    { id, name, municipality, province, image, gallery[],
                description, history, location:{lat,lng}, category, rating }
Hotel         { id, name, location, image, stars, pricePerNight,
                description, rating, amenities: string[] }
Review        { id, targetType:'guide'|'attraction'|'hotel', targetId,
                author, rating, comment, date }
Notification  { id, userId, title, message, date, read: boolean }
Weather       { location, tempC, condition, humidity, wind,
                forecast: {day, tempC, condition}[] }
Gastronomy    { id, name, image, description }
Culture       { id, title, image, description }
```

Exemplos completos: ver `src/mocks/*.json` e `src/types/index.ts`.

## 8. Dados Mockados

Ficheiros em `src/mocks/`:

| Ficheiro | Conteúdo |
| --- | --- |
| `users.json` | Utilizadores demo |
| `guides.json` | 4 guias verificados de Malanje |
| `guideRequests.json` | Pedidos exemplo (turista → guia) |
| `attractions.json` | Kalandula, Pungo Andongo, Cangandala, Rio Kwanza |
| `hotels.json` | 3 hotéis |
| `reviews.json` | Avaliações de guias/atrações/hotéis |
| `notifications.json` | Notificações para turista e guia |
| `weather.json` | Previsões (Malanje, Kalandula) |
| `gastronomy.json` | Funge, Calulu, Kizaka |
| `culture.json` | Ambundu, Kimbundu, Rainha Nzinga |

Consumidos pela camada `src/services/index.ts`, que **simula chamadas HTTP** com latência. Cada método corresponde 1:1 a um endpoint futuro do backend.

## 9. Fluxos da Aplicação

**Login** → `/login` → form (RHF+Zod) → `AuthContext.login()` → redirecionamento conforme `role` (`/tourist/dashboard` ou `/guide/dashboard`).

**Cadastro** → `/register` → form → `AuthContext.register()` → `/tourist/dashboard`.

**Encontrar Guia** → `/guides` → pesquisa + filtros (município, idioma, especialidade, experiência, disponibilidade) → `GuideCard` → `/guides/:id`.

**Solicitar Guia** → `/guides/:id` → botão "Solicitar Guia" → `/guides/:id/request` → escolher data/hora/destino → `guidesService.createRequest()` → **tela de sucesso**.

**Explorar** → `/explore` → mapa placeholder + secções (Pontos, Hotéis, Gastronomia, Cultura).

**Visualizar Hotel** → `/hotels` → `HotelCard` → `/hotels/:id`.

**Visualizar Ponto Turístico** → `/attractions/:id` → descrição, história, mapa (link para Google Maps), clima, hotéis próximos, avaliações.

**Avaliar** → a partir das páginas de detalhe (endpoint `POST /reviews` documentado; UI de escrita a ligar na integração).

**Notificações** → `/notifications` → lista filtrada pelo utilizador autenticado.

## 10. Melhorias Futuras

- Pagamentos (Multicaixa Express, cartão) para reservar guias e hotéis
- Chat em tempo real entre turista e guia (WebSockets)
- Notificações push / email / SMS
- Painel administrativo funcional (gestão de guias e conteúdos)
- Reservas efetivas de hotéis
- Expansão para múltiplas províncias (Huíla, Namibe, Benguela, ...)
- PWA e modo offline
- Suporte multilíngue (PT, EN, FR)
- Integração com mapas reais (Mapbox / Google Maps)
- Sistema de fidelização e cupões
- Verificação KYC dos guias com documentos oficiais
