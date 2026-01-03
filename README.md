# Portfolio Website - Sushil Kumar B

A modern, professional portfolio website built with Next.js, React, TypeScript, and Tailwind CSS. Designed for Software & AI Engineer profiles, suitable for European Master's applications and research-oriented opportunities.

## 🚀 Features

- **Modern Design**: Clean, minimal, and professional aesthetic
- **Fully Responsive**: Optimized for all device sizes
- **Smooth Animations**: Subtle transitions using Framer Motion
- **SEO Optimized**: Meta tags and structured content
- **Fast Performance**: Built with Next.js for optimal loading speeds
- **Accessible**: Follows web accessibility best practices

## 📋 Sections

1. **Home/Hero**: Introduction with CTA buttons
2. **About Me**: Professional background and interests
3. **Skills**: Technical skills organized by category
4. **Experience**: Timeline of professional experience
5. **Projects**: Showcase of key projects with tech stacks
6. **Certifications**: Certifications and achievements
7. **Contact**: Contact information and form

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up EmailJS** (for contact form):
   - Follow the instructions in `EMAILJS_SETUP.md`
   - Create `.env.local` file with your EmailJS credentials
   - Or copy `.env.local.template` and fill in your values

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚢 Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Link to existing project or create new
   - Confirm project settings
   - Deploy!

### Option 2: Deploy via GitHub

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Automatic Deployments**:
   - Every push to main branch triggers a new deployment
   - Preview deployments for pull requests

### Option 3: Deploy via Vercel Dashboard

1. **Go to Vercel Dashboard**: [vercel.com/new](https://vercel.com/new)

2. **Import Git Repository**:
   - Connect your GitHub/GitLab/Bitbucket account
   - Select the repository
   - Configure project settings (auto-detected for Next.js)

3. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live!

## ⚙️ Configuration

### Update Personal Information

Edit the following files to customize your portfolio:

- **Hero Section**: `components/sections/Hero.tsx`
- **About Section**: `components/sections/About.tsx`
- **Skills**: `components/sections/Skills.tsx`
- **Experience**: `components/sections/Experience.tsx`
- **Projects**: `components/sections/Projects.tsx`
- **Certifications**: `components/sections/Certifications.tsx`
- **Contact**: `components/sections/Contact.tsx`
- **SEO Metadata**: `app/layout.tsx`

### Add Your CV

1. Place your CV PDF in the `public` folder
2. Rename it to `cv-placeholder.pdf` OR
3. Update the CV path in `components/sections/Hero.tsx`:
   ```tsx
   link.href = '/your-cv-filename.pdf'
   ```

### Update Contact Links

Edit `components/sections/Contact.tsx` to update:
- Email address
- LinkedIn profile URL
- GitHub profile URL
- Location

### Update Project Links

Edit `components/sections/Projects.tsx` to add:
- GitHub repository URLs
- Demo/Live project URLs (if available)

## 📝 Build for Production

```bash
npm run build
npm start
```

## 🔧 Customization

### Colors

The design uses a minimal color palette. To customize:

1. Edit `tailwind.config.ts` to add custom colors
2. Update component classes in section files

### Fonts

Default fonts are system fonts. To add custom fonts:

1. Import fonts in `app/layout.tsx`
2. Update `font-family` in `app/globals.css`

### Animations

Animations are handled by Framer Motion. Adjust timing and effects in:
- `components/sections/*.tsx` files
- Animation props: `initial`, `animate`, `transition`

## 📄 License

This project is open source and available for personal use.

## 🤝 Support

For issues or questions, please open an issue on GitHub or contact via the portfolio contact form.

---

**Built with ❤️ for Sushil Kumar B**

