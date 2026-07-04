# Deployment to Production on AWS

## Objective

Deploy the House Price Prediction application to an AWS EC2 instance using:

- FastAPI backend
- Nginx
- AWS EC2

---

# 1. Launch EC2 Instance

Create an Ubuntu EC2 instance.

Recommended:

- Ubuntu 22.04 LTS
- t2.micro

Security Group:

Allow:

- SSH (22)
- HTTP (80)
- HTTPS (443)

---

# 2. Connect to EC2

```bash
ssh -i key.pem ubuntu@PUBLIC_IP
```

---

# 3. Update Server

```bash
sudo apt update
sudo apt upgrade -y
```

---

# 4. Install Python

```bash
sudo apt install python3-pip python3-venv -y
```

Verify:

```bash
python3 --version
pip3 --version
```

---

# 5. Clone Repository

```bash
git clone https://github.com/username/project.git

cd project
```

---

# 6. Create Virtual Environment

```bash
python3 -m venv venv
```

Activate:

```bash
source venv/bin/activate
```

---

# 7. Install Dependencies

```bash
pip install -r requirements.txt
```

or

```bash
pip install fastapi
pip install uvicorn
pip install scikit-learn
pip install pandas
pip install numpy
```

---

# 8. Test Application

Flask:

```bash
python server.py
```

FastAPI:

```bash
uvicorn main:app --reload
```

Verify:

```bash
curl localhost:8000
```

---

# 9. Install Nginx

```bash
sudo apt install nginx -y
```

Check:

```bash
sudo systemctl status nginx
```

Enable:

```bash
sudo systemctl enable nginx
```

Start:

```bash
sudo systemctl start nginx
```

---

# 10. Configure Nginx

Create config:

```bash
sudo nano /etc/nginx/sites-available/project
```

Example:

```nginx
server {

    listen 80;

    server_name bhp;

    root /home/ubuntu/Banglore-House-Prices-Prediction/client;

	index app.html;

	location /api/ {
		rewrite ^/api(.*) $1 break;
		proxy_pass http://127.0.0.1:5000;
	}
}
```

Enable:

```bash
sudo ln -s /etc/nginx/sites-available/project \
/etc/nginx/sites-enabled
```

Test:

```bash
sudo nginx -t
```

Restart:

```bash
sudo systemctl restart nginx
```

---

# 11. Open Browser

Visit:

```text
http://PUBLIC_IP
```

or

```text
http://PUBLIC_IP/docs
```

for FastAPI.

---

# Deployment Architecture

Browser
↓

Nginx
↓

FastAPI / Flask
↓

Machine Learning Model (.pkl)
