import { useState, useRef } from "react";
import { BookOpen, ChevronRight, ChevronLeft, FileText, Sparkles, Plus, Check, Copy, X, Settings2, GraduationCap, Lightbulb, Shapes, Columns, Loader2 } from "lucide-react";

// ─── Curriculum Map (Full Official Version) ───
const curriculumMap = {
  "ב": {
    "שיח דבור": ["האזנה לדברי אחרים (מעקב אחר רצף, גילוי רעיונות)","השתתפות בשיחה ובדיון (הקשבה, תגובה הולמת, השתלבות)","מתן תשובות ענייניות עם הסבר, תיאור והדגמה","דיווח ענייני ושחזור אירועים","סיפור בעל פה בעקבות חוויה או קריאה","הבעת עמדה אישית והנמקת הדעה","ניהול דיון בזוגות","עמידה מול קהל והצגת נושא בפני הכיתה"],
    "הבעה בכתב": ["ניסוח משפטים תקינים","שימוש נכון בסימני פיסוק (נקודה וסימן שאלה)","שימוש במילות קישור של זמן, סיבה ותוצאה","כתיבת תשובה מנומקת","כתיבת סיפור חוויה","כתיבת סיפור עלילה","כתיבת ברכה","כתיבת הזמנה","כתיבת הודעה","כתיבת פתק","כתיבת רשימה (רשומה)"],
    "הבנת הנקרא": ["מענה על שאלות בממדי ההבנה השונים","קריאת טקסטים עיוניים","הבנת מילים בהקשר","קישור לידע העולם","הבנת רצף כרונולוגי וקשר של סיבה ותוצאה","הבנת מטרת הטקסט","התאמת דרכי הקריאה למטרות הקריאה","הבעת עמדה אישית על הכתוב","הפקת מידע מהטקסט (כולל איורים, צילומים וצלמיות)","מציאת מידע באמצעות כותרת, כותרת משנה, ספרור ותוכן העניינים","זיהוי הנושא הכללי של הטקסט","ביצוע פעולות על פי הוראות כתובות","זיהוי ואפיון דמויות בסיפור"],
    "לשון": ["מאזכרים שהם כינויי גוף","סיומות זכר ונקבה","סיומות יחיד ורבים","שורשים ומשפחות מילים","סדר הא\"ב חיצוני ופנימי","סימני פיסוק - נקודה וסימן שאלה","מילים נרדפות והיפוכן","מילים מתחרזות","שמות מספר","מילות קישור (ניגוד, זמן, סיבה ותוצאה, תוספת, ו' החיבור)","התאמה במין ובמספר בין שמות, פעלים, תארים ושמות מספר","אוצר מילים של רגשות","חוקי כתיב שונים"],
    "קריאה וספרות": ["האזנה לסיפור בהמשכים מפי המורה","קריאה קולית שוטפת, מדויקת ומוטעמת","זיהוי דמויות וקורותיהן ביצירה","הבנת הסדר הכרונולוגי של האירועים בסיפור","הבחנה בביטויים שונים של הומור ביצירות","זיהוי מאפיינים בולטים בשירים (חריזה, חזרות, מקצב, בתים)","זיהוי נושאים ביצירה","הרחבת משמעות היצירה (קישור לעולם הקוראים, קישור בין יצירות)","הבעת רשמים אישיים מהיצירה בעל פה ובכתב","הבעת עמדה אישית על היצירה"]
  },
  "ג": {
    "שיח דבור": ["האזנה לדברי אחרים (מעקב אחר רצף, גילוי רעיונות, נקיטת עמדה)","השתתפות בשיחה ובדיון","הצגת רעיונות בשיחה, בדיבור ובהרצאה","מתן תשובות ענייניות לשאלות","דיווח ענייני","סיפור בעל פה בעקבות חוויה או קריאה","הצגת טיעון על נושא, טקסט או סוגיה","ניהול דיון בזוגות","עמידה מול קהל – הצגת נושא בפני הכיתה"],
    "הבעה בכתב": ["כתיבת משפטים תקינים מבחינה תחבירית","שימוש נכון בסימני הפיסוק","מתן כותרת וחלוקה לפסקאות","שימוש במילות קישור","כתיבת תשובה מנומקת","כתיבת סיפור חוויה","כתיבת סיפור עלילה","כתיבת יומן אישי","כתיבת מכתב אישי","כתיבת דיווח על התנסות לימודית","כתיבת הוראות להפעלת אחרים","הבעת עמדה מנומקת","כתיבת רפלקציה"],
    "הבנת הנקרא": ["מענה על שאלות בממדי ההבנה השונים","קריאת טקסטים עיוניים","הבנת מילים בהקשר","הבנת מאזכרים","זיהוי קשרים לוגיים בטקסט","קישור לידע עולם כללי ולידע תחומי","התאמת דרכי הקריאה למטרות הקריאה","שימוש במילונים","הפקת מידע מהטקסט","מציאת המידע הדרוש באמצעות מאפייני טקסט","זיהוי רכיבי מבנה בולטים בטקסט והבנת תפקידם","זיהוי היחסים הלוגיים בתוך הטקסט","זיהוי הרעיונות העיקריים בטקסט והנושא הנדון בו","ביצוע פעולות על פי הוראות כתובות","גיבוש עמדה אישית מנומקת על הטקסט","זיהוי ואפיון דמויות בסיפור"],
    "לשון": ["הכרת הערך המספרי של האותיות","חיפוש במילון עפ\"י סדר הא\"ב","הכרת תפקידם של סימני הפיסוק","שורשים ומשפחות מילים","סיומות זכר ונקבה, יחיד ורבים ויוצאי הדופן","התאמה במין ובמספר בין שמות, פעלים ותארים","שמות המספר – זכר ונקבה","ה\"א היידוע","ו\"ו החיבור","מילות יחס – הטיה נכונה ושימוש תקין","מילות הקישור – הכרת תפקידיהן ודרכי השימוש בהן","מילים נרדפות","מילים הפיכות","ביטויים, ניבים ופתגמים שכיחים","אוצר מילים של רגשות","חוקי כתיב שונים"],
    "קריאה וספרות": ["האזנה לסיפור בהמשכים מפי המורה","קריאה קולית שוטפת, מדויקת ומוטעמת","זיהוי דמויות וקורותיהן ביצירה","אפיון דמויות","ביטוי עמדה אישית כלפי הדמויות","הבנת קשרים של רצף זמנים וסיבתיות בין אירועים בעלילה","הבחנה בין מה שנמסר ע\"י המספר לבין מה שנמסר ע\"י הדמויות","זיהוי המאפיינים הבולטים בשירים","זיהוי נושאים, רעיונות ומסרים מרכזיים ביצירה","הרחבת משמעות היצירה","הבעת רשמים אישיים מהיצירה בע\"פ ובכתב","הבעת עמדות אישיות מנומקות על היצירה"]
  },
  "ד": {
    "שיח דבור": ["האזנה לדברי אחרים (מעקב, גילוי רעיונות, פרשנות, הערכה ונקיטת עמדה)","השתתפות בשיחה ובדיון","הצגת רעיונות בשיחה, בדיבור ובהרצאה","מתן תשובות ענייניות לשאלות","דיווח ענייני","סיפור בע\"פ בעקבות חוויה או קריאה","הצגת טיעון על נושא, טקסט או סוגיה","ניהול דיון בזוגות","עמידה מול קהל – הצגת נושא בפני הכיתה"],
    "הבעה בכתב": ["כתיבת תשובה כפסקה (עם נימוק ודוגמה)","כתיבת סיפור עלילה","כתיבת סיפור חוויה","כתיבת מכתב אישי","כתיבת מכתב רשמי","כתיבת פרסומת","כתיבת דיווח על התנסות לימודית","תיאור והסבר של תופעות, תהליכים והתנהגויות","כתיבת הוראות להפעלת אחרים","הבעת עמדה מנומקת","כתיבת עלילון","כתיבת רפלקציה"],
    "הבנת הנקרא": ["מענה על שאלות בממדי ההבנה השונים","הבנת מילים בהקשר","קריאת טקסטים עיוניים","הבנת מאזכרים","זיהוי קשרים לוגיים בטקסט","קישור לידע עולם כללי ולידע תחומי","הבנת מטרת הטקסט","התאמת דרכי הקריאה למטרות הקריאה","שימוש במילונים, אנציקלופדיות וכתבי עת לילדים","איתור טקסטים בספרייה","הפקת מידע מהטקסט","מציאת המידע הדרוש באמצעות מאפייני טקסט","זיהוי רכיבי מבנה בולטים בטקסט והבנת תפקידם","זיהוי היחסים הלוגיים בטקסט","זיהוי הרעיונות העיקריים בטקסט והנושא הנדון בו","ביצוע פעולות על פי הוראות כתובות","הבחנה בין עובדות ודעות בטקסט","גיבוש עמדה אישית מנומקת על הטקסט","דליית מידע רלוונטי משני מקורות מידע לפחות","הערכת אמינותו של המידע"],
    "לשון": ["הוראת לשון בהקשר לנושא ולאירועים אקטואליים","הוראת לשון בהקשר של טקסט","הכרת הערך המספרי של האותיות","חיפוש במילון עפ\"י סדר הא\"ב","הכרת תפקידם של סימני הפיסוק","שורשים ומשפחות מילים","סיומות זכר ונקבה, יחיד ורבים ויוצאי הדופן","התאמה במין ובמספר בין שמות, פעלים ותארים","שמות המספר – זכר ונקבה","ה\"א היידוע","ו\"ו החיבור","כינויי גוף","מילות יחס – הטיה נכונה ושימוש תקין","מילות הקישור – הכרת תפקידיהן ודרכי השימוש בהן","מילים נרדפות","מילים הפיכות","ביטויים, ניבים ופתגמים שכיחים","תרגול קריאה ללא ניקוד"],
    "קריאה וספרות": ["האזנה לסיפור בהמשכים מפי המורה","קריאה קולית שוטפת, מדויקת ומוטעמת","זיהוי דמויות וקורותיהן ביצירה","אפיון דמויות","ביטוי עמדה אישית כלפי הדמויות","הבנת קשרים של רצף זמנים וסיבתיות בין אירועים בעלילה","הבחנה בביטויי הומור ביצירות","הבחנה בין מציאות לדמיון במשלים ובסיפורים דמיוניים","הבחנה בין מה שנמסר ע\"י המספר לבין מה שנמסר ע\"י הדמויות","זיהוי המאפיינים הבולטים בשירים","קישור בין המאפיינים לבין משמעות השיר","הבחנה בשימוש ייחודי במילים ובצירופי מילים בשירה","גילוי משמעויות מפורשות וסמויות ביצירה","זיהוי נושאים, רעיונות ומסרים מרכזיים ביצירה","הרחבת משמעות היצירה","הבעת רשמים אישיים מהיצירה בע\"פ ובכתב","הבעת עמדות אישיות מנומקות על היצירה"]
  },
  "ה": {
    "שיח דבור": ["האזנה לדברי אחרים (פרשנות, הערכה ונקיטת עמדה)","פרשנות והערכה של התנהגות בלתי מילולית של הדובר","התייחסות לאופן ולצורת ההצגה של הדברים","השתתפות בשיחה ובדיון","הצגת רעיונות בשיחה, בדיבור ובהרצאה","מתן תשובות ענייניות לשאלות","דיווח ענייני","סיפור בע\"פ בעקבות חוויה או קריאה","שימוש בסיפור להדגמת הנאמר","הצגת טיעון על נושא, טקסט או סוגיה","ניהול דיון בזוגות","עמידה מול קהל – הצגת נושא"],
    "הבעה בכתב": ["כתיבת תשובה כפסקה (עם נימוק ודוגמה)","כתיבת סיפור עלילה","כתיבת סיפור חוויה","כתיבת עצומה","כתיבת ידיעה עיתונאית","דיווח על תהליכי למידה וחקירה","תיאור והסבר של תופעות, תהליכים והתנהגויות","כתיבת הוראות להפעלת אחרים","הבעת עמדה מנומקת","סיכום של מידע ממקור אחד לפחות","הפקת עבודה כתובה בעקבות תהליך חקר","כתיבת רפלקציה"],
    "הבנת הנקרא": ["מענה על שאלות בממדי ההבנה השונים","הבנת מילים בהקשר","קריאת טקסטים עיוניים","הבנת מאזכרים","קישור לידע עולם כללי ולידע תחומי","הבנת מטרת הטקסט","התאמת דרכי הקריאה למטרות הקריאה","שימוש במילונים, אנציקלופדיות וכתבי עת לילדים","איתור טקסטים בספרייה","הפקת מידע מהטקסט","מציאת המידע הדרוש באמצעות מאפייני טקסט","זיהוי רכיבי מבנה בולטים בטקסט והבנת תפקידם","זיהוי היחסים הלוגיים בטקסט והכרת מילות הקישור המתאימות","זיהוי הרעיונות העיקריים בטקסט והבחנה בין פרטים חשובים ולא חשובים","ביצוע פעולות על פי הוראות כתובות","הבחנה בין עובדות ודעות וזיהוי עמדת הכותב","גיבוש עמדה אישית מנומקת על הטקסט","דליית מידע ממספר מקורות בהתאם למטרות הלימודיות","הערכת אמינותו של המידע"],
    "לשון": ["הוראת לשון בהקשר","הערך המספרי של האותיות","חיפוש במילון","שימוש בסימני הפיסוק","שורשים ומשפחות מילים","סמיכות בלשון זכר ונקבה, ביידוע ובריבוי","מטבעות לשון שכיחות הבנויות בצורת סמיכות","שמות המספר – זכר ונקבה ושימוש תקין בהם","ה\"א היידוע וו\"ו החיבור – שימוש תקין","כינויי גוף ביחיד ורבים, זכר ונקבה","צורת הפעיל וצורת הסביל","שם הפועל ושם פעולה","כינוי קניין – צורות חבורות ופרודות","מילות יחס – הטיה נכונה ושימוש תקין","מילות הקישור – הכרת תפקידיהן ודרכי השימוש בהן","מילים נרדפות","מילים הפיכות","ביטויים, ניבים ופתגמים"],
    "קריאה וספרות": ["האזנה לסיפור בהמשכים מפי המורה","קריאה קולית שוטפת, רהוטה, מדויקת ומוטעמת","אפיון דמות","הבנת קשרים של רצף זמנים וסיבתיות בין אירועים בעלילה","הבחנה בביטויי הומור ביצירות","הבחנה בין יסודות בדויים לעובדות היסטוריות","הבחנה בין מספר בגוף ראשון למספר 'הכול יודע'","זיהוי המאפיינים הבולטים בשירים והקשר למשמעות השיר","הבחנה בשימוש ייחודי במילים ובצירופי מילים בשירה","הבחנה בלשון ציורית ובתרומתה למשמעות היצירה","גילוי משמעויות מפורשות וסמויות ביצירה","זיהוי נושאים, רעיונות ומסרים מרכזיים ביצירה","הרחבת משמעות היצירה","הבעת עמדות אישיות מנומקות על היצירה או על רכיבים בתוכה"]
  },
  "ו": {
    "שיח דבור": ["האזנה לדברי אחרים (פרשנות, הערכה ונקיטת עמדה)","פרשנות והערכה של התנהגות בלתי מילולית של הדובר","התייחסות לאופן ולצורת ההצגה של הדברים","השתתפות בשיחה ובדיון","הצגת רעיונות בשיחה, בדיבור ובהרצאה","מתן תשובות ענייניות לשאלות","דיווח ענייני","סיפור בע\"פ בעקבות חוויה או קריאה","שימוש בסיפור להדגמת הנאמר","הצגת טיעון על נושא, טקסט או סוגיה","ניהול דיון בזוגות","עמידה מול קהל – הצגת נושא"],
    "הבעה בכתב": ["כתיבת תשובה כפסקה (עם נימוק ודוגמה)","כתיבת סיפור עלילה","כתיבת סיפור חוויה","כתיבת מכתב בקשה","כתיבת עצומה","כתיבת כתבה עיתונאית","כתיבת ידיעה עיתונאית","כתיבת פרסומת","דיווח על תהליכי למידה וחקירה","תיאור והסבר של תופעות, תהליכים והתנהגויות","כתיבת הוראות להפעלת אחרים","הבעת עמדה מנומקת","הבעת עמדה בנושא שנוי במחלוקת וביסוסה","סיכום של מידע ממקור אחד לפחות","הפקת עבודה כתובה בעקבות תהליך חקר","כתיבת רפלקציה"],
    "הבנת הנקרא": ["מענה על שאלות בממדי ההבנה השונים","הבנת מילים בהקשר","קריאת טקסטים עיוניים","הבנת מאזכרים","קישור לידע עולם כללי ולידע תחומי","הבנת מטרת הטקסט","התאמת דרכי הקריאה למטרות הקריאה","שימוש במילונים, אנציקלופדיות וכתבי עת לילדים","איתור טקסטים בספרייה","הפקת מידע מהטקסט","מציאת המידע הדרוש באמצעות מאפייני טקסט","זיהוי רכיבי מבנה בולטים בטקסט והבנת תפקידם","זיהוי היחסים הלוגיים בטקסט והכרת השימוש במילות הקישור המתאימות","זיהוי הרעיונות העיקריים בטקסט והבחנה בין פרטים חשובים ולא חשובים","ביצוע פעולות על פי הוראות כתובות","הבחנה בין עובדות ודעות וזיהוי עמדת הכותב","גיבוש עמדה אישית מנומקת על הטקסט","דליית מידע ממספר מקורות בהתאם למטרות הלימודיות","הערכת אמינותו של המידע"],
    "לשון": ["הוראת לשון בהקשר לפרשת השבוע","הערך המספרי של האותיות","חיפוש במילון","שימוש בסימני הפיסוק","שורשים ומשפחות מילים","סמיכות בלשון זכר ובלשון נקבה, ביידוע ובריבוי","מטבעות לשון שכיחות הבנויות בצורת סמיכות","שמות המספר – זכר ונקבה ושימוש תקין בהם","ה\"א היידוע וו\"ו החיבור – שימוש תקין","כינויי גוף ביחיד ורבים, זכר ונקבה","שבעת בנייני הפועל - זיהוי ושימוש נכון","צורת הפעיל וצורת הסביל","שם הפועל ושם פעולה","כינוי קניין – צורות חבורות ופרודות","מילות יחס – הטיה נכונה ושימוש תקין","מילות הקישור – הכרת תפקידיהן ודרכי השימוש בהן","נושא ונשוא – הבחנה בין הפעולה לבין עושה הפעולה","מילים נרדפות","מילים הפיכות","ביטויים, ניבים ופתגמים"],
    "קריאה וספרות": ["האזנה לסיפור בהמשכים מפי המורה","קריאה קולית שוטפת, רהוטה, מדויקת ומוטעמת","אפיון דמות","הבנת קשרים של רצף זמנים וסיבתיות בין אירועים בעלילה","הבחנה בביטויי הומור ביצירות","הבחנה בין יסודות בדויים לעובדות היסטוריות","הבחנה בין מספר בגוף ראשון למספר 'הכול יודע'","זיהוי המאפיינים הבולטים בשירים והקשר למשמעות השיר","הבחנה בשימוש ייחודי במילים ובצירופי מילים בשירה","הבחנה בלשון ציורית ובתרומתה למשמעות היצירה","גילוי משמעויות מפורשות וסמויות ביצירה","זיהוי נושאים, רעיונות ומסרים מרכזיים ביצירה","הרחבת משמעות היצירה","הבעת עמדות אישיות מנומקות על היצירה או על רכיבים בתוכה","הבעת עמדה ביקורתית על תפיסות חברתיות וערכיות העולות מהיצירה"]
  },
  "ז": {
    "הבנת הנקרא": ["נסיבות השיח","הפקת מידע מכותרות","טקסטים למטרות שכנוע","פעולות סיכום","הפקת מידע מתרשימים","אחזור מידע בטבלה","השאלה כטקסט","השלמת תרשים זרימה","מיזוג מידע"],
    "סוגי טקסטים": ["ערכים מילוניים, אנציקלופדיים וויקיפדיים","מאמרים עיוניים במבנים לוגיים-רטוריים שקופים","מאמרי עמדה ושכנוע במבנה לוגי-רטורי שקוף","מכתבים למטרות שכנוע","מחקרים","דוחות","ידיעות עיתונאיות וכתבות","דפי מידע ועלוני מידע, הוראות והדרכה","דיאגרמות, טבלאות ותרשימים פשוטים"],
    "הבעה בכתב": ["תכנון תשובה, כתיבת תשובה ושכתובה","סיכום של מקור מידע אחד","כתיבת עמדה מנומקת","כתיבת טקסט שימושי","כתיבת כתבה לעיתון","כתיבה ליומן רשת","השוואה","כתיבה ממזגת"],
    "הבעה בעל-פה": ["קריאה בקול של טקסט מנוקד ובלתי מנוקד","השתתפות בשיחה או בדיון","הכרת מאפייני הפרזנטציה"],
    "לשון ומטה-לשון": ["ההגאים וסימני הכתב","הכרת שמות התנועות וקריאה מדויקת של טקסט מנוקד","מבנה המילה: שורש ותבנית","חלקי הדיבור","היכרות עם מערכת הפועל","הצירופים השמניים","ההבחנה שבין צירוף למשפט","סוגי משפטים","פירוק משפטים והרכבתם","היחסים הלוגיים ומילות הקישור","דרכי מסירת הדיבור","תפקידי סימני הפיסוק","המספר המונה לציון מניה ולציון תאריכים"],
    "אוצר מילים ומילונאות": ["אסטרטגיות לטיפול במילים שאינן מובנות","הבנת משמעויות של מילים בתוך הקשר","התאמת ההגדרה והמשמעות המילונית להקשר","דרכי החיפוש במילון","שימוש במאגרי מידע מקוונים"]
  },
  "ח": {
    "הבנת הנקרא": ["טקסטים למטרות שכנוע: זיהוי רכיבי מבנה בטקסט טיעון","ניסוח טענה וטענות נגד","אחזור מידע בטבלה לרבות ניסוח תבחינים"],
    "סוגי טקסטים (נוסף על ז')": ["מכתבי תגובה למערכת","יומני רשת (בלוגים וולוגים)","תעמולה ופרסומות","תגוביות","מאמרי דעה ושכנוע במבנים לוגיים-רטוריים שאינם שקופים","הודעות ומסרים בדוא\"ל וברשתות חברתיות","קריקטורות","דיאגרמות, טבלאות ותרשימים מורכבים"],
    "הבעה בכתב": ["כתיבה ממזגת על בסיס שני מקורות","כתיבת עמדה מנומקת בזיקה לטקסט אחד או יותר","מכתב ודוא\"ל רשמיים"],
    "הבעה בעל-פה": ["הכרת מאפייני הפרזנטציה","הצגת פרזנטציה"],
    "לשון ומטה-לשון": ["מערכת הפועל בגזרת השלמים: נטייה, מיון ויצירה של פעלים בתוך הקשר","משמעויות הפועל – פעיל וסביל: זיהוי, המרה והתפקיד הרטורי","גרעיני המשפט הפועלי: גרעין הנושא וגרעין הנשוא (הפועלי)","התאם תחבירי","המרה ממשפט פעיל למשפט סביל ולהפך","המספר הסודר"],
    "אוצר מילים ומילונאות": ["מבנה ההגדרה: ההבחנה בין הפירוש לבין הדוגמה והמובאה","סוגי הגדרות: הגדרה על דרך ההכללה וההבחנה, הגדרה על דרך הנרדפות והניגודיות","פרטים דקדוקיים במילון: מין דקדוקי, חלקי דיבור, נטייה ושורש","יחסי מילים ומשמעים: יחסי נרדפות, ניגודיות והיכללות"]
  },
  "ט": {
    "הבנת הנקרא (נוסף על ז-ח)": ["אחזור מידע בטבלה – עד חמישה פריטים מושווים","ניתוח, מיפוי ובנייה של תרשימי זרימה על פי היסודות המארגנים בטקסטים","דגש על חיפוש מידע בכמה מקורות טקסטואליים","מיזוג מידע מכמה מקורות","הערכת המהימנות והאיכות של המידע","התמודדות עם קונפליקטים בין הרעיונות ובין הכותבים"],
    "הבעה בכתב": ["כתיבת טקסטים ברצף כרונולוגי","כתיבת טקסטים ברצף סיבה ותוצאה","כתיבת טקסטים ברצף בעיה ופתרונה","כתיבת טקסטים ברצף תופעה, גורמיה והשפעותיה","כתיבת השוואה"],
    "הבעה בעל-פה": ["המשך תרגול והעמקה בנושאים שנלמדו בכיתות ז-ח","הצגת פרזנטציה (המשך מכיתה ח')"],
    "לשון ומטה-לשון": ["מערכת הפועל בגזרת השלמים לרבות שורשים בעלי ארבעה עיצורי שורש","עקרון התצורה המסורגת לעומת התצורה הקווית","משמעויות משקלים נפוצים","משמעויות צורני הגזירה הסופיים הנפוצים","סוגי המשפטים: פשוט, איחוי (מחובר) ומורכב","בניית משפט משני משפטים והמרה בין סוגי המשפטים","הפיסוק התקין: נקודה, פסיק, סימן שאלה, סימן קריאה, נקודתיים ומירכאות","המספר הסתמי"],
    "אוצר מילים ומילונאות": ["חזרה על נושאי הלימוד ועיסוק שיטתי לצד עיסוק מזדמן בהם"]
  }
};

