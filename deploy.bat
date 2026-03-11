@echo off
cd /d "c:\Users\sm_danihelgroup\cirs-compass\HomeProof\homefax-v1"

git init
git config user.email "your-email@example.com"
git config user.name "Your Name"
git add .
git commit -m "Initial commit: Homefax v1 Next.js project structure"
git remote add origin git@github.com:PhantomElbows/HomeProof.git
git branch -M main
git push -u origin main

pause
