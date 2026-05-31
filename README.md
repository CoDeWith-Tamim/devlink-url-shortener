# 🔗 DevLink — URL Shortener

A production-grade URL Shortener built with a 4-container Docker Compose architecture.

## 🏗️ Architecture

| Service    | Technology      | Role                    |
|------------|-----------------|-------------------------|
| Nginx      | nginx:alpine    | Reverse Proxy (Port 80) |
| API        | Node.js Express | REST API (Port 3000)    |
| Database   | PostgreSQL 15   | Persistent Storage      |
| Cache      | Redis 7         | URL Cache               |

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/CoDeWith-Tamim/devlink-url-shortener.git
cd devlink-url-shortener

# Setup environment
cp .env.example .env

# Run all containers
docker compose up --build -d
```

## 📡 API Endpoints

| Method | Endpoint         | Description        |
|--------|------------------|--------------------|
| POST   | /shorten         | Create short URL   |
| GET    | /:code           | Redirect to URL    |
| GET    | /stats/:code     | View click stats   |

## 💡 Usage

```bash
# Shorten a URL
curl -X POST http://localhost/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://github.com/CoDeWith-Tamim"}'

# Response
{"shortUrl":"http://localhost/x7k2ab","shortCode":"x7k2ab"}

# View analytics
curl http://localhost/stats/x7k2ab
```

## 🛠️ Tech Stack

- **Docker Compose** — Multi-container orchestration
- **Nginx** — Reverse proxy & load balancing
- **Node.js + Express** — REST API
- **PostgreSQL** — Persistent URL storage
- **Redis** — High-speed URL caching

## 📁 Project Structure

devlink-url-shortener/
├── docker-compose.yml
├── nginx/
│   └── nginx.conf
├── app/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── index.js
│       ├── routes.js
│       └── db.js
└── README.md


## 👨‍💻 Author

**Tawhidur Rahman Tamim**
- GitHub: [@CoDeWith-Tamim](https://github.com/CoDeWith-Tamim)
- LinkedIn: [Connect with me](https://linkedin.com/in/your-profile)