const grades = ["ב","ג","ד","ה","ו","ז","ח","ט"];

const templates = [
  { id: "presentation-lesson", title: "מצגת הוראה אינטראקטיבית", desc: "מצגת מקיפה: פתיחה, טקסט אינטראקטיבי, המחשה ויזואלית ותרגול.", type: "presentation", icon: "presentation", defaults: { grade: "ה", vocalization: "partial", detail: "detailed", questionType: "mixed" } },
  { id: "reading-comp", title: "דף עבודה: הבנת הנקרא", desc: "דף עבודה אינטראקטיבי המבוסס על טקסט, כולל שאלות הבנה ולשון.", type: "worksheet", icon: "bookopen", defaults: { grade: "ד", vocalization: "full", questionCount: 10, questionType: "mixed" } },
  { id: "grammar-middle", title: "דף עבודה: לשון לחטיבה", desc: "תרגול נושאי לשון ותחביר המותאמים לכיתות ז–ט.", type: "worksheet", icon: "shapes", defaults: { grade: "ח", vocalization: "none", questionCount: 12, questionType: "multiple_choice" } },
];

const colorSchemes = {
  emerald: { name: "ירוק", dot: "bg-emerald-500", ring: "ring-emerald-200", bg: "bg-emerald-50", text: "text-emerald-700", btn: "bg-emerald-600 hover:bg-emerald-700", btnShadow: "shadow-emerald-600/20" },
  indigo: { name: "כחול", dot: "bg-indigo-500", ring: "ring-indigo-200", bg: "bg-indigo-50", text: "text-indigo-700", btn: "bg-indigo-600 hover:bg-indigo-700", btnShadow: "shadow-indigo-600/20" },
  rose: { name: "ורוד", dot: "bg-rose-500", ring: "ring-rose-200", bg: "bg-rose-50", text: "text-rose-700", btn: "bg-rose-600 hover:bg-rose-700", btnShadow: "shadow-rose-600/20" },
  amber: { name: "כתום", dot: "bg-amber-500", ring: "ring-amber-200", bg: "bg-amber-50", text: "text-amber-700", btn: "bg-amber-600 hover:bg-amber-700", btnShadow: "shadow-amber-600/20" },
  slate: { name: "אפור", dot: "bg-slate-500", ring: "ring-slate-200", bg: "bg-slate-100", text: "text-slate-700", btn: "bg-slate-700 hover:bg-slate-800", btnShadow: "shadow-slate-700/20" },
};

