-- ============================================
-- נתוני דוגמה - ~50 מסעדות כשרות בישראל
-- הרץ אחרי schema.sql
-- ============================================

-- פונקציה עזר להוספת מסעדה עם הכשר
-- שימוש: כל INSERT ל-restaurants ואז INSERT ל-restaurant_certifications

-- -----------------------------------------------
-- ירושלים - בד"צ עדה חרדית
-- -----------------------------------------------
insert into restaurants (name, address, city, region_id, phone, cuisine_type, restaurant_type, is_glatt, chalav_israel, bishul_israel, status, description) values
  ('מסעדת יוסי', 'רחוב יפו 45', 'ירושלים', 2, '02-5001234', 'meat', 'restaurant', true, false, true, 'approved', 'מסעדה בשרית מסורתית במרכז ירושלים'),
  ('הגינה', 'שוק מחנה יהודה 12', 'ירושלים', 2, '02-5005678', 'dairy', 'cafe', false, true, false, 'approved', 'קפה וגבינות ייחודיות בשוק מחנה יהודה'),
  ('בית הבשר', 'רחוב קינג ג''ורג 22', 'ירושלים', 2, '02-6231234', 'meat', 'restaurant', true, false, true, 'approved', 'סטייקים וצלויים בלב ירושלים'),
  ('פיצה מוריה', 'רחוב בן יהודה 8', 'ירושלים', 2, '02-6245678', 'dairy', 'pizza', false, true, false, 'approved', 'פיצה ירושלמית מסורתית'),
  ('סושי ירושלים', 'רחוב המלך דוד 14', 'ירושלים', 2, '02-5671234', 'meat', 'sushi', true, false, false, 'approved', 'סושי כשר למהדרין'),
  ('חומוס הסבא', 'שוק מחנה יהודה 5', 'ירושלים', 2, '02-5005000', 'parve', 'hummus', false, false, false, 'approved', 'חומוס מסורתי מהבוקר'),
  ('מאפיית רינה', 'רחוב עזה 3', 'ירושלים', 2, '02-5634444', 'dairy', 'bakery', false, true, false, 'approved', 'מאפייה כשרה ועוגות'),
  ('שוק האוכל ירושלים', 'מחנה יהודה', 'ירושלים', 2, null, 'meat', 'restaurant', true, false, false, 'approved', 'מסעדת גורמה בשוק');

-- -----------------------------------------------
-- תל אביב - רבנות ובד"צ בית יוסף
-- -----------------------------------------------
insert into restaurants (name, address, city, region_id, phone, cuisine_type, restaurant_type, is_glatt, chalav_israel, bishul_israel, status, description) values
  ('המטבח של שרה', 'רחוב דיזנגוף 99', 'תל אביב', 1, '03-5221234', 'dairy', 'restaurant', false, true, false, 'approved', 'מטבח ים תיכוני חלבי'),
  ('אסאדו תל אביב', 'רחוב הרברט סמואל 3', 'תל אביב', 1, '03-5105678', 'meat', 'restaurant', true, false, true, 'approved', 'בשרייה ארגנטינאית כשרה'),
  ('בורגר בר', 'שדרות רוטשילד 44', 'תל אביב', 1, '03-7771234', 'meat', 'burger', true, false, false, 'approved', 'המבורגרים כשרים איכותיים'),
  ('סאקורה סושי', 'רחוב בן יהודה 61', 'תל אביב', 1, '03-5231111', 'meat', 'sushi', false, false, false, 'approved', 'סושי ומטבח יפני כשר'),
  ('קפה נמרוד', 'שדרות בן גוריון 12', 'תל אביב', 1, '03-5247777', 'dairy', 'cafe', false, true, false, 'approved', 'קפה איכותי בלב תל אביב'),
  ('פרונטו', 'רחוב אבן גבירול 57', 'תל אביב', 1, '03-5281234', 'dairy', 'pizza', false, false, false, 'approved', 'פיצה ופסטה איטלקית כשרה'),
  ('שבזי', 'שוק הכרמל 3', 'תל אביב', 1, '03-5103333', 'meat', 'restaurant', false, false, false, 'approved', 'מסעדה תימנית מסורתית'),
  ('פריז קפה', 'רחוב פרישמן 22', 'תל אביב', 1, '03-5241234', 'dairy', 'cafe', false, true, false, 'approved', 'קפה צרפתי ומאפים'),
  ('מסעדת הנמל', 'נמל תל אביב', 'תל אביב', 1, '03-5449999', 'meat', 'restaurant', true, false, false, 'approved', 'דגים ופירות ים כשרים בנמל'),
  ('יואב', 'שדרות רוטשילד 72', 'תל אביב', 1, '03-7773333', 'meat', 'restaurant', true, false, true, 'approved', 'גריל וצלויים מובחרים');

