/**
 * Topics, Languages & Per-Language Parts for Mufti Syed Hisham Al-Maghrabi (DB)
 * Self-contained renderer in topics-data.js so index.html and scholar-theme.css
 * do not require any edits.
 */
const scholarTopicsConfig = {
  layer1: [
    {
      topic: "Tafseer",
      languages: [
        { label: "English", href: "archive.html?topic=Tafseer&lang=English" },
        { label: "Urdu", href: "archive.html?topic=Tafseer&lang=Urdu" },
        { label: "Arabic", href: "archive.html?topic=Tafseer&lang=Arabic" }
      ],
      whatsappGist: {
        heading: "DAURA-E-TAFSEER WHATSAPP GIST (2024–2026)",
        intro: "The following is the gist of the Daura-e-Tafseer WhatsApp discussions from 2024 to 2026",
        items: [
          {
            number: "1",
            shortTitle: "Hadith Texts and Narrations (أحاديث نبوية وتخريج)",
            title: "Daura E Tafseer (2024–2026) — Hadith Texts and Narrations (أحاديث نبوية وتخريج)",
            href: "HTM-Files/Chat/Daura_E_Tafseer_(2024–2026)_—_Chat_related_to_Hadith_Texts.html",
            linkLabel: "Open Hadith Texts & Narrations HTML"
          },
          {
            number: "2",
            shortTitle: "Linguistic, Rhetorical, and Exegetical Notes (فصاحت و بلاغت، لغوی فروق، معجزہ ہونے کے دلائل)",
            title: "Daura E Tafseer (2024–2026) — Linguistic, Rhetorical, and Exegetical Notes (فصاحت و بلاغت، لغوی فروق، معجزہ ہونے کے دلائل)",
            href: "HTM-Files/Chat/Islamic_Studies_and_Quranic_Tafseer_Discourse.html",
            linkLabel: "Open Linguistic & Rhetorical Notes HTML"
          },
          {
            number: "3",
            shortTitle: "Proofs of the Miraculousness of the Qur’an based on the categories (دلائل اعجاز قرآن)",
            title: "Daura E Tafseer (2024–2026) — Proofs of the Miraculousness of the Qur’an based on the categories",
            href: "HTM-Files/Chat/Islamic_Studies_and_Quranic_Tafseer_Discourse%20%20Dalaail.html",
            linkLabel: "Open Proofs of the Miraculousness Notes HTML"
          },
          {
            number: "4",
            shortTitle: "Quranic Verses and Urdu Translations (آيات قرآنية وترجمة)",
            title: "Daura E Tafseer (2024–2026) — Quranic Verses and Urdu Translations (آيات قرآنية وترجمة)",
            href: "HTM-Files/Chat/Islamic_Studies_and_Quranic_Tafseer_Discourse%20(1).html",
            linkLabel: "Open Quranic Verses & Translations HTML"
          },
          {
            number: "5",
            shortTitle: "Tafseer, Fiqh, and Scholarly Q&A (مسائل، فتاویٰ و سوال و جواب)",
            title: "Daura E Tafseer (2024–2026) — Tafseer, Fiqh, and Scholarly Q&A (مسائل، فتاویٰ و سوال و جواب)",
            href: "HTM-Files/Chat/Islamic_Studies_and_Quranic_Tafseer_Discourse%20(2).html",
            linkLabel: "Open Tafseer, Fiqh & Q&A HTML"
          }
        ]
      },
      partsByLanguage: {
        English: [
          {
            partName: "Part 1-Intro",
            pages: [
              { partPrefix: "Part 1", title: "Intro page", href: "HTM-Files/Tafseer/English/Daura_E_Tafseer_(2020–2026)_—_Principles,_Proofs,_and_Exeg.html" },
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Tafseer/English/Daura_E_Tafseer__Principles,_Proofs,_and_Exegesis_of_the_Q.html" },
              { partPrefix: "Part 1", title: "Part 2", href: "HTM-Files/Tafseer/English/Daura_E_Tafseer__Principles,_Proofs,_and_Exegesis_of_the_Q%20(1).html" },
              { partPrefix: "Part 1", title: "Part 3", href: "HTM-Files/Tafseer/English/Daura_E_Tafseer__Principles,_Proofs,_and_Exegesis_of_the_Q%202.html" },
              { partPrefix: "Part 1", title: "Part 4", href: "HTM-Files/Tafseer/English/Daura_E_Tafseer__Principles,_Proofs,_and_Exegesis_of_the_Q%204.html" },
              { partPrefix: "Part 1", title: "Part 5", href: "HTM-Files/Tafseer/English/Daura_E_Tafseer__Principles,_Proofs,_and_Exegesis_of_the_Q%20(5).html" },
              { partPrefix: "Part 1", title: "Part 6", href: "HTM-Files/Tafseer/English/Daura_E_Tafseer__Principles,_Proofs,_and_Exegesis_of_the_Q%206.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Part1Image.jpg"
          },
          {
            partName: "Part 2-12 Dimensions of Quranic Inimitability",
            pages: [
              { partPrefix: "Part 2", title: "12 Dimensions", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer__The_12_Dimensions_of_Quranic_Inimitabilit.html" },
              { partPrefix: "Part 2", title: "1st Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer__Rhetorical_Eloquence___Unique_Phrasing_—_.html" },
              { partPrefix: "Part 2", title: "2nd Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_The_12_Dimensions_of_Quranic%20Simention%202.html" },
              { partPrefix: "Part 2", title: "3rd Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dimension_3__Historical_Acco.html" },
              { partPrefix: "Part 2", title: "4th Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dimension_4__Fulfilled_Proph.html" },
              { partPrefix: "Part 2", title: "5th Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dalīl_e_Moujza_e_Quran.html" },
              { partPrefix: "Part 2", title: "6th Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dimension_6__(_Ilmī_Inkishāf.html" },
              { partPrefix: "Part 2", title: "7th Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dimension_7__(_Ilmī_Inkishāf%20(2).html" },
              { partPrefix: "Part 2", title: "8th Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dimension_8__Unmasking_Hidde.html" },
              { partPrefix: "Part 2", title: "9th Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dimension_9__Perfect_Alignme.html" },
              { partPrefix: "Part 2", title: "10th Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dimension_9__Perfect_Alignme%20(1).html" },
              { partPrefix: "Part 2", title: "11th Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dimension_11__Correction_of_%20Dimension%2011%20english.html" },
              { partPrefix: "Part 2", title: "12th Dimension", href: "HTM-Files/12_Dimentions/English/Daura_E_Tafseer_(2020–2026)_—_Dimension_12__Tone___Divine_%20DIMENSION%2012%20English.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Part1Image.jpg"
          },
          {
            partName: "Part 3 -Sureh Faiha & Sureh Al=Baqra",
            pages: [
              { partPrefix: "Part 3", title: "Tawwuz or Tasmiya", href: "HTM-Files/SUrehFatiha&Bakrah01/English/Principles%20of%20Ta'awwudh%20and%20Tasmiyah.html" },
              { partPrefix: "Part 3", title: "Sureh Faiha", href: "HTM-Files/SUrehFatiha&Bakrah01/English/SurehFateha-English.html" },
              { partPrefix: "Part 3", title: "Sureh Al=Baqra 1 to 10", href: "HTM-Files/SUrehFatiha&Bakrah01/English/Surah%20Al-Baqarah%20—%20Ayahs%201%20to%2010%20-English.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Part1Image.jpg"
          }
        ],
        Urdu: [
          {
            partName: "Part 1-Intro",
            pages: [
              { partPrefix: "Part 1", title: "Intro page", href: "HTM-Files/Tafseer/Urdu/دورة_التفسير_(2020–2026)_—_اصول،_دلائل_اور_اعجازِ_قرآن101.html" },
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Tafseer/Urdu/دورة_التفسير_(2020–2026)_—_اصول،_دلائل_اور_اعجازِ_قرآن.html" },
              { partPrefix: "Part 1", title: "Part 2", href: "HTM-Files/Tafseer/Urdu/دورة_التفسير_(2020–2026)_—_اصول،_دلائل_اور_اعجازِ_قرآن_—_و%20(1).html" },
              { partPrefix: "Part 1", title: "Part 3", href: "HTM-Files/Tafseer/Urdu/دورۃ_التفسیر_(2020–2026)_—_اصول،_دلائل_اور_اعجازِ_قرآن_—_ا.html" },
              { partPrefix: "Part 1", title: "Part 4", href: "HTM-Files/Tafseer/Urdu/دورۃ_التفسیر_(2020–2026)_—_اصول،_دلائل_اور_اعجازِ_قرآن.html" },
              { partPrefix: "Part 1", title: "Part 5", href: "HTM-Files/Tafseer/Urdu/دورۃ_التفسیر_(2020–2026)_—_اصولِ_تفسیر_اور_مناہجِ_مفسرین.html" },
              { partPrefix: "Part 1", title: "Part 6", href: "HTM-Files/Tafseer/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_(ابواب_6_تا_12)_—_ا.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Urdu-Book1.jpg" 
          },
          {
            partName: "Part 2-12 Dimensions of Quranic Inimitability",
            pages: [
              { partPrefix: "Part 2", title: "12 Dimensions", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_فصاحت_و_بلاغت_اور_اسلوبِ_قرآن_—.html" },
              { partPrefix: "Part 2", title: "1st Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_کے_12_ابواب_—_اردو_.html" },
              { partPrefix: "Part 2", title: "2nd Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_کے_12_ابواب_—_اردو_%20DImention%202.html" },
              { partPrefix: "Part 2", title: "3rd Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_(تیسرا_باب__تاریخی_.html" },
              { partPrefix: "Part 2", title: "4th Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_(چوتھا_باب__اخبار_ا.html" },
              { partPrefix: "Part 2", title: "5th Dimension", href: "HTM-Files/12_Dimentions/Urdu/Daura_Quran__Faith,_Reason,_and_Divine_Existence.html" },
              { partPrefix: "Part 2", title: "6th Dimension", href: "HTM-Files/12_Dimentions/Urdu/Daura_E_Tafseer_(2020–2026)_—_Dimension_6__(_Ilmī_Inkishāf%20(1).html" },
              { partPrefix: "Part 2", title: "7th Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_(چھٹا_باب__علمی_انک.html" },
              { partPrefix: "Part 2", title: "8th Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_(آٹھواں_باب__کشف_ال.html" },
              { partPrefix: "Part 2", title: "9th Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_(نواں_باب__باب_الفط.html" },
              { partPrefix: "Part 2", title: "10th Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_(دسواں_باب__خصائص_ا.html" },
              { partPrefix: "Part 2", title: "11th Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_(گیارہواں_باب__تصحی%20Dimention%2011%20Urdu.html" },
              { partPrefix: "Part 2", title: "12th Dimension", href: "HTM-Files/12_Dimentions/Urdu/دورۃ_التفسیر_(2020–2026)_—_اعجازِ_قرآن_(بارہواں_باب__احوالDIMENSION%2012%20Urdu.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Urdu-Book1.jpg"
          },
          {
            partName: "Part 3 -Sureh Faiha & Sureh Al=Baqra",
            pages: [
              { partPrefix: "Part 3", title: "Tawwuz or Tasmiya", href: "HTM-Files/SUrehFatiha&Bakrah01/Urdu/Principles%20of%20Ta'awwudh%20and%20Tasmiyah.html" },
              { partPrefix: "Part 3", title: "Sureh Faiha", href: "HTM-Files/SUrehFatiha&Bakrah01/Urdu/SUrehFtiha-Urdu.html" },
              { partPrefix: "Part 3", title: "Sureh Al=Baqra 1 to 10", href: "HTM-Files/SUrehFatiha&Bakrah01/Urdu/Surah%20Al-Baqarah%20—%20Ayahs%201%20to%2010%20-%20Urdu.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Part1Image.jpg"
          }
        ],
        Arabic: [
          {
            partName: "Part 1-Intro",
            pages: [
              { partPrefix: "Part 1", title: "Intro page", href: "HTM-Files/Tafseer/Arabic/بيانات_دورة_التفسير_(2020–2026)_—_أصول_القرآن_وبراهينه_وتف.html" },
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Tafseer/Arabic/بيانات_دورة_التفسير_—_أصول_القرآن_وبراهينه_وتفسيره.html" },
              { partPrefix: "Part 1", title: "Part 2", href: "HTM-Files/Tafseer/Arabic/دورة_التفسير__أصول_القرآن_وبراهينه_وتفسيره_—_تطبيق_تفاعلي%20(1).html" },
              { partPrefix: "Part 1", title: "Part 3", href: "HTM-Files/Tafseer/Arabic/دورة_التفسير__أصول_القرآن_وبراهينه_وتفسيره_(الجزء_3)_—_تطب.html" },
              { partPrefix: "Part 1", title: "Part 4", href: "HTM-Files/Tafseer/Arabic/دورة_التفسير__أصول_القرآن_وبراهينه_وتفسيره_—_البلاغة_والإع.html" },
              { partPrefix: "Part 1", title: "Part 5", href: "HTM-Files/Tafseer/Arabic/دورة_التفسير_(2020–2026)_—_أصول_التفسير_ومناهج_المفسرين.html" },
              { partPrefix: "Part 1", title: "Part 6", href: "HTM-Files/Tafseer/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_(الأبعاد_6_إلى_12).html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          },
          {
            partName: "Part 2-12 Dimensions of Quranic Inimitability",
            pages: [
              { partPrefix: "Part 2", title: "12 Dimensions", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_(12_بعدًا)_—_تطبيق.html" },
              { partPrefix: "Part 2", title: "1st Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير__البلاغة_والفصاحة_والإعجاز_البياني_—_تطبيق_تف.html" },
              { partPrefix: "Part 2", title: "2nd Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_الثا%202.html" },
              { partPrefix: "Part 2", title: "3rd Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_الثا%20(1)%203.html" },
              { partPrefix: "Part 2", title: "4th Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_الرا%204.html" },
              { partPrefix: "Part 2", title: "5th Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_دليل_معجزة_القرآن__البعد_الخامس.html" },
              { partPrefix: "Part 2", title: "6th Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_السا.html" },
              { partPrefix: "Part 2", title: "7th Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_السا%20(1).html" },
              { partPrefix: "Part 2", title: "8th Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_الثا.html" },
              { partPrefix: "Part 2", title: "9th Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_التا.html" },
              { partPrefix: "Part 2", title: "10th Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_التا%20(1).html" },
              { partPrefix: "Part 2", title: "11th Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_الحا%20Dimension%2011%20Arabic.html" },
              { partPrefix: "Part 2", title: "12th Dimension", href: "HTM-Files/12_Dimentions/Arabic/دورة_التفسير_(2020–2026)_—_إعجاز_القرآن_الكريم_(البعد_الثا%20DIMENSION%2012%20Arabic.html" }
            
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          },
          {
            partName: "Part 3 -Sureh Faiha & Sureh Al=Baqra",
            pages: [
              { partPrefix: "Part 3", title: "Tawwuz or Tasmiya", href: "HTM-Files/SUrehFatiha&Bakrah01/Arabic/Principles%20of%20Ta'awwudh%20and%20Tasmiyah.html" },
              { partPrefix: "Part 3", title: "Sureh Faiha", href: "HTM-Files/SUrehFatiha&Bakrah01/Arabic/SUrehFateha-Arabic.html" },
              { partPrefix: "Part 3", title: "Sureh Al=Baqra 1 to 10", href: "HTM-Files/SUrehFatiha&Bakrah01/Arabic/Surah%20Al-Baqarah%20—%20Ayahs%201%20to%2010%20-%20Arabic.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Part1Image.jpg"
          }
        ]
      }
    },
    {
      topic: "Tafseer-Stories",
      languages: [
        { label: "English", href: "archive.html?topic=Tafseer-Stories&lang=English" },
        { label: "Arabic", href: "archive.html?topic=Tafseer-Stories&lang=Arabic" }
      ],
      partsByLanguage: {
          English: [
            {
            partName: "Stories",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Stories/English/Daura_E_Tafseer_(2020–2026)_—_The_12_Dimensions_of_Quranic.html" },
              { partPrefix: "Part 1", title: "Part 2", href: "HTM-Files/Stories/English/Stories_2.html" },
              { partPrefix: "Part 1", title: "Part 3", href: "HTM-Files/Stories/English/Stories_-3.html" },
              { partPrefix: "Part 1", title: "Part 4", href: "HTM-Files/Stories/English/Set-4.html" },
              { partPrefix: "Part 1", title: "Part 5", href: "HTM-Files/Stories/English/stories_5.html" },
              { partPrefix: "Part 1", title: "Part 6", href: "HTM-Files/Stories/English/Stories_6.html" },
              { partPrefix: "Part 1", title: "Part 7", href: "HTM-Files/Stories/English/Stories_7.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }

          ],
          Arabic: [
            
            {
            partName: "Stories",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Stories/Arabic/Stries1.html" },
              { partPrefix: "Part 1", title: "Part 2", href: "HTM-Files/Stories/Arabic/STories%202.html" },
              { partPrefix: "Part 1", title: "Part 3", href: "HTM-Files/Stories/Arabic/Stories%203.html" },
              { partPrefix: "Part 1", title: "Part 4", href: "HTM-Files/Stories/Arabic/STories%204.html" },
              { partPrefix: "Part 1", title: "Part 5", href: "HTM-Files/Stories/Arabic/Stories%205.html" },
              { partPrefix: "Part 1", title: "Part 6", href: "HTM-Files/Stories/Arabic/STories%206.html" },
              { partPrefix: "Part 1", title: "Part 7", href: "HTM-Files/Stories/Arabic/STories%207.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }
          ]
      }
    },
    {
      topic: "Tafseer-Classical-Arabic-Terminology",
      languages: [
        { label: "English", href: "archive.html?topic=Tafseer-Classical-Arabic-Terminology&lang=English" },
        { label: "Arabic", href: "archive.html?topic=Tafseer-Classical-Arabic-Terminology&lang=Arabic" },
        { label: "Urdu", href: "archive.html?topic=Tafseer-Classical-Arabic-Terminology&lang=Urdu" }
      ],
      partsByLanguage: {
          English: [
            {
            partName: "Arabic-Terminology",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Classical-Arabic-Terminology/English/English.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }

          ],
          Arabic: [
            
            {
            partName: "Arabic-Terminology",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Classical-Arabic-Terminology/Arabic/Arabic.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }
          ],
          Urdu: [
            
            {
            partName: "Arabic-Terminology",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Classical-Arabic-Terminology/Urdu/Urdu.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }
          ]
      }
    },
    {
      topic: "Tafseer-The_Problems_Of_The_Ummah&Their_QuranicSolutions",
      languages: [
        { label: "English", href: "archive.html?topic=Tafseer-The_Problems_Of_The_Ummah&Their_QuranicSolutions&lang=English" },
        { label: "Arabic", href: "archive.html?topic=Tafseer-The_Problems_Of_The_Ummah&Their_QuranicSolutions&lang=Arabic" },
        { label: "Urdu", href: "archive.html?topic=Tafseer-The_Problems_Of_The_Ummah&Their_QuranicSolutions&lang=Urdu" }
      ],
      partsByLanguage: {
          English: [
            {
            partName: "TheProblemsOfTheUmmah&TheirQuranicSolutions",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/TheProblemsOfTheUmmah&TheirQuranicSolutions/Set_6%20(3).html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }

          ],
          Arabic: [
            
            {
            partName: "TheProblemsOfTheUmmah&TheirQuranicSolutions",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/TheProblemsOfTheUmmah&TheirQuranicSolutions/Set_6%20(2).html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }
          ],
          Urdu: [
            
            {
            partName: "TheProblemsOfTheUmmah&TheirQuranicSolutions",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/TheProblemsOfTheUmmah&TheirQuranicSolutions/Set_6%20(1).html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }
          ]
      }
    },
    {
      topic: "Syntactic-Compression-in-Single-Verses",
      languages: [
        { label: "English", href: "archive.html?topic=Syntactic-Compression-in-Single-Verses&lang=English" },
        { label: "Arabic", href: "archive.html?topic=Syntactic-Compression-in-Single-Verses&lang=Arabic" },
        { label: "Urdu", href: "archive.html?topic=Syntactic-Compression-in-Single-Verses&lang=Urdu" }
      ],
      partsByLanguage: {
          English: [
            {
            partName: "Syntactic-Compression-in-Single-Verses",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Syntactic-Compression-in-Single-Verses/English/Daura_E_Tafseer_(2020–2026)_—_Syntactic_Compression_in_Sin English.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }

          ],
          Arabic: [
            
            {
            partName: "Syntactic-Compression-in-Single-Verses",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Syntactic-Compression-in-Single-Verses/Arabic/Daura_E_Tafseer(2020–2026)_—_Syntactic_Compression_in_Sing Arabic.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }
          ],
          Urdu: [
            
            {
            partName: "Syntactic-Compression-in-Single-Verses",
            pages: [
              
              { partPrefix: "Part 1", title: "Part 1", href: "HTM-Files/Syntactic-Compression-in-Single-Verses/Urdu/Daura_E_Tafseer(2020–2026)_—_Syntactic_Compression_in_Sing Urdu.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }
          ]
      }
    },
    {
      topic: "Dalīl-e-Moujza-e-Quran",
      languages: [
        { label: "English", href: "archive.html?topic=Dalīl-e-Moujza-e-Quran&lang=English" },
        { label: "Arabic", href: "archive.html?topic=Dalīl-e-Moujza-e-Quran&lang=Arabic" },
        { label: "Urdu", href: "archive.html?topic=Dalīl-e-Moujza-e-Quran&lang=Urdu" }
      ],
      partsByLanguage: {
          English: [
            {
            partName: "Dalīl e Moujza e Quran",
            pages: [
              { partPrefix: "Part 1", title: "All", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/English/Comman-English.html" },
              { partPrefix: "Part 1", title: "Group 1", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/English/Group1-English.html" },
              { partPrefix: "Part 1", title: "Group 2", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/English/Group2-English.html" },
              { partPrefix: "Part 1", title: "Group 3", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/English/Group3-English.html" },
              { partPrefix: "Part 1", title: "Group 4", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/English/Group4-English.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }

          ],
          Arabic: [
            
            {
            partName: "Dalīl e Moujza e Quran",
            pages: [
              { partPrefix: "Part 1", title: "All", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Arabic/Comman-Arabic.html" },
              { partPrefix: "Part 1", title: "Group 1", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Arabic/Group1-Arabic.html" },
              { partPrefix: "Part 1", title: "Group 2", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Arabic/Group2-Arabic.html" },
              { partPrefix: "Part 1", title: "Group 3", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Arabic/Group3-Arabic.html" },
              { partPrefix: "Part 1", title: "Group 4", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Arabic/Group4_arabic.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }
          ],
          Urdu: [
            
            {
            partName: "Dalīl e Moujza e Quran",
            pages: [
              { partPrefix: "Part 1", title: "All", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Urdu/Comman-Urdu.html" },
              { partPrefix: "Part 1", title: "Group 1", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Urdu/Group1-Urdu.html" },
              { partPrefix: "Part 1", title: "Group 2", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Urdu/Group2-Urdu.html" },
              { partPrefix: "Part 1", title: "Group 3", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Urdu/Group3-Urdu.html" },
              { partPrefix: "Part 1", title: "Group 4", href: "HTM-Files/Dalīl-e-Moujza-e-Quran/Urdu/Group4-Urdu.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Part1.jpg"
          }
          ]
      }
    }
  ],
  layer2: [ 
  ]
};

function resolveTopicsContainer() {
  return (
    document.getElementById("topicsLayer") ||
    document.querySelector(".topics-layer") ||
    document.getElementById("hubStage") ||
    document.querySelector(".hub-stage") ||
    document.querySelector(".circular-workspace") ||
    null
  );
}

function resolveConnectorGroup() {
  const group = document.getElementById("connectorLines");
  if (group) return group;

  const svg =
    document.getElementById("hubSvg") ||
    document.querySelector(".hub-svg") ||
    document.querySelector("svg");
  if (!svg) return null;

  const created = document.createElementNS("http://www.w3.org/2000/svg", "g");
  created.setAttribute("id", "connectorLines");
  svg.appendChild(created);
  return created;
}

function createTopicCircle(item, angleDeg, radiusPct, svgRadius, isOuterLayer, connectorLines) {
  const center = 430;
  const angleRad = (angleDeg * Math.PI) / 180;

  if (connectorLines) {
    const x2 = center + svgRadius * Math.cos(angleRad);
    const y2 = center + svgRadius * Math.sin(angleRad);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", center);
    line.setAttribute("y1", center);
    line.setAttribute("x2", x2.toFixed(1));
    line.setAttribute("y2", y2.toFixed(1));
    line.setAttribute("class", "connector-line");
    connectorLines.appendChild(line);
  }

  const circleEl = document.createElement("div");
  circleEl.className = isOuterLayer
    ? "topic-circle outer-layer-node"
    : "topic-circle";
  circleEl.tabIndex = 0;

  const leftPct = 50 + radiusPct * Math.cos(angleRad);
  const topPct = 50 + radiusPct * Math.sin(angleRad);

  // Baseline positioning ensures visibility even if a CSS rule is overridden
  circleEl.style.position = "absolute";
  circleEl.style.left = `${leftPct}%`;
  circleEl.style.top = `${topPct}%`;
  circleEl.style.transform = "translate(-50%, -50%)";
  circleEl.style.zIndex = isOuterLayer ? "12" : "11";

  const linksHtml = item.languages
    .map((lang) => `<li><a href="${lang.href}">${lang.label}</a></li>`)
    .join("");

  circleEl.innerHTML = `
    <span class="topic-label">${item.topic}</span>
    <span class="topic-layer-tag">${item.languages.length} Lang</span>
    <div class="language-popover" role="region" aria-label="${item.topic} languages">
      <div class="popover-title">${item.topic}</div>
      <ul class="language-links">${linksHtml}</ul>
    </div>
  `;

  return circleEl;
}

function renderScholarTopicLayers() {
  const topicsLayer = resolveTopicsContainer();
  if (!topicsLayer) return false;

  const connectorLines = resolveConnectorGroup();

  // Clear only previously rendered topic nodes if re-running
  topicsLayer.querySelectorAll(".topic-circle").forEach((el) => el.remove());
  if (connectorLines) connectorLines.innerHTML = "";

  const countPerLayer = 7;
  const stepDeg = 360 / countPerLayer;
  const staggerOffsetDeg = 360 / (countPerLayer * 2);

  scholarTopicsConfig.layer1.slice(0, countPerLayer).forEach((item, idx) => {
    const angle = -90 + idx * stepDeg;
    const node = createTopicCircle(item, angle, 28.5, 245, false, connectorLines);
    topicsLayer.appendChild(node);
  });

  scholarTopicsConfig.layer2.slice(0, countPerLayer).forEach((item, idx) => {
    const angle = -90 + staggerOffsetDeg + idx * stepDeg;
    const node = createTopicCircle(item, angle, 42.4, 365, true, connectorLines);
    topicsLayer.appendChild(node);
  });

  return true;
}

(function bootScholarTopics() {
  if (renderScholarTopicLayers()) return;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      renderScholarTopicLayers();
    });
  }

  window.addEventListener("load", () => {
    renderScholarTopicLayers();
  });
})();