// ─── Prompt Builders ───
function buildWorksheetPrompt(input) {
  const vocLabel = input.vocalization === "full" ? "חובה לנקד את כל הטקסט, השאלות והתשובות בניקוד מלא ותקני" : input.vocalization === "partial" ? "יש להשתמש בניקוד חלקי בטקסט ובשאלות" : "ללא ניקוד";
  const goalsStr = input.goals.join(", ");
  const qCount = input.questionCount || 10;
  const halfQ = Math.ceil(qCount / 2);
  const qTypeDesc = input.questionType === "mixed" ? "השאלות יהיו משולבות: חלקן שאלות רב-ברירה (אמריקאיות) וחלקן שאלות פתוחות הדורשות כתיבת תשובה." : input.questionType === "fill_in_the_blank" ? "כל השאלות יהיו מסוג השלמת משפטים (מחסן מילים או השלמה חופשית)." : input.questionType === "open_ended" ? "כל השאלות יהיו שאלות פתוחות הדורשות כתיבה מעמיקה." : "כל השאלות יהיו מסוג רב-ברירה (אמריקאיות) בלבד.";

  return `פעל כמפתח Frontend מומחה, מעצב UI/UX ומומחה לפדגוגיה של החינוך הלשוני לכיתה ${input.grade}.
המשימה שלך היא ליצור דף עבודה אינטראקטיבי המבוסס על קובץ HTML יחיד (SPA) עבור תלמידי כיתה ${input.grade}.

נתוני הבסיס:
נושא: ${input.goalDetails || goalsStr} - יש להציג את הטקסט בחלקו העליון של הדף.
שכבת גיל: כיתה ${input.grade} - ${vocLabel}.
מיומנות נלמדת: ${goalsStr}.
${input.sourceText ? `
טקסט המקור (חובה להשתמש בטקסט זה כבסיס לדף העבודה):
"""
${input.sourceText}
"""
` : ""}
מבנה דף העבודה:
1. אזור קריאה: הצגת הטקסט הנלמד בצורה קריאה, גדולה ומרווחת בראש הדף. הטקסט צריך להיות מותאם לרמה של כיתה ${input.grade}.
2. אזור השאלות: יצירת חידון/שאלון אינטראקטיבי המכיל בדיוק ${qCount} שאלות.

חלוקת השאלות (חובה):
- שאלות 1-${halfQ} (הבנת הנקרא): שאלות התייחסות לתוכן הטקסט (למשל איתור מידע מפורש, הסקת מסקנות פשוטה מתוך הטקסט).
- שאלות ${halfQ + 1}-${qCount} (מיומנות מבנה הטקסט ולשון): שאלות הבוחנות את הבנת המבנה או נושאי לשון הקשורים לכיתה ${input.grade} (למשל: ${goalsStr}).

אינטראקטיביות ומשוב (JavaScript):
- ${qTypeDesc}
- על התלמיד לסמן את התשובה הנכונה או להקליד תשובה.
- משוב מיידי: בעת לחיצה על תשובה או הגשה, התשובה תיצבע בירוק (אם נכונה) עם אנימציה משמחת, או באדום (אם שגויה).
- בסיום כל השאלות, יופיע כפתור "סיימתי! בדקו אותי" שיציג ציון סופי באחוזים וטקסט מעודד מותאם לילדים.

דרישות עיצוב (חובה):
- ערכת צבעים: ${colorSchemes[input.colorScheme]?.name || "ירוק"}.
- גופן: ${input.fontFamily || "Assistant"} מ-Google Fonts.
- גודל פונט: ${input.fontSize === "small" ? "קטן (14px)" : input.fontSize === "large" ? "גדול (20px)" : "בינוני (16px)"}.

דרישות טכניות (חובה):
- קובץ יחיד: כל הקוד (HTML, CSS, JS) חייב להיות בקובץ .html אחד בלבד.
- עיצוב: שימוש בספריית Tailwind CSS (דרך CDN). עיצוב ידידותי, צבעוניות רכה, רווחים גדולים.
- התאמה לשפה: הגדרת dir="rtl" ו-lang="he" בתגית ה-HTML.
- רספונסיביות: התאמה מלאה למסכי מחשב וטאבלט/טלפון.

אנא צור את הקוד המלא, המוכן להפעלה, המכיל גם את הטקסט עצמו וגם את ${qCount} השאלות האינטראקטיביות.`;
}

