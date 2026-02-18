# 🟢 כשר - מדריך המסעדות הכשרות בישראל

## הקמה מהירה (15 דקות)

### שלב 1: Supabase
1. היכנס ל-[supabase.com](https://supabase.com) ← "Start your project" ← התחבר עם GitHub
2. צור פרויקט חדש: שם `kosher-restaurants`, Region: `West EU (Ireland)`
3. לאחר שהפרויקט מוכן: Settings → API → העתק את ה-URL וה-anon key

### שלב 2: הגדרת DB
1. ב-Supabase: SQL Editor → New Query
2. העתק את תוכן `supabase/schema.sql` והרץ
3. העתק את תוכן `supabase/seed_data.sql` והרץ (נתוני דוגמה)

### שלב 3: הגדרת הפרויקט
```bash
# clone מ-GitHub שלך
git clone https://github.com/YOUR_USERNAME/kosher-restaurants
cd kosher-restaurants

# התקן dependencies
npm install

# הגדר משתני סביבה
cp .env.local.example .env.local
# ערוך את .env.local והכנס את הנתונים מ-Supabase
```

### שלב 4: הרצה מקומית
```bash
npm run dev
# פתח http://localhost:3000
```

### שלב 5: Vercel Deploy
1. Push ל-GitHub: `git push origin main`
2. היכנס ל-[vercel.com](https://vercel.com) ← התחבר עם GitHub
3. "Add New Project" ← בחר את ה-repo
4. תחת Environment Variables הוסף:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (מ-Supabase Settings → API → service_role)
5. לחץ Deploy ✅

---

## שליפת נתונים מאתרי הבד"צים

```bash
# התקן dependencies
pip install requests beautifulsoup4 python-dotenv

# הרץ שליפה אוטומטית
python scripts/scrape_badatz.py

# ייבוא מקובץ HTML שמור ידנית
python scripts/scrape_badatz.py --import edah saved_edah.html

# ייבוא מ-CSV
python scripts/scrape_badatz.py --import beit_yosef restaurants.csv
```

### פורמט CSV לייבוא:
```
name,city,address,phone,cuisine_type,is_glatt,chalav_israel
מסעדת הכהן,ירושלים,רחוב יפו 5,02-5001234,meat,true,false
```

### מזהי בד"צים:
| מפתח | שם |
|------|----|
| `edah` | בד"צ העדה החרדית |
| `beit_yosef` | בד"צ בית יוסף |
| `machfud` | בד"צ מחפוד (יורה דעה) |
| `landa` | בד"צ לנדא |

---

## מבנה הפרויקט
```
app/
  page.tsx                    ← עמוד ראשי עם חיפוש ופילטרים
  restaurants/[id]/page.tsx   ← עמוד מסעדה
  admin/restaurants/
    page.tsx                  ← רשימת כל המסעדות לאדמין
    new/page.tsx              ← הוספת מסעדה
    [id]/edit/page.tsx        ← עריכת מסעדה
components/
  RestaurantCard.tsx          ← כרטיס מסעדה
  FilterPanel.tsx             ← פאנל פילטרים
  SearchBar.tsx               ← חיפוש
  AdminTable.tsx              ← טבלת ניהול
lib/
  supabase.ts                 ← חיבור ל-Supabase
  types.ts                    ← TypeScript types
supabase/
  schema.sql                  ← סכמת DB
  seed_data.sql               ← נתוני דוגמה (~50 מסעדות)
scripts/
  scrape_badatz.py            ← שליפה מאתרי הבד"צים
```

---

## ניהול מסעדות
- כנס ל: `yoursite.com/admin/restaurants`
- ניתן: לאשר/לדחות/לערוך/למחוק מסעדות
- הוסף מסעדה חדשה: לחץ "+ הוסף מסעדה"