-- -----------------------------------------------
-- בני ברק - בד"צ מחפוד ולנדא
-- -----------------------------------------------
insert into restaurants (name, address, city, region_id, phone, cuisine_type, restaurant_type, is_glatt, chalav_israel, bishul_israel, pas_israel, yashan, status, description) values
  ('מסעדת אברהם', 'רחוב רבי עקיבא 55', 'בני ברק', 1, '03-5781234', 'meat', 'restaurant', true, false, true, true, true, 'approved', 'מסעדה חרדית מהדרין מן המהדרין'),
  ('לחם השדה', 'רחוב חזון איש 8', 'בני ברק', 1, '03-5785678', 'dairy', 'bakery', false, true, false, true, true, 'approved', 'מאפייה חרדית עם פת ישראל'),
  ('שמחת הלב', 'רחוב רבי עקיבא 120', 'בני ברק', 1, '03-6181234', 'meat', 'restaurant', true, false, true, false, false, 'approved', 'אירועים וקייטרינג'),
  ('הבית של בובא', 'רחוב ויצמן 33', 'בני ברק', 1, '03-5792222', 'dairy', 'cafe', false, true, true, true, false, 'approved', 'קפה ועוגות ביתיות'),
  ('גרין חומוס', 'רחוב שיבת ציון 5', 'בני ברק', 1, '03-5794444', 'parve', 'hummus', false, false, false, false, false, 'approved', 'חומוס כשר למהדרין'),
  ('פיצה חיים', 'רחוב רבי עקיבא 77', 'בני ברק', 1, '03-5796666', 'dairy', 'pizza', false, true, false, true, false, 'approved', 'פיצה חלב ישראל');

-- -----------------------------------------------
-- חיפה
-- -----------------------------------------------
insert into restaurants (name, address, city, region_id, phone, cuisine_type, restaurant_type, is_glatt, chalav_israel, status, description) values
  ('מסעדת הכרמל', 'רחוב הנביאים 12', 'חיפה', 3, '04-8521234', 'meat', 'restaurant', true, false, 'approved', 'מסעדה בשרית בהדר הכרמל'),
  ('קפה שחר', 'נמל חיפה', 'חיפה', 3, '04-8525678', 'dairy', 'cafe', false, true, 'approved', 'קפה ים תיכוני בנמל'),
  ('בורגר חיפה', 'רחוב הציונות 33', 'חיפה', 3, '04-8531234', 'meat', 'burger', true, false, 'approved', 'המבורגרים כשרים'),
  ('פיצה נאפולי', 'רחוב נורדאו 8', 'חיפה', 3, '04-8535678', 'dairy', 'pizza', false, false, 'approved', 'פיצה ופסטה איטלקית'),
  ('מסעדת הגליל', 'שוק תלפיות 3', 'חיפה', 3, '04-8541234', 'meat', 'restaurant', false, false, 'approved', 'מטבח גלילי מסורתי');

-- -----------------------------------------------
-- ראשון לציון / גוש דן
-- -----------------------------------------------
insert into restaurants (name, address, city, region_id, phone, cuisine_type, restaurant_type, is_glatt, chalav_israel, status, description) values
  ('קינג בשר', 'רחוב הרצל 55', 'ראשון לציון', 6, '03-9541234', 'meat', 'restaurant', true, false, 'approved', 'מסעדה בשרית מובחרת'),
  ('לה פיצה', 'רחוב רוטשילד 21', 'ראשון לציון', 6, '03-9545678', 'dairy', 'pizza', false, true, 'approved', 'פיצה ופסטה'),
  ('סושי בר ראשון', 'מרכז עזריאלי ראשון', 'ראשון לציון', 6, '03-9551234', 'meat', 'sushi', false, false, 'approved', 'סושי כשר במרכז קניות'),
  ('קפה רוני', 'שדרות ירושלים 8', 'ראשון לציון', 6, '03-9553333', 'dairy', 'cafe', false, false, 'approved', 'קפה ועוגות'),
  ('חומוסיה', 'שוק ראשון לציון', 'ראשון לציון', 6, null, 'parve', 'hummus', false, false, 'approved', 'חומוס מסורתי');

-- -----------------------------------------------
-- פתח תקווה
-- -----------------------------------------------
insert into restaurants (name, address, city, region_id, phone, cuisine_type, restaurant_type, is_glatt, chalav_israel, bishul_israel, status, description) values
  ('בשר ועוד', 'רחוב אחד העם 33', 'פתח תקווה', 6, '03-9341234', 'meat', 'restaurant', true, false, true, 'approved', 'מסעדה בשרית מהדרין'),
  ('מאפיית צדוק', 'רחוב הרצל 12', 'פתח תקווה', 6, '03-9345678', 'dairy', 'bakery', false, true, false, 'approved', 'לחמים ועוגות'),
  ('הנסיכה', 'קניון הגדול פ"ת', 'פתח תקווה', 6, '03-9351234', 'meat', 'restaurant', true, false, false, 'approved', 'מסעדת גורמה כשרה');

