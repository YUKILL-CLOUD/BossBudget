---
description: How to push your code to a new GitHub repository
---

# Pushing to GitHub

Follow these steps to upload your project to GitHub.

## 1. Initialize Git
Open your terminal in the project folder and run:
```bash
git init
```
*(This might already be done)*

## 2. Stage and Commit Files
Add all your files to the staging area and commit them:
```bash
git add .
git commit -m "Initial commit: Zero-Based Budget App"
```

## 3. Create a Repo on GitHub
1.  Go to [github.com/new](https://github.com/new).
2.  Name your repository (e.g., `zero-budget-app`).
3.  Click **Create repository**.

## 4. Connect and Push
Copy the commands from the "…or push an existing repository from the command line" section. They look like this:

```bash
git remote add origin https://github.com/YOUR_USERNAME/zero-budget-app.git
git branch -M main
git push -u origin main
```

## 5. Verify
Refresh your GitHub repository page to see your code!
