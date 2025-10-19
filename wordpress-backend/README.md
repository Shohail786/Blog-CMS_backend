### blog-backend

### This is built on NestJS framework

### This is the backend for the blog application

### These are the commands to run the project:

### Use the port 3000 for backend

### Steps to run the project:

### clone the repo

git clone repo_url

### navigate to the project directory

cd blog-backend/wordpress-backend

### remove node_modules, pnpm-lock.yaml and package-lock.json if they exist

rm -rf node_modules pnpm-lock.yaml package-lock.json

### Create a .env file

### and add the provided environment variables

### install Node.js (if not already installed)

### Visit https://nodejs.org/ to download and install Node.js

### NestJS 10+ officially recommends Node.js 18+

### install npm (if not already installed)

### npm comes bundled with Node.js, so it should be installed automatically

### install pnpm globally

npm install -g pnpm

### install dependencies using pnpm

pnpm install

### run build for production

pnpm run build

### run the production server

pnpm run start:prod --port 3000