-- -----------------------------------------------
-- נתניה - השרון
-- -----------------------------------------------
insert into restaurants (name, address, city, region_id, phone, cuisine_type, restaurant_type, is_glatt, status, description) values
  ('מסעדת הים', 'רחוב הרצל 14', 'נתניה', 5, '09-8621234', 'meat', 'restaurant', false, 'approved', 'מסעדה ים תיכונית'),
  ('פיצה רמה', 'שדרות בן גוריון 8', 'נתניה', 5, '09-8625678', 'dairy', 'pizza', false, 'approved', 'פיצה כשרה'),
  ('קפה שרון', 'קניון נתניה', 'נתניה', 5, '09-8631234', 'dairy', 'cafe', false, 'approved', 'קפה ומאפים כשרים');

-- -----------------------------------------------
-- באר שבע
-- -----------------------------------------------
insert into restaurants (name, address, city, region_id, phone, cuisine_type, restaurant_type, is_glatt, status, description) values
  ('צלי נגב', 'רחוב הנשיא 22', 'באר שבע', 4, '08-6231234', 'meat', 'restaurant', true, 'approved', 'מסעדת גריל בנגב'),
  ('קפה בדואי', 'שוק באר שבע', 'באר שבע', 4, '08-6235678', 'parve', 'cafe', false, 'approved', 'קפה וממתקים מזרחיים'),
  ('פיצה דרום', 'מרכז הקניות', 'באר שבע', 4, '08-6241234', 'dairy', 'pizza', false, 'approved', 'פיצה כשרה');

-- -----------------------------------------------
-- קישורי הכשרות
-- certifier_id: 1=רבנות ראשית, 2=רבנות ת"א, 3=רבנות י-ם, 4=רבנות חיפה
--               5=עדה חרדית, 6=בית יוסף, 7=מחפוד, 8=לנדא, 9=אגו"י, 10=מהדרין
-- -----------------------------------------------

-- ירושלים - עדה חרדית + רבנות ירושלים
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 5, 'בד"צ העדה החרדית' from restaurants where name = 'מסעדת יוסי';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 3 from restaurants where name = 'הגינה';
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 5, 'בד"צ העדה החרדית' from restaurants where name = 'בית הבשר';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 3 from restaurants where name = 'פיצה מוריה';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 3 from restaurants where name = 'סושי ירושלים';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 3 from restaurants where name = 'חומוס הסבא';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 3 from restaurants where name = 'מאפיית רינה';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 3 from restaurants where name = 'שוק האוכל ירושלים';

-- תל אביב - בית יוסף + רבנות ת"א
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 2 from restaurants where name = 'המטבח של שרה';
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 6, 'בד"צ בית יוסף' from restaurants where name = 'אסאדו תל אביב';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 2 from restaurants where name = 'בורגר בר';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 2 from restaurants where name = 'סאקורה סושי';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 2 from restaurants where name = 'קפה נמרוד';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 2 from restaurants where name = 'פרונטו';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 2 from restaurants where name = 'שבזי';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 2 from restaurants where name = 'פריז קפה';
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 2 from restaurants where name = 'מסעדת הנמל';
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 6, 'בד"צ בית יוסף' from restaurants where name = 'יואב';

-- בני ברק - מחפוד ולנדא
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 7, 'בד"צ מחפוד יורה דעה' from restaurants where name = 'מסעדת אברהם';
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 8, 'בד"צ לנדא' from restaurants where name = 'לחם השדה';
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 7, 'בד"צ מחפוד יורה דעה' from restaurants where name = 'שמחת הלב';
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 8, 'בד"צ לנדא' from restaurants where name = 'הבית של בובא';
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 7, 'בד"צ מחפוד יורה דעה' from restaurants where name = 'גרין חומוס';
insert into restaurant_certifications (restaurant_id, certifier_id, notes)
select id, 8, 'בד"צ לנדא' from restaurants where name = 'פיצה חיים';

-- חיפה - רבנות חיפה
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 4 from restaurants where city = 'חיפה';

-- ראשון לציון, פ"ת, נתניה, באר שבע - רבנות ראשית
insert into restaurant_certifications (restaurant_id, certifier_id)
select id, 1 from restaurants where city in ('ראשון לציון', 'פתח תקווה', 'נתניה', 'באר שבע');
