#!/bin/bash
exec > >(tee -a /var/log/deploy.log /dev/console) 2>&1
set -x
apt-get update -y && apt-get install -y git
git clone https://github.com/71241138/k8s-taskmanager.git /opt/app
DOMAIN=valentino.fti.ukdw.ac.id \
EMAIL=valentino.kevin@ti.ukdw.ac.id \
DOCKER_IMAGE=danieladipramudya/valentino-web:latest \
bash /opt/app/scripts/bootstrap.sh
echo "SELESAI DEPLOY"