function buildPresentationPrompt(input) {
  const vocShort = input.vocalization === "full" ? "(עם ניקוד מלא)" : input.vocalization === "partial" ? "(עם ניקוד חלקי)" : "(ללא ניקוד)";
  const goalsStr = input.goals.join(", ");
  const detailLevel = input.detail === "short" ? "מצגת קצרה וממוקדת (4-5 שקפים)" : input.detail === "very_detailed" ? "מצגת מפורטת מאוד ומקיפה (10 שקפים לפחות)" : input.detail === "custom" ? `מצגת מותאמת אישית בת ${input.slideCount || 6} שקפים` : "מצגת מפורטת (6-8 שקפים)";

  return `תפקיד: פעל כמפתח Frontend מומחה, מעצב UI/UX ומומחה לפדגוגיה וחינוך לשוני.
המשימה שלך היא ליצור אפליקציית רשת אינטראקטיבית בעמוד אחד (SPA) המשמשת כמצגת עבור תלמידי כיתה ${input.grade}.

נתוני השיעור:
שכבת גיל: כיתה ${input.grade} ${vocShort}.
המטרה השפתית / מיומנות: ${goalsStr}.
נושא השיעור: ${input.goalDetails || goalsStr}.
רמת פירוט: ${detailLevel}.
${input.sourceText ? `טקסט המקור (חובה להשתמש בטקסט זה כבסיס לשיעור):
"""
${input.sourceText}
"""` : `טקסט המקור: אנא חבר טקסט מידעי/סיפורי קצר ומרתק בנושא השיעור, המותאם לרמה של כיתה ${input.grade} ומכיל הזדמנויות לתרגול המיומנות המבוקשת.`}

מבנה המצגת האינטראקטיבית (חובה לכלול את כל החלקים הבאים בקובץ HTML יחיד):
1. אזור פתיחה (Header): כותרת מזמינה, תת-כותרת, והגדרת מטרת השיעור (מה נלמד היום) בשפה ידידותית.
2. קריאה אינטראקטיבית: הצגת הטקסט בצורה קריאה. חובה לשלב מנגנון JavaScript אינטראקטיבי (כמו כפתור "מצב קסם" או "זכוכית מגדלת") שבלחיצה עליו מדגיש או משנה אלמנטים בטקסט שקשורים למיומנות הנלמדת.
3. המחשה ויזואלית: שימוש ב-Chart.js או אלמנטים גרפיים של Tailwind כדי להציג נתון מתוך הטקסט, או יצירת תרשים זרימה/כרטיסיות HTML מעוצבות שממחישות את התוכן.
4. הוראת המיומנות: אזור המפרק את המיומנות לשלבים ברורים. יש להשתמש באלמנטים ויזואליים כמו כרטיסיות נגלות (Hover) או לחצנים המציגים מידע.
5. תרגול עצמי (Quiz): 3-4 שאלות אינטראקטיביות מבוססות על הטקסט והמיומנות. על התלמיד ללחוץ על התשובה הנכונה ולקבל משוב מיידי.
6. סיכום: משפט סיכום מעודד וסגירת השיעור.

דרישות עיצוב (חובה):
- ערכת צבעים: ${colorSchemes[input.colorScheme]?.name || "ירוק"}.
- גופן: ${input.fontFamily || "Assistant"} מ-Google Fonts.
- גודל פונט: ${input.fontSize === "small" ? "קטן" : input.fontSize === "large" ? "גדול" : "בינוני"}.

דרישות טכניות (קריטי להצלחה):
- קובץ יחיד: הקוד כולו (HTML, CSS, JavaScript) חייב להיות בקובץ .html אחד בלבד.
- ספריות: השתמש ב-Tailwind CSS (דרך CDN). אם נדרש גרף, השתמש ב-Chart.js.
- עיצוב ו-UI: העיצוב חייב להיות נקי, מודרני, מותאם לתלמידים. רקע בהיר. הוסף אנימציות CSS עדינות.
- טיפוגרפיה: השתמש בפונטים Assistant ו-Heebo מגוגל פונטס. הגדר dir="rtl" ו-lang="he" בתגית ה-HTML.
- רספונסיביות: היישום חייב להיות רספונסיבי לחלוטין.

אנא ייצר את קובץ ה-HTML המלא כעת.`;
}

