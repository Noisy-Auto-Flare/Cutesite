# 🚀 Deployment Guide - Caddy Setup

This guide explains how to deploy the application with Caddy on `cutesoft.online`.

## 📋 Prerequisites

1. A server with Docker and Docker Compose installed
2. Domain `cutesoft.online` pointing to your server's IP address
3. Ports 80 and 443 open in your firewall

## 🌐 DNS Configuration

Before starting, ensure your domain DNS is configured:

1. **A Record**: Point `cutesoft.online` to your server's IP address
   ```
   Type: A
   Name: @ (or cutesoft.online)
   Value: YOUR_SERVER_IP
   TTL: 3600 (or default)
   ```

2. **Optional - CNAME for www**: Create a CNAME record for www subdomain
   ```
   Type: CNAME
   Name: www
   Value: cutesoft.online
   TTL: 3600
   ```

   Or use the A record that Caddyfile already handles.

## 🐳 Docker Deployment Steps

1. **Clone/Navigate to project directory**
   ```bash
   cd /path/to/cutesite
   ```

2. **Ensure Docker and Docker Compose are installed**
   ```bash
   docker --version
   docker-compose --version
   ```

3. **Start the services**
   ```bash
   docker-compose up -d
   ```

4. **Check logs to verify everything is running**
   ```bash
   # Check all services
   docker-compose logs -f
   
   # Check Caddy specifically
   docker-compose logs -f caddy
   
   # Check application
   docker-compose logs -f cutesite
   ```

5. **Verify Caddy obtained SSL certificate**
   Look for messages like:
   ```
   caddy | [INFO] Certificate obtained successfully
   ```

## 🔍 Troubleshooting

### Caddy can't obtain SSL certificate

**Possible causes:**
- DNS hasn't propagated yet (can take up to 48 hours, usually minutes)
- Domain doesn't point to server IP
- Port 80 is blocked

**Solutions:**
1. Verify DNS: `dig cutesoft.online` or `nslookup cutesoft.online`
2. Check port 80 is accessible: `curl -I http://your-server-ip`
3. Check firewall rules

### Application not accessible

1. **Check if containers are running:**
   ```bash
   docker-compose ps
   ```

2. **Check application health:**
   ```bash
   curl http://localhost:3000/api/health
   ```
   (from inside the Docker network, or test the endpoint directly)

3. **Check Caddy configuration:**
   ```bash
   docker-compose exec caddy caddy validate --config /etc/caddy/Caddyfile
   ```

### View Caddy logs

```bash
# Real-time logs
docker-compose logs -f caddy

# Last 100 lines
docker-compose logs --tail=100 caddy

# Access logs (if volume mounted)
tail -f ./logs/access.log
```

## 🔄 Updating the Application

1. **Pull latest changes** (if using git)
   ```bash
   git pull
   ```

2. **Rebuild and restart**
   ```bash
   docker-compose up -d --build
   ```

3. **Or restart specific service**
   ```bash
   docker-compose restart cutesite
   ```

## 📊 Monitoring

### Health Checks

Both services have health checks:
- **Application**: `http://cutesite:3000/api/health`
- **Caddy**: Automatic upstream health checking

### Logs Location

- Caddy logs: `./logs/access.log` (JSON format)
- Application logs: `docker-compose logs cutesite`

## 🔐 Security Notes

- SSL certificates are automatically renewed by Caddy
- Caddy data is persisted in Docker volumes
- Database is persisted in `./data/` directory
- Security headers are configured in Caddyfile

## 🛑 Stopping the Application

```bash
# Stop services (keeps data)
docker-compose stop

# Stop and remove containers (keeps volumes/data)
docker-compose down

# Stop and remove everything including volumes (⚠️ deletes database)
docker-compose down -v
```

## 📝 Backup

To backup your database:

```bash
# Database is stored in ./data/images.db
cp ./data/images.db ./backups/images-$(date +%Y%m%d).db
```

## 🌟 Production Tips

1. **Set up log rotation** for Caddy logs
2. **Monitor disk space** for database growth
3. **Set up automated backups** for the database
4. **Use a reverse proxy** in front of Docker if needed (already using Caddy)
5. **Configure firewall** to only allow ports 80, 443, and SSH

