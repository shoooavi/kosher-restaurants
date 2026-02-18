#!/usr/bin/env python3
"""
סקריפט שליפת מסעדות מאתרי בד"צים
=====================================
הרץ: pip install requests beautifulsoup4 supabase python-dotenv
לאחר מכן: python scripts/scrape_badatz.py

הסקריפט שולף ישירות ל-Supabase.
ודא שה-.env.local שלך מכיל SUPABASE_SERVICE_ROLE_KEY
"""

import os
import json
import time
import requests
from bs4 import BeautifulSoup
from datetime import datetime

# -----------------------------------------------
# הגדרות
# -----------------------------------------------
SUPABASE_URL = os.getenv("NEXT_PUBLIC_SUPABASE_URL", "")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; KosherBot/1.0)",
    "Accept-Language": "he-IL,he;q=0.9",
}

# certifier_id מה-DB
CERTIFIER_IDS = {
    "edah": 5,        # עדה חרדית
    "beit_yosef": 6,  # בית יוסף
    "machfud": 7,     # מחפוד
    "landa": 8,       # לנדא
}

# -----------------------------------------------
# Supabase REST API
# -----------------------------------------------
def supabase_insert(table: str, data: dict) -> dict | None:
    """הכנסת רשומה ל-Supabase"""
    if not SUPABASE_URL or not SUPABASE_KEY:
        print("❌ חסרים משתני סביבה - הגדר SUPABASE_URL ו-SUPABASE_SERVICE_ROLE_KEY")
        return None

    url = f"{SUPABASE_URL}/rest/v1/{table}"
    headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Content-Type": "application/json",
        "Prefer": "return=representation",
    }
    resp = requests.post(url, headers=headers, json=data)
    if resp.status_code in (200, 201):
        return resp.json()[0] if resp.json() else None
    else:
        print(f"  ⚠️  שגיאה {resp.status_code}: {resp.text[:200]}")
        return None


def supabase_select(table: str, filters: dict = {}) -> list:
    """שליפת רשומות מ-Supabase"""
    url = f"{SUPABASE_URL}/rest/v1/{table}"
    headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
    }
    params = {k: f"eq.{v}" for k, v in filters.items()}
    resp = requests.get(url, headers=headers, params=params)
    return resp.json() if resp.status_code == 200 else []


def restaurant_exists(name: str, city: str) -> bool:
    """בדיקה אם מסעדה כבר קיימת"""
    results = supabase_select("restaurants", {"name": name, "city": city})
    return len(results) > 0


def add_restaurant(data: dict, certifier_key: str) -> bool:
    """הוספת מסעדה + הכשר שלה"""
    name = data.get("name", "")
    city = data.get("city", "")

    if restaurant_exists(name, city):
        print(f"  ⏭️  קיים כבר: {name} - {city}")
        return False

    restaurant = {
        "name": name,
        "address": data.get("address", ""),
        "city": city,
        "region_id": data.get("region_id", 1),
        "phone": data.get("phone"),
        "cuisine_type": data.get("cuisine_type", "meat"),
        "restaurant_type": data.get("restaurant_type", "restaurant"),
        "is_glatt": data.get("is_glatt", False),
        "chalav_israel": data.get("chalav_israel", False),
        "bishul_israel": data.get("bishul_israel", False),
        "status": "approved",
        "description": data.get("description", f"תחת כשרות {certifier_key}"),
    }

    result = supabase_insert("restaurants", restaurant)
    if not result:
        return False

    rest_id = result["id"]
    cert = {
        "restaurant_id": rest_id,
        "certifier_id": CERTIFIER_IDS[certifier_key],
    }
    supabase_insert("restaurant_certifications", cert)
    print(f"  ✅ נוסף: {name} - {city}")
    return True


# -----------------------------------------------
# שליפה: בד"צ עדה חרדית
# -----------------------------------------------
def scrape_edah():
    """
    אתר העדה החרדית: https://www.edah.org
    הרשימה נמצאת לרוב כ-PDF או דף HTML נפרד.
    """
    print("\n🔍 שולף מאתר בד\"צ העדה החרדית...")
    url = "https://www.edah.org/mossadot"

    try:
        resp = requests.get(url, headers=HEADERS, timeout=15)
        resp.encoding = "utf-8"
        soup = BeautifulSoup(resp.text, "html.parser")

        restaurants = []
        # חפש טבלאות או רשימות
        tables = soup.find_all("table")
        for table in tables:
            rows = table.find_all("tr")
            for row in rows[1:]:  # דלג על header
                cols = row.find_all(["td", "th"])
                if len(cols) >= 2:
                    name = cols[0].get_text(strip=True)
                    city = cols[1].get_text(strip=True) if len(cols) > 1 else ""
                    address = cols[2].get_text(strip=True) if len(cols) > 2 else ""
                    if name and len(name) > 2:
                        restaurants.append({
                            "name": name,
                            "city": city,
                            "address": address or f"ראה אתר",
                            "cuisine_type": "meat",
                            "is_glatt": True,
                            "chalav_israel": True,
                            "bishul_israel": True,
                        })

        print(f"  נמצאו {len(restaurants)} מסעדות")
        for r in restaurants:
            r["region_id"] = guess_region(r.get("city", ""))
            add_restaurant(r, "edah")
            time.sleep(0.3)

    except Exception as e:
        print(f"  ❌ שגיאה: {e}")
        print("  💡 נסה להוריד את הרשימה ידנית מ-https://www.edah.org ולהפעיל parse_manual_list()")


