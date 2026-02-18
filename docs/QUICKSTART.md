# 🚀 Quick Start Guide (3 Steps)

Get your MVP running in minutes.

## Step 1: Setup

```bash
./scripts/setup.sh
```

This will:
- ✅ Create Python virtual environment
- ✅ Install backend dependencies
- ✅ Install frontend dependencies

**Time**: ~2 minutes

## Step 2: Start Backend

```bash
./scripts/run_backend.sh
```

You'll see:
```
FastAPI Server Starting
📍 API Running at: http://127.0.0.1:5555
📚 Swagger Docs at: http://127.0.0.1:5555/docs
```

**Keep this terminal open** (Press CTRL+C to stop)

## Step 3: Start Frontend

In a **new terminal**, run:

```bash
./scripts/run_frontend.sh
```

You'll see:
```
Vite Development Server Starting
🌐 Frontend Running at: http://localhost:5173
```

**Keep this terminal open** (Press CTRL+C to stop)

---

## 🌐 Access Your App

Once both are running:

| What | URL |
|------|-----|
| **Frontend** | http://localhost:5173 |
| **API Docs** | http://127.0.0.1:5555/docs |
| **OpenAPI Schema** | http://127.0.0.1:5555/openapi.json |

---

## 📚 Next Steps

- **Explore the API**: Visit http://127.0.0.1:5555/docs (Swagger UI)
- **Check the code**: `server/app/` and `interface/src/`
- **Read full guide**: See `docs/README.md`
- **Understand architecture**: See `docs/VISUAL_GUIDE.md`

---

## ❓ Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5555 in use | Change port in `scripts/run_backend.sh` |
| Port 5173 in use | Vite will auto-increment the port |
| Database error | Check `DATABASE_URL` in `server/.env` |
| Node modules error | Run `./scripts/setup.sh` again |

---

**That's it!** Your MVP is running! 🎉
