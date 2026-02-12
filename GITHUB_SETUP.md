# How to Upload Your Game to GitHub 🚀

Since your computer doesn't have the GitHub CLI installed, you'll need to do a few quick manual steps. Don't worry, I've already prepared the local files for you!

## Step 1: Create a Repository on GitHub
1.  Go to **[github.com/new](https://github.com/new)**.
2.  Set the **Repository name** to: `guess-the-creature`
3.  Choose **Public** or **Private**, as you prefer.
4.  **Do NOT** check "Add a README file" (we already have one).
5.  Click **Create repository**.

## Step 2: Push the Code
Once the repository is created, copy the URL (it will look like `https://github.com/YOUR_USERNAME/guess-the-creature.git`).

Then, run these two commands in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/guess-the-creature.git
git push -u origin master
```

*(Replace `YOUR_USERNAME` with your actual GitHub username)*

---

### What I've Already Done For You:
✅ Initialized the Git repository locally.
✅ Added all game files (`index.html`, `src/`, etc.).
✅ Created an initial commit.

You just need to connect it to the cloud! ☁️