// ─── Step Indicator ───
function StepBar({ current, total }) {
  return (
    <div className="flex items-center gap-1 w-full max-w-xs mx-auto my-6">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${i <= current ? "bg-emerald-500" : "bg-slate-200"}`} />
      ))}
    </div>
  );
}

// ─── Main App ───
export default function EduGenPrompt() {
  const [step, setStep] = useState(0); // 0=templates, 1=grade, 2=domain, 3=skills, 4=customize, 5=prompt
  const [activityType, setActivityType] = useState("presentation");
  const [grade, setGrade] = useState("");
  const [domain, setDomain] = useState("");
  const [goals, setGoals] = useState([]);
  const [goalDetails, setGoalDetails] = useState("");
  const [vocalization, setVocalization] = useState("none");
  const [fontSize, setFontSize] = useState("medium");
  const [fontFamily, setFontFamily] = useState("Assistant");
  const [colorScheme, setColorScheme] = useState("emerald");
  const [questionCount, setQuestionCount] = useState(10);
  const [questionType, setQuestionType] = useState("mixed");
  const [detail, setDetail] = useState("detailed");
  const [slideCount, setSlideCount] = useState(6);
  const [copied, setCopied] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [showPrevious, setShowPrevious] = useState(false);
  const [sourceText, setSourceText] = useState("");
  const [suggestedGoals, setSuggestedGoals] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const promptRef = useRef(null);

  // Handle file upload - extract text from file
  const handleFileUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    setUploadedFileName(file.name);
    setSuggestedGoals([]);

    // For text-based files, read directly
    if (file.type.startsWith("text/") || file.name.endsWith(".txt") || file.name.endsWith(".md") || file.name.endsWith(".html") || file.name.endsWith(".htm") || file.name.endsWith(".rtf")) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        const text = ev.target.result;
        // Strip HTML tags if it's an HTML file
        const clean = file.name.endsWith(".html") || file.name.endsWith(".htm")
          ? text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
          : text;
        setSourceText(clean);
      };
      reader.readAsText(file, "UTF-8");
      return;
    }

    // For PDFs and Word docs - read as base64 and send to Claude for extraction
    if (file.name.endsWith(".pdf") || file.name.endsWith(".doc") || file.name.endsWith(".docx")) {
      const reader = new FileReader();
      reader.onload = async function(ev) {
        const base64 = ev.target.result.split(",")[1];
        setIsAnalyzing(true);
        setAnalysisError("");
        try {
          const mediaType = file.name.endsWith(".pdf") ? "application/pdf"
            : file.name.endsWith(".docx") ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            : "application/msword";
          const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
            body: JSON.stringify({
              model: "claude-sonnet-4-20250514",
              max_tokens: 4000,
              messages: [{
                role: "user",
                content: [
                  { type: "document", source: { type: "base64", media_type: mediaType, data: base64 } },
                  { type: "text", text: "חלץ את כל הטקסט מהמסמך הזה והחזר אותו כטקסט רגיל בלבד, ללא הערות או הסברים. שמור על סדר הפסקאות." }
                ]
              }]
            })
          });
          const data = await response.json();
          const extractedText = (data.content || []).map(function(c) { return c.text || ""; }).join("");
          if (extractedText.trim()) {
            setSourceText(extractedText.trim());
          } else {
            setAnalysisError("לא הצלחתי לחלץ טקסט מהקובץ. נסי להדביק את הטקסט ידנית.");
          }
        } catch (err) {
          console.error("File extraction error:", err);
          setAnalysisError("שגיאה בקריאת הקובץ. נסי להדביק את הטקסט ידנית.");
        } finally {
          setIsAnalyzing(false);
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    // Fallback - try as text
    const reader = new FileReader();
    reader.onload = function(ev) {
      setSourceText(ev.target.result || "");
    };
    reader.readAsText(file, "UTF-8");
  };

  // Analyze text with Claude API to suggest goals
  const analyzeText = async () => {
    if (!sourceText.trim() || !grade || !domain) return;
    setIsAnalyzing(true);
    setAnalysisError("");
    setSuggestedGoals([]);
    try {
      const allSkills = [...skills];
      previousGradeSkills.forEach(pg => allSkills.push(...pg.skills));
      const skillsList = allSkills.map((s, i) => (i + 1) + ". " + s).join("\n");

      const userPrompt = [
        "אתה מומחה לחינוך לשוני בישראל. קיבלת טקסט שמורה רוצה ללמד בכיתה " + grade + ".",
        "",
        "הטקסט:",
        '"""',
        sourceText.slice(0, 3000),
        '"""',
        "",
        "להלן רשימת המיומנויות האפשריות בתחום " + JSON.stringify(domain) + " לכיתה " + grade + " ולכיתות קודמות:",
        skillsList,
        "",
        "נתח את הטקסט וזהה אילו מיומנויות מהרשימה הזו הטקסט מזמן ומאפשר לתרגל.",
        "החזר תשובה כ-JSON בלבד (ללא backticks או markdown), בפורמט:",
        JSON.stringify({suggestions: [{skill: "שם המיומנות המדויק מהרשימה", reason: "הסבר קצר"}]})
      ].join("\n");

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: userPrompt }]
        })
      });
      const data = await response.json();
      const rawText = (data.content || []).map(function(c) { return c.text || ""; }).join("");
      const cleaned = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      if (parsed.suggestions && Array.isArray(parsed.suggestions)) {
        setSuggestedGoals(parsed.suggestions);
      }
    } catch (err) {
      console.error("Analysis error:", err);
      setAnalysisError("לא הצלחתי לנתח את הטקסט. נסי שוב.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Grade ordering for "previous grades" logic
  const gradeOrder = ["ב","ג","ד","ה","ו","ז","ח","ט"];
  const gradeIndex = gradeOrder.indexOf(grade);

  const domains = grade ? Object.keys(curriculumMap[grade] || {}) : [];
  const skills = grade && domain ? (curriculumMap[grade]?.[domain] || []) : [];

  // Find matching skills from previous grades for the same/similar domain
  const getPreviousGradeSkills = () => {
    if (!grade || !domain || gradeIndex <= 0) return [];
    const result = [];
    // Domain name matching: try exact match, then partial
    const findMatchingDomain = (g) => {
      const gDomains = Object.keys(curriculumMap[g] || {});
      // Exact match
      if (gDomains.includes(domain)) return domain;
      // Partial match: "הבנת הנקרא" matches "הבנת הנקרא (נוסף על ז-ח)"
      const domainBase = domain.split("(")[0].trim();
      for (const d of gDomains) {
        const dBase = d.split("(")[0].trim();
        if (dBase === domainBase || domainBase.includes(dBase) || dBase.includes(domainBase)) return d;
      }
      return null;
    };
    for (let i = gradeIndex - 1; i >= 0; i--) {
      const prevGrade = gradeOrder[i];
      const matchedDomain = findMatchingDomain(prevGrade);
      if (matchedDomain) {
        const prevSkills = curriculumMap[prevGrade][matchedDomain] || [];
        // Filter out skills already in current grade
        const currentSkills = new Set(skills);
        const uniqueSkills = prevSkills.filter(s => !currentSkills.has(s));
        if (uniqueSkills.length > 0) {
          result.push({ grade: prevGrade, skills: uniqueSkills });
        }
      }
    }
    return result;
  };
  const previousGradeSkills = getPreviousGradeSkills();
  const cs = colorSchemes[colorScheme] || colorSchemes.emerald;

  const reset = () => { setStep(0); setGrade(""); setDomain(""); setGoals([]); setGoalDetails(""); setActivityType("presentation"); setVocalization("none"); setFontSize("medium"); setQuestionCount(10); setQuestionType("mixed"); setDetail("detailed"); setSlideCount(6); setPrompt(""); setCopied(false); setShowPrevious(false); setSourceText(""); setSuggestedGoals([]); setAnalysisError(""); setUploadedFileName(""); };

  const applyTemplate = (t) => {
    setActivityType(t.type);
    setGrade(t.defaults.grade || "");
    setVocalization(t.defaults.vocalization || "none");
    setQuestionCount(t.defaults.questionCount || 10);
    setQuestionType(t.defaults.questionType || "mixed");
    setDetail(t.defaults.detail || "detailed");
    setDomain(""); setGoals([]); setGoalDetails("");
    setStep(1);
  };

  const generatePrompt = () => {
    const input = { grade, goals, goalDetails, vocalization, fontSize, fontFamily, colorScheme, questionCount, questionType, detail, slideCount, sourceText: sourceText.trim() };
    const p = activityType === "worksheet" ? buildWorksheetPrompt(input) : buildPresentationPrompt(input);
    setPrompt(p);
    setStep(5);
  };

  const copyPrompt = () => {
    try {
      // Fallback method that works in artifacts
      const textarea = document.createElement("textarea");
      textarea.value = prompt;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.top = "-9999px";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(function() { setCopied(false); }, 2500);
    } catch (e) {
      // Try modern API as backup
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(prompt).then(function() {
          setCopied(true);
          setTimeout(function() { setCopied(false); }, 2500);
        });
      }
    }
  };

  const canProceedToPrompt = grade && goals.length > 0;

  // ─── Template Selection ───
  if (step === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans" dir="rtl" style={{ fontFamily: "'Assistant', 'Heebo', sans-serif" }}>
        <link href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700;800&family=Heebo:wght@400;700;800&display=swap" rel="stylesheet" />

        <header className="border-b border-slate-100 bg-white/80 backdrop-blur-lg sticky top-0 z-20">
          <div className="max-w-3xl mx-auto px-5 h-14 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center text-white"><Sparkles className="w-5 h-5" /></div>
              <span className="text-lg font-extrabold tracking-tight">EduGen <span className="text-emerald-600 text-xs font-semibold">Prompt</span></span>
            </div>
            <span className="text-xs text-slate-400 font-medium">כיתות ב–ט &middot; חינוך לשוני</span>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-5 py-10 space-y-10">
          <div className="text-center space-y-3">
            <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">מחולל פרומפטים לשיעורי שפה</h1>
            <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">בחרי תבנית מוכנה או התחילי מאפס. הדביקי טקסט, בחרי מטרות — והאפליקציה תייצר פרומפט מדויק שתוכלי להדביק בכל AI.</p>
          </div>

          <div className="grid gap-4">
            {templates.map(t => (
              <button key={t.id} onClick={() => applyTemplate(t)} className="group text-right bg-white border border-slate-200 rounded-2xl p-5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-100/50 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 group-hover:bg-emerald-100 transition-colors shrink-0">
                    {t.icon === "presentation" && <Columns className="w-6 h-6" />}
                    {t.icon === "bookopen" && <BookOpen className="w-6 h-6" />}
                    {t.icon === "shapes" && <Shapes className="w-6 h-6" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-sm">{t.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{t.desc}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">{t.type === "presentation" ? "מצגת" : "דף עבודה"}</span>
                      <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md">כיתה {t.defaults.grade}</span>
                    </div>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 shrink-0 mt-1 transition-colors" />
                </div>
              </button>
            ))}
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
            <div className="relative flex justify-center"><span className="bg-white px-4 text-xs text-slate-400 font-medium">או</span></div>
          </div>

          <button onClick={() => { reset(); setStep(1); }} className="w-full bg-slate-900 text-white rounded-2xl p-4 font-bold text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" /> התחל מאפס
          </button>
        </main>
      </div>
    );
  }

  // ─── Wizard Steps 1-4 ───
  if (step >= 1 && step <= 4) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans" dir="rtl" style={{ fontFamily: "'Assistant', 'Heebo', sans-serif" }}>
        <link href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700;800&family=Heebo:wght@400;700;800&display=swap" rel="stylesheet" />

        <header className="border-b border-slate-100 bg-white/80 backdrop-blur-lg sticky top-0 z-20">
          <div className="max-w-3xl mx-auto px-5 h-14 flex items-center justify-between">
            <button onClick={reset} className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors">
              <ChevronRight className="w-4 h-4" /> חזרה
            </button>
            <span className="text-xs text-slate-400 font-medium">שלב {step} מתוך 4</span>
          </div>
        </header>

        <main className="max-w-2xl mx-auto px-5 py-8">
          <StepBar current={step - 1} total={4} />

          {/* Step 1: Grade + Type */}
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in">
              <div className="text-center space-y-2">
                <GraduationCap className="w-10 h-10 text-emerald-500 mx-auto" />
                <h2 className="text-2xl font-extrabold text-slate-900">בחירת כיתה וסוג</h2>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">סוג פעילות</label>
                <div className="grid grid-cols-2 gap-3">
                  {[["presentation","מצגת הוראה"],["worksheet","דף עבודה"]].map(([v,l]) => (
                    <button key={v} onClick={() => setActivityType(v)} className={`p-4 rounded-2xl border-2 text-sm font-bold transition-all ${activityType === v ? "bg-emerald-50 border-emerald-500 text-emerald-700" : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"}`}>
                      {v === "presentation" ? <Columns className="w-5 h-5 mx-auto mb-2" /> : <FileText className="w-5 h-5 mx-auto mb-2" />}
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">כיתה</label>
                <div className="grid grid-cols-4 gap-2">
                  {grades.map(g => (
                    <button key={g} onClick={() => { setGrade(g); setDomain(""); setGoals([]); }} className={`py-3 rounded-xl text-sm font-bold border-2 transition-all ${grade === g ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20" : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={() => grade && setStep(2)} disabled={!grade} className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold text-sm disabled:opacity-30 transition-all hover:bg-slate-800">
                המשך
              </button>
            </div>
          )}

          {/* Step 2: Domain */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="text-center space-y-2">
                <BookOpen className="w-10 h-10 text-indigo-500 mx-auto" />
                <h2 className="text-2xl font-extrabold text-slate-900">תחום לימוד</h2>
                <p className="text-xs text-slate-400">כיתה {grade}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {domains.map(d => (
                  <button key={d} onClick={() => { setDomain(d); setGoals([]); setShowPrevious(false); setSuggestedGoals([]); setUploadedFileName(""); setStep(3); }} className={`p-4 rounded-2xl border-2 text-sm font-bold text-right transition-all ${domain === d ? "bg-indigo-50 border-indigo-500 text-indigo-700" : "bg-white border-slate-200 text-slate-600 hover:border-indigo-200"}`}>
                    {d}
                  </button>
                ))}
              </div>

              <button onClick={() => setStep(1)} className="w-full py-3 text-slate-500 text-sm font-bold hover:text-slate-900 transition-colors">
                <ChevronRight className="w-4 h-4 inline ml-1" /> חזרה
              </button>
            </div>
          )}

          {/* Step 3: Skills */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <Lightbulb className="w-10 h-10 text-amber-500 mx-auto" />
                <h2 className="text-2xl font-extrabold text-slate-900">טקסט ומיומנויות</h2>
                <p className="text-xs text-slate-400">כיתה {grade} &middot; {domain}</p>
              </div>

              {/* API Key Section */}
              {!apiKey && (
                <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-start gap-2">
                    <Settings2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-indigo-800 leading-relaxed">
                      <p className="font-bold">לניתוח טקסט אוטומטי נדרש מפתח Anthropic API</p>
                      <p className="text-indigo-600 mt-1">ניתן לבחור מיומנויות גם ידנית ללא מפתח.</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      placeholder="sk-ant-..."
                      value={apiKey}
                      onChange={e => saveApiKey(e.target.value)}
                      className="flex-1 px-3 py-2 bg-white border border-indigo-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-300 font-mono"
                      dir="ltr"
                    />
                  </div>
                </div>
              )}
              {apiKey && (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                  <span className="text-[11px] text-emerald-700 font-bold flex items-center gap-1.5"><Check className="w-3.5 h-3.5" /> מפתח API מוגדר — ניתוח טקסט פעיל</span>
                  <button onClick={() => { setShowApiKeyInput(!showApiKeyInput); }} className="text-[10px] text-emerald-600 font-bold hover:underline">{showApiKeyInput ? "סגור" : "שנה"}</button>
                </div>
              )}
              {apiKey && showApiKeyInput && (
                <input
                  type="password"
                  value={apiKey}
                  onChange={e => saveApiKey(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-300 font-mono"
                  dir="ltr"
                />
              )}

              {/* Text Input Area */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    טקסט לשיעור (אופציונלי)
                  </label>
                  {sourceText.trim() && (
                    <button onClick={() => { setSourceText(""); setSuggestedGoals([]); setUploadedFileName(""); }} className="text-[10px] text-rose-500 font-bold hover:underline">נקה</button>
                  )}
                </div>

                {/* Upload or paste toggle */}
                {!sourceText.trim() ? (
                  <div className="space-y-3">
                    {isAnalyzing && uploadedFileName ? (
                      <div className="flex flex-col items-center justify-center gap-3 py-8 border-2 border-amber-200 bg-amber-50/50 rounded-xl">
                        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
                        <div className="text-center">
                          <p className="text-sm font-bold text-slate-700">מחלץ טקסט מהקובץ...</p>
                          <p className="text-xs text-slate-400 mt-1">{uploadedFileName}</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <textarea
                          value={sourceText}
                          onChange={e => setSourceText(e.target.value)}
                          placeholder="הדביקי כאן את הטקסט שברצונך ללמד..."
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm leading-relaxed resize-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 outline-none transition-all"
                          rows={3}
                          dir="rtl"
                        />
                        <div className="relative">
                          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
                          <div className="relative flex justify-center"><span className="bg-gradient-to-b from-slate-50 to-white px-3 text-[10px] text-slate-400 font-medium">או</span></div>
                        </div>
                        <label className="flex items-center justify-center gap-2 w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-sm font-bold text-slate-500 hover:border-amber-300 hover:text-amber-600 hover:bg-amber-50/30 transition-all cursor-pointer">
                          <input
                            type="file"
                            accept=".txt,.doc,.docx,.pdf,.rtf,.html,.htm,.md"
                            className="hidden"
                            onChange={handleFileUpload}
                          />
                          <BookOpen className="w-4 h-4" />
                          העלי קובץ טקסט מהמחשב
                        </label>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {uploadedFileName && (
                      <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <FileText className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs font-bold text-emerald-800 truncate flex-1">{uploadedFileName}</span>
                        <span className="text-[10px] text-emerald-600">{sourceText.length} תווים</span>
                      </div>
                    )}
                    <textarea
                      value={sourceText}
                      onChange={e => setSourceText(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm leading-relaxed resize-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 outline-none transition-all"
                      rows={5}
                      dir="rtl"
                    />
                  </div>
                )}

                {sourceText.trim().length > 20 && apiKey && (
                  <button
                    onClick={analyzeText}
                    disabled={isAnalyzing}
                    className="w-full py-3 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-all shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isAnalyzing ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> מנתח את הטקסט...</>
                    ) : (
                      <><Sparkles className="w-4 h-4" /> נתח טקסט והצע מטרות שפתיות</>
                    )}
                  </button>
                )}
                {sourceText.trim().length > 20 && !apiKey && (
                  <p className="text-xs text-indigo-500 font-medium text-center">הזיני מפתח API למעלה כדי לנתח את הטקסט אוטומטית</p>
                )}
                {analysisError && <p className="text-xs text-rose-500 font-medium">{analysisError}</p>}
              </div>

              {/* AI Suggested Goals */}
              {suggestedGoals.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    <label className="text-xs font-bold text-amber-700">מטרות שהטקסט מזמן</label>
                    <span className="text-[10px] text-amber-500">({suggestedGoals.length})</span>
                  </div>
                  <div className="space-y-1.5 max-h-56 overflow-y-auto p-1">
                    {suggestedGoals.map((sg, i) => {
                      const sel = goals.includes(sg.skill);
                      return (
                        <button
                          key={i}
                          onClick={() => setGoals(sel ? goals.filter(g => g !== sg.skill) : [...goals, sg.skill])}
                          className={`w-full text-right px-4 py-3 rounded-xl border-2 text-sm transition-all ${sel ? "bg-amber-50 border-amber-400 text-amber-900 font-bold" : "bg-amber-50/50 border-amber-200 text-slate-700 hover:border-amber-300"}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-1.5">
                                {sel && <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
                                <span className="font-semibold">{sg.skill}</span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{sg.reason}</p>
                            </div>
                            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Separator if we have suggestions */}
              {suggestedGoals.length > 0 && (
                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
                  <div className="relative flex justify-center"><span className="bg-gradient-to-b from-slate-50 to-white px-3 text-[10px] text-slate-400 font-medium">או בחרי ידנית מתוכנית הלימודים</span></div>
                </div>
              )}

              {/* Current grade skills */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <label className="text-xs font-bold text-slate-500">נושאי כיתה {grade}</label>
                  <span className="text-[10px] text-slate-400">({skills.length})</span>
                </div>
                <div className="space-y-1.5 max-h-52 overflow-y-auto p-1">
                  {skills.map(s => {
                    const sel = goals.includes(s);
                    const isSuggested = suggestedGoals.some(sg => sg.skill === s);
                    return (
                      <button key={s} onClick={() => setGoals(sel ? goals.filter(g => g !== s) : [...goals, s])} className={`w-full text-right px-4 py-3 rounded-xl border-2 text-sm transition-all flex items-center justify-between gap-3 ${sel ? "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold" : "bg-white border-slate-100 text-slate-600 hover:border-slate-200"}`}>
                        <span className="flex items-center gap-1.5">
                          {isSuggested && <Sparkles className="w-3 h-3 text-amber-400" />}
                          {s}
                        </span>
                        {sel && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Previous grades skills */}
              {previousGradeSkills.length > 0 && (
                <div>
                  <button onClick={() => setShowPrevious(!showPrevious)} className="flex items-center gap-2 w-full text-right group mb-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-400" />
                    <label className="text-xs font-bold text-indigo-600 cursor-pointer group-hover:text-indigo-800 transition-colors">
                      נושאים מכיתות קודמות
                    </label>
                    <span className="text-[10px] text-slate-400">({previousGradeSkills.reduce((sum, g) => sum + g.skills.length, 0)})</span>
                    <ChevronLeft className={`w-3.5 h-3.5 text-indigo-400 transition-transform ${showPrevious ? "rotate-[-90deg]" : ""}`} />
                  </button>
                  {showPrevious && (
                    <div className="space-y-4 pr-3 border-r-2 border-indigo-100">
                      {previousGradeSkills.map(pg => (
                        <div key={pg.grade}>
                          <div className="text-[11px] font-bold text-indigo-500 mb-1.5 flex items-center gap-1.5">
                            <GraduationCap className="w-3.5 h-3.5" />
                            כיתה {pg.grade}
                          </div>
                          <div className="space-y-1.5 max-h-48 overflow-y-auto">
                            {pg.skills.map(s => {
                              const sel = goals.includes(s);
                              return (
                                <button key={s} onClick={() => setGoals(sel ? goals.filter(g => g !== s) : [...goals, s])} className={`w-full text-right px-3 py-2.5 rounded-lg border text-xs transition-all flex items-center justify-between gap-2 ${sel ? "bg-indigo-50 border-indigo-300 text-indigo-800 font-bold" : "bg-white border-slate-100 text-slate-500 hover:border-indigo-200"}`}>
                                  <span>{s}</span>
                                  {sel && <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400">פירוט נוסף (אופציונלי)</label>
                <input type="text" value={goalDetails} onChange={e => setGoalDetails(e.target.value)} placeholder="למשל: התמקדות בטקסט מידעי על בעלי חיים..." className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all" />
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 py-3 text-slate-500 text-sm font-bold border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">חזרה</button>
                <button onClick={() => goals.length > 0 && setStep(4)} disabled={goals.length === 0} className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm disabled:opacity-30 transition-all hover:bg-slate-800">
                  המשך ({goals.length} נבחרו)
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Customize */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <Settings2 className="w-10 h-10 text-slate-500 mx-auto" />
                <h2 className="text-2xl font-extrabold text-slate-900">התאמה אישית</h2>
              </div>

              {/* Vocalization */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">ניקוד</label>
                <div className="grid grid-cols-3 gap-2">
                  {[["none","ללא"],["partial","חלקי"],["full","מלא"]].map(([v,l]) => (
                    <button key={v} onClick={() => setVocalization(v)} className={`py-2.5 rounded-xl text-xs font-bold border-2 transition-all ${vocalization === v ? "bg-emerald-50 border-emerald-500 text-emerald-700" : "bg-white border-slate-200 text-slate-500"}`}>{l}</button>
                  ))}
                </div>
              </div>

              {/* Font Size */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">גודל גופן</label>
                <div className="grid grid-cols-3 gap-2">
                  {[["small","קטן"],["medium","בינוני"],["large","גדול"]].map(([v,l]) => (
                    <button key={v} onClick={() => setFontSize(v)} className={`py-2.5 rounded-xl text-xs font-bold border-2 transition-all ${fontSize === v ? "bg-indigo-50 border-indigo-500 text-indigo-700" : "bg-white border-slate-200 text-slate-500"}`}>{l}</button>
                  ))}
                </div>
              </div>

              {/* Font Family */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">גופן</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Assistant","Heebo","Rubik","Varela Round"].map(f => (
                    <button key={f} onClick={() => setFontFamily(f)} className={`py-2.5 rounded-xl text-xs font-bold border-2 transition-all ${fontFamily === f ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-200 text-slate-500"}`} style={{ fontFamily: f }}>{f}</button>
                  ))}
                </div>
              </div>

              {/* Color Scheme */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">ערכת צבעים</label>
                <div className="flex gap-3 justify-center">
                  {Object.entries(colorSchemes).map(([k, v]) => (
                    <button key={k} onClick={() => setColorScheme(k)} className={`w-10 h-10 rounded-full ${v.dot} transition-all ${colorScheme === k ? "ring-4 " + v.ring + " scale-110" : "opacity-60 hover:opacity-100"}`} title={v.name} />
                  ))}
                </div>
              </div>

              {/* Type-specific */}
              {activityType === "worksheet" && (
                <div className="space-y-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">הגדרות דף עבודה</h4>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-400 font-bold">מספר שאלות</label>
                    <input type="range" min={4} max={20} value={questionCount} onChange={e => setQuestionCount(+e.target.value)} className="w-full accent-emerald-600" />
                    <div className="text-center text-sm font-bold text-emerald-600">{questionCount}</div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-400 font-bold">סוג שאלות</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[["multiple_choice","רב-ברירה"],["mixed","מעורב"],["fill_in_the_blank","השלמה"],["open_ended","פתוח"]].map(([v,l]) => (
                        <button key={v} onClick={() => setQuestionType(v)} className={`py-2 rounded-lg text-xs font-bold border transition-all ${questionType === v ? "bg-emerald-50 border-emerald-400 text-emerald-700" : "bg-white border-slate-200 text-slate-500"}`}>{l}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activityType === "presentation" && (
                <div className="space-y-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">הגדרות מצגת</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {[["short","קצרה (4-5)"],["detailed","מפורטת (6-8)"],["very_detailed","מקיפה (10+)"],["custom","מותאמת"]].map(([v,l]) => (
                      <button key={v} onClick={() => setDetail(v)} className={`py-2 rounded-lg text-xs font-bold border transition-all ${detail === v ? "bg-indigo-50 border-indigo-400 text-indigo-700" : "bg-white border-slate-200 text-slate-500"}`}>{l}</button>
                    ))}
                  </div>
                  {detail === "custom" && (
                    <div className="space-y-1">
                      <label className="text-xs text-slate-400 font-bold">מספר שקפים</label>
                      <input type="range" min={3} max={15} value={slideCount} onChange={e => setSlideCount(+e.target.value)} className="w-full accent-indigo-600" />
                      <div className="text-center text-sm font-bold text-indigo-600">{slideCount}</div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(3)} className="flex-1 py-3.5 text-slate-500 text-sm font-bold border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">חזרה</button>
                <button onClick={generatePrompt} className={`flex-1 py-3.5 text-white rounded-xl font-bold text-sm transition-all shadow-lg ${cs.btn} ${cs.btnShadow}`}>
                  <Sparkles className="w-4 h-4 inline ml-1" /> צור פרומפט
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  // ─── Step 5: Prompt Result ───
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans" dir="rtl" style={{ fontFamily: "'Assistant', 'Heebo', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700;800&family=Heebo:wght@400;700;800&display=swap" rel="stylesheet" />

      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-lg sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-5 h-14 flex items-center justify-between">
          <button onClick={reset} className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors">
            <ChevronRight className="w-4 h-4" /> התחל מחדש
          </button>
          <button onClick={() => setStep(4)} className="text-xs text-emerald-600 font-bold hover:underline">ערוך הגדרות</button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-8 space-y-6">
        {/* Summary */}
        <div className={`${cs.bg} rounded-2xl p-5 border space-y-3`}>
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-slate-900">הפרומפט מוכן!</h2>
            <span className={`text-[10px] font-bold ${cs.text} bg-white px-2.5 py-1 rounded-lg border`}>
              {activityType === "presentation" ? "מצגת" : "דף עבודה"} &middot; כיתה {grade}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {sourceText.trim() && (
              <span className="text-[11px] bg-amber-100 px-2 py-0.5 rounded-md text-amber-700 border border-amber-200 flex items-center gap-1">
                <FileText className="w-3 h-3" /> כולל טקסט מקור
              </span>
            )}
            {goals.map(g => (
              <span key={g} className="text-[11px] bg-white px-2 py-0.5 rounded-md text-slate-600 border border-slate-200">{g}</span>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 items-start">
          <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-800 leading-relaxed space-y-1">
            <p className="font-bold">איך להשתמש?</p>
            <ol className="list-decimal list-inside space-y-0.5">
              <li>העתיקי את הפרומפט בכפתור למטה</li>
              <li>הדביקי בצ'אט AI (Gemini, Claude, ChatGPT...)</li>
              <li>ה-AI ייצר קובץ HTML מוכן להפעלה</li>
            </ol>
          </div>
        </div>

        {/* Prompt Display */}
        <div className="relative group">
          <div className="absolute -top-3 right-4 bg-slate-900 text-white text-[10px] font-bold px-3 py-1 rounded-lg z-10">הפרומפט להעתקה</div>
          <div ref={promptRef} className="bg-white border-2 border-slate-200 rounded-2xl p-6 pt-8 shadow-inner max-h-96 overflow-y-auto">
            <pre className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed text-right" style={{ fontFamily: "'Assistant', sans-serif" }}>
              {prompt}
            </pre>
          </div>
        </div>

        {/* Copy Button */}
        <button onClick={copyPrompt} className={`w-full py-4 text-white rounded-2xl font-bold text-sm transition-all shadow-lg flex items-center justify-center gap-2 ${copied ? "bg-emerald-500" : cs.btn} ${cs.btnShadow}`}>
          {copied ? <><Check className="w-5 h-5" /> הועתק!</> : <><Copy className="w-5 h-5" /> העתק את הפרומפט</>}
        </button>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => setStep(4)} className="py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
            <Settings2 className="w-4 h-4" /> שנה הגדרות
          </button>
          <button onClick={reset} className="py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" /> פרומפט חדש
          </button>
        </div>
      </main>

      <footer className="max-w-3xl mx-auto px-5 py-8 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-400">EduGen Prompt &middot; מחולל פרומפטים לחינוך לשוני &middot; כיתות ב–ט</p>
      </footer>
    </div>
  );
}
