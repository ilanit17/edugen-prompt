# EduGen Prompt — מחולל פרומפטים לחינוך לשוני

אפליקציה ליצירת פרומפטים מדויקים למצגות הוראה ודפי עבודה אינטראקטיביים בתחום החינוך הלשוני, כיתות ב–ט.

## תכונות

- **וויזארד מודרך** — בחירת כיתה, תחום, מיומנויות
- **תוכנית לימודים מלאה** — כל הנושאים הרשמיים לכיתות ב–ט
- **ניתוח טקסט חכם** — העלאת/הדבקת טקסט + הצעות אוטומטיות למטרות שפתיות
- **התאמה אישית** — ניקוד, גופן, גודל, ערכת צבעים, סוג שאלות
- **פרומפט מוכן להעתקה** — להדבקה ב-Gemini, Claude, ChatGPT

---

## העלאה לגיטהאב וקבלת קישור

### שלב 1 — יצירת ריפו חדש בגיטהאב

1. היכנסי ל- https://github.com/new
2. בחרי שם, למשל: `edugen-prompt`
3. סמני **Public**
4. **אל** תסמני "Add a README" (כבר יש)
5. לחצי **Create repository**

### שלב 2 — העלאת הקבצים

#### אפשרות א: דרך ממשק הווב של גיטהאב (הכי פשוט)
1. בדף הריפו החדש, לחצי על **uploading an existing file**
2. גררי את **כל הקבצים והתיקיות** מתוך התיקייה שהורדת
3. לחצי **Commit changes**

#### אפשרות ב: דרך שורת הפקודה

    cd edugen-prompt
    git init
    git add .
    git commit -m "first commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/edugen-prompt.git
    git push -u origin main

### שלב 3 — הפעלת GitHub Pages

1. בריפו, לכי ל-**Settings** ואז **Pages**
2. תחת **Source**, בחרי **GitHub Actions**
3. לחצי **Configure** ליד Static HTML
4. מחקי את כל התוכן של הקובץ, והדביקי במקום:

        name: Deploy to GitHub Pages
        on:
          push:
            branches: ["main"]
        permissions:
          contents: read
          pages: write
          id-token: write
        jobs:
          build:
            runs-on: ubuntu-latest
            steps:
              - uses: actions/checkout@v4
              - uses: actions/setup-node@v4
                with:
                  node-version: 20
              - run: npm install
              - run: npm run build
              - uses: actions/upload-pages-artifact@v3
                with:
                  path: dist
          deploy:
            needs: build
            runs-on: ubuntu-latest
            environment:
              name: github-pages
              url: ${{ steps.deployment.outputs.page_url }}
            steps:
              - uses: actions/deploy-pages@v4
                id: deployment

5. לחצי **Commit changes**
6. המתיני 1-2 דקות
7. הקישור שלך: **https://YOUR_USERNAME.github.io/edugen-prompt/**

---

## הרצה מקומית

    npm install
    npm run dev

האפליקציה תהיה זמינה ב- http://localhost:5173

## מפתח API

לניתוח טקסט אוטומטי נדרש מפתח Anthropic API.
ניתן להשיג מפתח ב- https://console.anthropic.com
המפתח נשמר בדפדפן בלבד.
בחירת מיומנויות ידנית עובדת גם ללא מפתח.
