# TechStore - Deployment Guide

## 🚀 Local Development

### Prerequisites
- Node.js v14+
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/CodeAlpha_TechStore.git
cd CodeAlpha_TechStore
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Start the backend:
```bash
npm start
```

4. Open frontend in browser:
```
file:///path/to/CodeAlpha_TechStore/frontend/index.html
```

Or use a local server:
```bash
# Python 3
python -m http.server 8000

# Then visit: http://localhost:8000/frontend/
```

## 🌐 Production Deployment

### Option 1: Heroku (Backend)

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
```bash
heroku config:set NODE_ENV=production
```
5. Deploy:
```bash
git push heroku main
```

### Option 2: AWS (Backend)

1. Create EC2 instance (Ubuntu)
2. SSH into instance
3. Install Node.js:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```
4. Clone repository:
```bash
git clone https://github.com/YOUR_USERNAME/CodeAlpha_TechStore.git
cd CodeAlpha_TechStore/backend
npm install
```
5. Use PM2 for process management:
```bash
npm install -g pm2
pm2 start server.js --name "techstore"
pm2 startup
pm2 save
```
6. Configure Nginx as reverse proxy
7. Set up SSL with Let's Encrypt

### Option 3: DigitalOcean (Backend)

1. Create Droplet (Ubuntu 20.04)
2. SSH into droplet
3. Follow AWS steps above
4. Use App Platform for easier deployment

### Option 4: Vercel (Frontend)

1. Push code to GitHub
2. Go to https://vercel.com
3. Import project
4. Set environment variables:
```
REACT_APP_API_URL=https://your-backend-url.com/api
```
5. Deploy

### Option 5: Netlify (Frontend)

1. Push code to GitHub
2. Go to https://netlify.com
3. Connect GitHub repository
4. Set build command: (leave empty for static files)
5. Set publish directory: `frontend`
6. Deploy

## 🔐 Security Checklist

- [ ] Use HTTPS/SSL certificates
- [ ] Set strong environment variables
- [ ] Enable CORS only for your domain
- [ ] Use secure session store (Redis)
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Use CSRF protection
- [ ] Keep dependencies updated
- [ ] Enable security headers
- [ ] Set up monitoring and logging

## 📊 Environment Variables

Create `.env` file in backend:

```
NODE_ENV=production
PORT=3000
DATABASE_URL=./data/db.sqlite
SESSION_SECRET=your-secret-key-here
CORS_ORIGIN=https://your-frontend-url.com
```

## 🗄️ Database

### SQLite (Current)
- Good for: Small to medium projects
- File-based, no setup needed
- Backup: Copy `db.sqlite` file

### PostgreSQL (Recommended for Production)
1. Install PostgreSQL
2. Create database
3. Update connection string
4. Run migrations

### MongoDB (Alternative)
1. Create MongoDB Atlas account
2. Update connection string
3. Modify schema for MongoDB

## 📈 Performance Optimization

1. **Enable Caching**:
   - Add Redis for session storage
   - Cache product listings
   - Cache user profiles

2. **Database Optimization**:
   - Add indexes on frequently queried columns
   - Use connection pooling
   - Optimize queries

3. **Frontend Optimization**:
   - Minify CSS and JavaScript
   - Compress images
   - Use CDN for static assets
   - Enable gzip compression

4. **Backend Optimization**:
   - Use clustering
   - Implement pagination
   - Add request compression
   - Use async/await properly

## 📝 Monitoring & Logging

### Recommended Tools
- **Monitoring**: New Relic, DataDog, Sentry
- **Logging**: Winston, Morgan, Bunyan
- **Analytics**: Google Analytics, Mixpanel

### Setup Example (Winston):
```javascript
const winston = require('winston');
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd backend && npm install
      - run: cd backend && npm test
      - run: npm run deploy
```

## 🆘 Troubleshooting

### Backend won't start
- Check Node.js version
- Verify all dependencies installed
- Check port availability
- Review error logs

### Database connection fails
- Verify database file exists
- Check file permissions
- Review connection string

### CORS errors
- Update CORS_ORIGIN in .env
- Check frontend URL
- Verify credentials: 'include' in fetch

## 📞 Support

For deployment issues:
1. Check logs
2. Review error messages
3. Consult documentation
4. Ask on Stack Overflow
5. Create GitHub issue

## ✨ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Environment variables configured
- [ ] Database set up
- [ ] SSL certificate installed
- [ ] CORS configured
- [ ] Monitoring enabled
- [ ] Backups configured
- [ ] Domain configured
- [ ] Testing completed
- [ ] Documentation updated

Good luck with your deployment! 🚀