# -----------------------------------------------
# שליפה: בד"צ בית יוסף
# -----------------------------------------------
def scrape_beit_yosef():
    """
    אתר בית יוסף: https://www.baddatz.com
    """
    print("\n🔍 שולף מאתר בד\"צ בית יוסף...")
    urls_to_try = [
        "https://www.baddatz.com/restaurant",
        "https://www.baddatz.com/מסעדות",
        "https://www.baddatz.com/list",
    ]

    for url in urls_to_try:
        try:
            resp = requests.get(url, headers=HEADERS, timeout=15)
            resp.encoding = "utf-8"
            if resp.status_code != 200:
                continue

            soup = BeautifulSoup(resp.text, "html.parser")
            restaurants = parse_generic_list(soup)
            if restaurants:
                print(f"  נמצאו {len(restaurants)} מסעדות ב-{url}")
                for r in restaurants:
                    r["region_id"] = guess_region(r.get("city", ""))
                    add_restaurant(r, "beit_yosef")
                    time.sleep(0.3)
                return

        except Exception as e:
            print(f"  ⚠️  {url}: {e}")

    print("  💡 לא הצלחתי לגשת. נסה לשמור את הדף ידנית ולהפעיל parse_html_file()")


# -----------------------------------------------
# שליפה: בד"צ מחפוד (יורה דעה)
# -----------------------------------------------
def scrape_machfud():
    """
    בד"צ מחפוד - לרוב רשימה מודפסת / PDF
    """
    print("\n🔍 שולף בד\"צ מחפוד (יורה דעה)...")
    print("  ℹ️  אתר בד\"צ מחפוד אינו מפרסם רשימה מקוונת סטנדרטית.")
    print("  💡 פעולה מומלצת:")
    print("     1. צור קשר ישירות עם בד\"צ מחפוד")
    print("     2. בקש רשימת מסעדות בפורמט Excel/CSV")
    print("     3. הרץ: python scripts/scrape_badatz.py --import machfud_list.csv")


# -----------------------------------------------
# שליפה: בד"צ לנדא
# -----------------------------------------------
def scrape_landa():
    """
    בד"צ לנדא - בני ברק
    """
    print("\n🔍 שולף בד\"צ לנדא...")
    url = "https://badatzlanda.co.il"

    try:
        resp = requests.get(url, headers=HEADERS, timeout=15)
        resp.encoding = "utf-8"
        soup = BeautifulSoup(resp.text, "html.parser")

        restaurants = parse_generic_list(soup)
        print(f"  נמצאו {len(restaurants)} מסעדות")
        for r in restaurants:
            r["region_id"] = guess_region(r.get("city", ""))
            r["bishul_israel"] = True
            r["chalav_israel"] = True
            add_restaurant(r, "landa")
            time.sleep(0.3)

    except Exception as e:
        print(f"  ❌ שגיאה: {e}")


# -----------------------------------------------
# פונקציות עזר
# -----------------------------------------------
def parse_generic_list(soup: BeautifulSoup) -> list:
    """ניסיון כללי לחלץ שמות ממבני HTML שונים"""
    restaurants = []

    # ניסיון 1: טבלאות
    for table in soup.find_all("table"):
        rows = table.find_all("tr")
        for row in rows[1:]:
            cols = row.find_all(["td", "th"])
            if len(cols) >= 1:
                name = cols[0].get_text(strip=True)
                city = cols[1].get_text(strip=True) if len(cols) > 1 else ""
                if name and len(name) > 1:
                    restaurants.append({
                        "name": name,
                        "city": city,
                        "address": "",
                        "cuisine_type": "meat",
                    })

    # ניסיון 2: רשימות
    if not restaurants:
        for ul in soup.find_all(["ul", "ol"]):
            for li in ul.find_all("li"):
                text = li.get_text(strip=True)
                if len(text) > 2:
                    restaurants.append({
                        "name": text,
                        "city": "",
                        "address": "",
                        "cuisine_type": "meat",
                    })

    return restaurants


