# 🏫 Kanopy - Centre Head Daily Portal

A dedicated, mobile-friendly daily work done reporting dashboard built for the **Centre Head of Kanopy Nursery School**.

---

## 🚀 Features

- 🔒 **Master Password Protection**: Password lock screen (`admin` or custom) to protect access.
- ⚡ **Interactive Quick Controls**: Button toggles for SOPs, classroom observations, teacher training, and center operations.
- 💾 **100% Local Browser Storage**: Real-time auto-saving to `localStorage`. Zero backend server or database required.
- ✉️ **Exact Daily Report Format**: 1-click email formatting matching daily log specifications.
- 🎨 **Light / Dark Mode**: Theme toggle with persistent preference.
- 📱 **Mobile & PC Responsive**: Optimised layout for desktop browsers and mobile devices.

---

## 🌐 Deploying to GitHub Pages (Automated)

This project is 100% client-side and pre-configured for free hosting on **GitHub Pages**.

### Steps to Publish:

1. **Initialize Git & Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Kanopy Centre Head Dashboard"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub -> **Settings** -> **Pages**.
   - Under **Source**, select **GitHub Actions**.
   - The included `.github/workflows/deploy.yml` workflow will automatically build and publish your site!

3. **Access Your Live Dashboard**:
   - Your live website is available at:  
     🔗 **[https://vatsalj2005.github.io/Kanopy/](https://vatsalj2005.github.io/Kanopy/)**

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```
