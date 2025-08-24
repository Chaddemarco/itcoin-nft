# Email Capture System Deployment Guide

This guide provides instructions for deploying the email capture system to your server at 69.197.134.217.

## Prerequisites

- SSH access to the server
- Node.js (v14 or higher) installed on the server
- MongoDB installed or accessible
- Caddy web server already configured
- Domain (nft.itcoincto.io) already set up with DNS pointing to your server

## Deployment Steps

### 1. Check if MongoDB is Installed

First, check if MongoDB is already installed on your server:

```bash
mongod --version
```

If not installed, you can install it (on Ubuntu/Debian):

```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create a list file for MongoDB
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu $(lsb_release -cs)/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update package list
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB service
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod
```

### 2. Transfer the Application to the Server

Use SCP or another method to transfer the application files to your server:

```bash
# From your local machine
scp -r email-capture-system user@69.197.134.217:/path/to/deployment/directory
```

### 3. Install Dependencies

Navigate to the application directory on the server and install dependencies:

```bash
cd /path/to/deployment/directory/email-capture-system
npm install --production
```

### 4. Configure Environment Variables

Update the `.env` file with production settings:

```bash
# Edit the .env file
nano .env
```

Update the following values:

```
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/email_capture
CORS_ORIGIN=https://nft.itcoincto.io
```

### 5. Install PM2 for Process Management

PM2 is a process manager for Node.js applications that keeps your application running:

```bash
# Install PM2 globally
npm install -g pm2

# Start the application with PM2
pm2 start server.js --name "email-capture"

# Configure PM2 to start on system boot
pm2 startup
pm2 save
```

### 6. Update Caddy Configuration

Integrate the provided Caddy configuration example into your existing Caddyfile:

```bash
# Edit your Caddyfile
sudo nano /etc/caddy/Caddyfile
```

Add or update the configuration for nft.itcoincto.io based on the provided `caddy-config-example` file.

After updating the Caddyfile, reload Caddy:

```bash
sudo systemctl reload caddy
```

### 7. Create MongoDB Database and User (Optional but Recommended)

For better security, create a dedicated MongoDB user for the application:

```bash
# Connect to MongoDB
mongosh

# Create a new database
use email_capture

# Create a user with read/write permissions
db.createUser({
  user: "email_app_user",
  pwd: "strong_password_here",
  roles: [{ role: "readWrite", db: "email_capture" }]
})

# Exit MongoDB shell
exit
```

Then update your `.env` file with the new connection string:

```
MONGODB_URI=mongodb://email_app_user:strong_password_here@localhost:27017/email_capture
```

### 8. Set Up Firewall Rules

Ensure your firewall allows traffic on the necessary ports:

```bash
# Allow HTTP and HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# If using UFW, enable it
sudo ufw enable
```

### 9. Test the Deployment

Test that your application is working correctly:

```bash
# Check the application logs
pm2 logs email-capture

# Test the health endpoint
curl http://localhost:3000/health
```

Visit https://nft.itcoincto.io and test the email subscription form.

## Monitoring and Maintenance

### Monitor the Application

```bash
# View application status
pm2 status

# Monitor CPU and memory usage
pm2 monit

# View logs
pm2 logs email-capture
```

### Backup MongoDB Data

Set up regular backups of your MongoDB database:

```bash
# Create a backup directory
mkdir -p /path/to/mongodb/backups

# Create a backup script
echo '#!/bin/bash
BACKUP_DIR="/path/to/mongodb/backups"
DATE=$(date +"%Y%m%d-%H%M%S")
mongodump --db email_capture --out "$BACKUP_DIR/backup-$DATE"
find $BACKUP_DIR -type d -mtime +7 -exec rm -rf {} \;' > /path/to/backup-script.sh

# Make the script executable
chmod +x /path/to/backup-script.sh

# Add to crontab to run daily
(crontab -l 2>/dev/null; echo "0 2 * * * /path/to/backup-script.sh") | crontab -
```

### Security Best Practices

1. **Keep Software Updated**:
   ```bash
   # Update Node.js packages
   npm audit fix
   
   # Update system packages
   sudo apt update && sudo apt upgrade
   ```

2. **Monitor Logs for Suspicious Activity**:
   ```bash
   # Check application logs
   pm2 logs email-capture
   
   # Check MongoDB logs
   sudo journalctl -u mongod
   ```

3. **Regularly Rotate Secrets**:
   - Update the JWT_SECRET in the .env file periodically
   - Update MongoDB user passwords

## Troubleshooting

### Application Won't Start

Check the logs for errors:
```bash
pm2 logs email-capture
```

### MongoDB Connection Issues

Verify MongoDB is running:
```bash
sudo systemctl status mongod
```

Check MongoDB logs:
```bash
sudo journalctl -u mongod
```

### Caddy Configuration Issues

Check Caddy logs:
```bash
sudo journalctl -u caddy
```

Test Caddy configuration:
```bash
sudo caddy validate --config /etc/caddy/Caddyfile
```

## Additional Resources

- [PM2 Documentation](https://pm2.keymetrics.io/docs/usage/quick-start/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Caddy Documentation](https://caddyserver.com/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