def parse_html_file(filepath: str, certifier_key: str):
    """
    ייבוא מקובץ HTML שמור ידנית.
    שמור דף מהדפדפן ← הרץ פונקציה זו
    """
    print(f"\n📂 מייבא מקובץ: {filepath}")
    with open(filepath, encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")
    restaurants = parse_generic_list(soup)
    print(f"  נמצאו {len(restaurants)} מסעדות")
    for r in restaurants:
        r["region_id"] = guess_region(r.get("city", ""))
        add_restaurant(r, certifier_key)


def parse_csv_file(filepath: str, certifier_key: str):
    """
    ייבוא מקובץ CSV עם עמודות: name,city,address,phone,cuisine_type
    """
    import csv
    print(f"\n📂 מייבא CSV: {filepath}")
    with open(filepath, encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        count = 0
        for row in reader:
            row["region_id"] = guess_region(row.get("city", ""))
            row["is_glatt"] = row.get("is_glatt", "").lower() in ("true", "1", "yes", "כן")
            row["chalav_israel"] = row.get("chalav_israel", "").lower() in ("true", "1", "yes", "כן")
            if add_restaurant(row, certifier_key):
                count += 1
    print(f"  ✅ סיים. נוספו {count} מסעדות.")


def guess_region(city: str) -> int:
    """ניחוש אזור לפי עיר"""
    mapping = {
        "ירושלים": 2,
        "בית שמש": 2,
        "מעלה אדומים": 2,
        "תל אביב": 1,
        "יפו": 1,
        "חיפה": 3,
        "נשר": 3,
        "קריית": 3,
        "עכו": 3,
        "נהריה": 3,
        "טבריה": 3,
        "צפת": 3,
        "נצרת": 3,
        "באר שבע": 4,
        "אשדוד": 4,
        "אשקלון": 4,
        "נתניה": 5,
        "הרצליה": 5,
        "כפר סבא": 5,
        "רעננה": 5,
        "הוד השרון": 5,
        "רמת השרון": 5,
        "בני ברק": 6,
        "רמת גן": 6,
        "גבעתיים": 6,
        "ראשון לציון": 6,
        "פתח תקווה": 6,
        "חולון": 6,
        "בת ים": 6,
        "לוד": 6,
        "רמלה": 6,
        "מודיעין": 6,
        "ריחובות": 6,
    }
    for key, region_id in mapping.items():
        if key in city:
            return region_id
    return 1  # ברירת מחדל


# -----------------------------------------------
# הרצה ראשית
# -----------------------------------------------
if __name__ == "__main__":
    import sys

    # טען משתני סביבה מ-.env.local
    env_path = os.path.join(os.path.dirname(__file__), "..", ".env.local")
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                line = line.strip()
                if "=" in line and not line.startswith("#"):
                    key, val = line.split("=", 1)
                    os.environ[key.strip()] = val.strip()

    SUPABASE_URL = os.getenv("NEXT_PUBLIC_SUPABASE_URL", "")
    SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")

    if not SUPABASE_URL or not SUPABASE_KEY:
        print("❌ חסרים משתני סביבה!")
        print("   ודא שב-.env.local יש:")
        print("   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co")
        print("   SUPABASE_SERVICE_ROLE_KEY=eyJ...")
        sys.exit(1)

    print("=" * 50)
    print("🟢 סקריפט שליפת מסעדות כשרות")
    print("=" * 50)

    # בדיקת פרמטרים
    if len(sys.argv) > 1:
        arg = sys.argv[1]
        if arg == "--import" and len(sys.argv) == 4:
            certifier = sys.argv[2]
            filepath = sys.argv[3]
            if filepath.endswith(".csv"):
                parse_csv_file(filepath, certifier)
            else:
                parse_html_file(filepath, certifier)
        else:
            print(f"שימוש: python scrape_badatz.py [--import <certifier> <file>]")
    else:
        # הרצה מלאה
        scrape_edah()
        time.sleep(2)
        scrape_beit_yosef()
        time.sleep(2)
        scrape_machfud()
        time.sleep(2)
        scrape_landa()

    print("\n✅ סיים!")
    print("\n💡 טיפ: אם חלק מהאתרים לא נשלפו אוטומטית:")
    print("   1. שמור את הדף ידנית מהדפדפן כ-HTML")
    print("   2. הרץ: python scripts/scrape_badatz.py --import edah saved_page.html")
    print("   3. או: python scripts/scrape_badatz.py --import edah restaurants.csv")
