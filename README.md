# Task Manager di Kubernetes (Minikube) - AWS Academy

Alur: kode `app/` -> GitHub Actions -> image di Docker Hub -> deploy ke Minikube di EC2 -> HTTPS (Let's Encrypt).

## Struktur
- `app/` : aplikasi web + Dockerfile
- `.github/workflows/` : build dan push image otomatis ke Docker Hub
- `k8s/` : Deployment, Service, Ingress, ClusterIssuer
- `scripts/bootstrap.sh` : install Docker, Minikube, cert-manager, lalu deploy
- `ec2-user-data.sh` : ditempel ke User Data saat Launch EC2

## Cara deploy
1. Launch EC2 (Ubuntu 24.04, t3.medium, port 22/80/443 terbuka), tempel isi `ec2-user-data.sh` di User Data.
2. Pasang Elastic IP ke instance, minta DNS `valentino.fti.ukdw.ac.id` diarahkan ke IP tersebut.
3. Tunggu sekitar 10-15 menit, lalu buka https://valentino.fti.ukdw.ac.id

## Image
`danieladipramudya/valentino-web:latest` (Docker Hub)
