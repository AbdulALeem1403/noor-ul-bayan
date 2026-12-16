/**
 * Topics, Languages & Per-Language Parts Configuration
 * Self-contained renderer in topics-data.js so index.html and scholar-theme.css
 * do not require any edits.
 */
const scholarTopicsConfig = {
  layer1: [
    {
      topic: "HeartModel",
      topicHref: { label: "Chat messages Overview Till Dec 01", href: "HTM-Files/Divine_Judgment_and_Resurrection_Explained.html" },
      languages: [
        { label: "English", href: "archive.html?topic=HeartModel&lang=English" },
        { label: "Arabic", href: "archive.html?topic=HeartModel&lang=Arabic" },
        { label: "Malayalam", href: "archive.html?topic=HeartModel&lang=Malayalam" }
      ],
      partsByLanguage: {
        English: [
          {
            partName: "Part 1-First 10 Lecture",
            pages: [
              { partPrefix: "Part 1", title: "Intro page", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%20first%2010%20Intro.html" },
              { partPrefix: "Part 1", title: "The 'Qalbi' Framework", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained.html" },
              { partPrefix: "Part 1", title: "Secrets of Ta'awwuz, Tasmiyah &amp; Exegesis", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%20CLass%202.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part I)", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%203.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part II)", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%204.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part III)", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%205.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part IV)", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%206%20Dossier.html" },
              { partPrefix: "Part 1", title: "Surah Qaf (Part I)", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%207%20·%20Surah%20Qaf.html" },
              { partPrefix: "Part 1", title: "Surah Qaf (Part II)", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%208.html" },
              { partPrefix: "Part 1", title: "Surah Qaf (Part III)", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%209.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qalam", href: "HTM-Files/HeartModal%20first%2010/English/Divine_Judgment_and_Resurrection_Explained%2010th%20Lecture.html" },
              { partPrefix: "Part 1", title: "Learnings from Lectures", href: "HTM-Files/HeartModal%20first%2010/English/Learning%20from%20first%2010%20Lecture%20English.html" }
            ],
            pdfFile: "",
            coverImage: "assets/EngliashBook1.png"
          },
          {
            partName: "Part 2-Next 10 Lecture",
            pages: [
              { partPrefix: "Part 2", title: "Part 2 intro", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20ENtro%20English.html" },
              { partPrefix: "Part 2", title: "Surah Qaf (Part IV)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%2011.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part I)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%2012.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part II)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%2013.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part III)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%2014.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part IV) & Surah Al-Qalam (Part I)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%2015.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part II)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%2016.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part III)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%2017%20English.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part IV)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20%20Lecture%2018%20English.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part V)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20%20Lecture%2019%20English.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qadr (Part I)", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20Lecture%2020%20English.html" },
              { partPrefix: "Part 2", title: "Learnings from Lectures", href: "HTM-Files/HeartModalNext10/English/Divine_Judgment_and_Resurrection_Explained%20Learning%20in%2011%20to%2020%20English.html" }
            ],
            pdfFile: "",
            coverImage: "assets/EngliashBook1.png"
          },
          {
            partName: "Part 3-21 to 30 Lecture",
            pages: [
              { partPrefix: "Part 3", title: "Surah Al-Qadr (Part II)", href: "HTM-Files/HeartModal21to30/English/Divine_Judgment_and_Resurrection_Explained.html" },
              { partPrefix: "Part 3", title: "Surah Al-Qadr (Part III)", href: "HTM-Files/HeartModal21to30/English/Divine_Judgment_and_Resurrection_Explained%20(3).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qadr (Part IV)", href: "HTM-Files/HeartModal21to30/English/Divine_Judgment_and_Resurrection_Explained%20(6).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qamar (Part V),Surah Al-Qariah (Part I)", href: "HTM-Files/HeartModal21to30/English/Divine_Judgment_and_Resurrection_Explained%20(9).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qariah (Part II)", href: "HTM-Files/HeartModal21to30/English/Divine_Judgment_and_Resurrection_Explained%20(11).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qamar (Part IV) & Surah Al-Qalam (Part I)", href: "HTM-Files/HeartModal21to30/English/Divine_Judgment_and_Resurrection_Explained%2025.html" },
              { partPrefix: "Part 3", title: "Surah Al-Qari'ah (Part I)", href: "HTM-Files/HeartModal21to30/English/Divine_Judgment_and_Resurrection_Explained%2027.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Malayalam-Book1.png"
          }
        ],
        Arabic: [
          {
            partName: "Part 1-First 10 Lecture",
            pages: [
              { partPrefix: "Part 1", title: "Intro page", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20First%2010%20lecture.html" },
              { partPrefix: "Part 1", title: "The 'Qalbi' Framework", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%201.html" },
              { partPrefix: "Part 1", title: "Secrets of Ta'awwuz, Tasmiyah &amp; Exegesis", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%202.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part I)", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20Third%20lecture.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part II)", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%204.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part III)", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%205.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part IV)", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20%20Lecture%206.html" },
              { partPrefix: "Part 1", title: "Surah Qaf (Part I)", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%207.html" },
              { partPrefix: "Part 1", title: "Surah Qaf (Part II)", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%20Eight.html" },
              { partPrefix: "Part 1", title: "Surah Qaf (Part III)", href: "HTM-Files/HeartModal%20first%2010/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%20Nine.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qalam", href: "HTM-Files/HeartModal%20first%2010/Arabic/وحدة_القلب_للمعلّمة_-_موقع_تفاعلي%20tenth%20lecture.html" },
              { partPrefix: "Part 1", title: "Learnings from Lectures", href: "HTM-Files/HeartModal%20first%2010/Arabic/Learning%20from%20first%2010%20Lecture%20Arabic.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Book1.png"
          },
          {
            partName: "Part 2-Next 10 Lecture",
            pages: [
              { partPrefix: "Part 2", title: "Part 2 intro", href: "HTM-Files/HeartModalNext10/Arabic/Divine_Judgment_and_Resurrection_Explained%20Intro.html" },
              { partPrefix: "Part 2", title: "Surah Qaf (Part IV)", href: "HTM-Files/HeartModalNext10/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%2011.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part I)", href: "HTM-Files/HeartModalNext10/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%2012.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part II)", href: "HTM-Files/HeartModalNext10/Arabic/وحدة_القلب_للمعلّمة_أم_%20Lecture%2013زِيشان_-_موقع_تفاعلي.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part II)", href: "HTM-Files/HeartModalNext10/Arabic/وحدة_القلب_للمعلّمة_أم_زِيشان_-_موقع_تفاعلي%20Lecture%2014.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part IV) & Surah Al-Qalam (Part I)", href: "HTM-Files/HeartModalNext10/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%2015.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part II)", href: "HTM-Files/HeartModalNext10/Arabic/Divine_Judgment_and_Resurrection_Explained%20Lecture%2016.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part III)", href: "HTM-Files/HeartModalNext10/Arabic/وحدة_القلب_للمعلّمة_أم_زِيشان_-_موقع_تفاعلي%20Lecture%2017%20Arabic.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part IV)", href: "HTM-Files/HeartModalNext10/Arabic/Divine_Judgment_and_Resurrection_Explained%20%20Lecture%2018%20Arabic.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part V)", href: "HTM-Files/HeartModalNext10/Arabic/Divine_Judgment_and_Resurrection_Explained%20%20Lecture%2019%20Arabic.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qadr (Part I)", href: "HTM-Files/HeartModalNext10/Arabic/Divine_Judgment_and_Resurrection_Explained%20%20Lecture%2020%20Arabic.html" },
              { partPrefix: "Part 2", title: "Learnings from Lectures", href: "HTM-Files/HeartModalNext10/Arabic/Divine_Judgment_and_Resurrection_Explained%20Learning%20in%2011%20to%2020%20Arabic.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Book1.png"
          },
          {
            partName: "Part 3-21 to 30 Lecture",
            pages: [
              { partPrefix: "Part 3", title: "Surah Al-Qadr (Part II)", href: "HTM-Files/HeartModal21to30/Arabic/Divine_Judgment_and_Resurrection_Explained%20(1).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qadr (Part III)", href: "HTM-Files/HeartModal21to30/Arabic/Divine_Judgment_and_Resurrection_Explained%20(4).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qadr (Part IV)", href: "HTM-Files/HeartModal21to30/Arabic/Divine_Judgment_and_Resurrection_Explained%20(7).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qamar (Part V),Surah Al-Qariah (Part I)", href: "HTM-Files/HeartModal21to30/Arabic/Divine_Judgment_and_Resurrection_Explained%20(8).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qariah (Part II)", href: "HTM-Files/HeartModal21to30/Arabic/Divine_Judgment_and_Resurrection_Explained%20(12).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qamar (Part IV) & Surah Al-Qalam (Part I)", href: "HTM-Files/HeartModal21to30/Arabic/Divine_Judgment_and_Resurrection_Explained%20(1)%2025.html" },
              { partPrefix: "Part 3", title: "Surah Al-Qari'ah (Part I)", href: "HTM-Files/HeartModal21to30/Arabic/Divine_Judgment_and_Resurrection_Explained%20(17).html" }
            ],
            pdfFile: "",
            coverImage: "assets/Malayalam-Book1.png"
          }
        ],
        Malayalam: [
          {
            partName: "Part 1-First 10 Lecture",
            pages: [
              { partPrefix: "Part 1", title: "Intro page", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20FIrst%2010%20lecture.html" },
              { partPrefix: "Part 1", title: "The 'Qalbi' Framework", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained.html" },
              { partPrefix: "Part 1", title: "Secrets of Ta'awwuz, Tasmiyah &amp; Exegesis", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%202.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part I)", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20%20lecture%203.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part II)", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%204.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part III)", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%205.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas (Part IV)", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%206.html" },
              { partPrefix: "Part 1", title: "Surah Qaf (Part I)", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%207.html" },
              { partPrefix: "Part 1", title: "Surah Qaf (Part II)", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20lecture%208.html" },
              { partPrefix: "Part 1", title: "Surah Qaf (Part III)", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%209.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qalam", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Divine_Judgment_and_Resurrection_Explained%20%20Lecture%2010.html" },
              { partPrefix: "Part 1", title: "Learnings from Lectures", href: "HTM-Files/HeartModal%20first%2010/Malayalam/Learning%20from%20first%2010%20Lecture%20Malyalam.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Malayalam-Book1.png"
          },
          {
            partName: "Part 2-Next 10 Lecture",
            pages: [
              { partPrefix: "Part 2", title: "Part 2 intro", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Intro.html" },
              { partPrefix: "Part 2", title: "Surah Qaf (Part IV)", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%2011.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part I)", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%2012.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part II)", href: "HTM-Files/HeartModalNext10/Malayalam/Heart_Module_-_Interactive_Site_(Malayalam)%20Lecture%2013.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part III)", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%2014.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qamar (Part IV) & Surah Al-Qalam (Part I)", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%2015.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part II)", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%2016.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part III)", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture%2017%20Malyalam.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part IV)", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20%20Lecture%2018%20Malyalam.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qalam (Part V)", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20%20Lecture%2019%20Malyalam.html" },
              { partPrefix: "Part 2", title: "Surah Al-Qadr (Part I)", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Lecture20%20Malyalam.html" },
              { partPrefix: "Part 2", title: "Learnings from Lectures", href: "HTM-Files/HeartModalNext10/Malayalam/Divine_Judgment_and_Resurrection_Explained%20Learning%20in%2011%20to%2020%20Malyalam.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Malayalam-Book1.png"
          },
          {
            partName: "Part 3-21 to 30 Lecture",
            pages: [
              { partPrefix: "Part 3", title: "Surah Al-Qadr (Part II)", href: "HTM-Files/HeartModal21to30/Malyalam/Divine_Judgment_and_Resurrection_Explained%20(2).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qadr (Part III)", href: "HTM-Files/HeartModal21to30/Malyalam/Divine_Judgment_and_Resurrection_Explained%20(5).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qadr (Part IV)", href: "HTM-Files/HeartModal21to30/Malyalam/Divine_Judgment_and_Resurrection_Explained%20(7).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qamar (Part V),Surah Al-Qariah (Part I)", href: "HTM-Files/HeartModal21to30/Malyalam/Divine_Judgment_and_Resurrection_Explained%20(10).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qariah (Part II)", href: "HTM-Files/HeartModal21to30/Malyalam/Divine_Judgment_and_Resurrection_Explained%20(13).html" },
              { partPrefix: "Part 3", title: "Surah Al-Qamar (Part IV) & Surah Al-Qalam (Part I)", href: "HTM-Files/HeartModal21to30/Malyalam/Divine_Judgment_and_Resurrection_Explained%20(2)%2025.html" },
              { partPrefix: "Part 3", title: "Surah Al-Qari'ah (Part I)", href: "HTM-Files/HeartModal21to30/Malyalam/Divine_Judgment_and_Resurrection_Explained%20(15).html" }
            ],
            pdfFile: "",
            coverImage: "assets/Malayalam-Book1.png"
          }
        ]
      }
    },
    {
      topic: "HeartModel--H-E-A-R-T---TafseerFramework",
      topicHref: { label: "Chat messages Overview Till Dec 01", href: "HTM-Files/Divine_Judgment_and_Resurrection_Explained.html" },
      languages: [
        { label: "English", href: "archive.html?topic=HeartModel--H-E-A-R-T---TafseerFramework&lang=English" },
        { label: "Arabic", href: "archive.html?topic=HeartModel--H-E-A-R-T---TafseerFramework&lang=Arabic" },
        { label: "Urdu", href: "archive.html?topic=HeartModel--H-E-A-R-T---TafseerFramework&lang=Urdu" },
        { label: "Malayalam", href: "archive.html?topic=HeartModel--H-E-A-R-T---TafseerFramework&lang=Malayalam" }
      ],
      partsByLanguage:{
        Arabic: [
          {
            partName: "HeartModel Surah wise H-E-A-R-T-TafseerFramework",
            pages: [
              { partPrefix: "Part 1", title: "Surah Al-Fatihah", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Arabic/Divine_Judgment_and_Resurrection_Explained.html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Arabic/Divine_Judgment_and_Resurrection_Explained%20(4).html" },
              { partPrefix: "Part 1", title: "Surah Qaf", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Arabic/Divine_Judgment_and_Resurrection_Explained%20(8).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qalam", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Arabic/Divine_Judgment_and_Resurrection_Explained%20(13).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qamar", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Arabic/Divine_Judgment_and_Resurrection_Explained%20(16).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qadr", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Arabic/Divine_Judgment_and_Resurrection_Explained%20(23).html" }
            ],
            pdfFile: "",
            coverImage: "assets/EngliashBook1.png"
          }
        ] ,
        
        English: [
          {
            partName: "HeartModel Surah wise H-E-A-R-T-TafseerFramework",
            pages: [
              { partPrefix: "Part 1", title: "Surah Al-Fatihah", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/English/Divine_Judgment_and_Resurrection_Explained%20(1).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/English/Divine_Judgment_and_Resurrection_Explained%20(5).html" },
              { partPrefix: "Part 1", title: "Surah Qaf", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/English/Divine_Judgment_and_Resurrection_Explained%20(9).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qalam", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/English/Divine_Judgment_and_Resurrection_Explained%20(12).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qamar", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/English/Divine_Judgment_and_Resurrection_Explained%20(17).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qadr", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/English/Divine_Judgment_and_Resurrection_Explained%20(21).html" }
            ],
            pdfFile: "",
            coverImage: "assets/EngliashBook1.png"
          }
        ],
        
        Urdu: [
          {
            partName: "HeartModel Surah wise H-E-A-R-T-TafseerFramework",
            pages: [
              { partPrefix: "Part 1", title: "Surah Al-Fatihah", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Urdu/Divine_Judgment_and_Resurrection_Explained%20(3).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Urdu/Divine_Judgment_and_Resurrection_Explained%20(6).html" },
              { partPrefix: "Part 1", title: "Surah Qaf", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Urdu/Divine_Judgment_and_Resurrection_Explained%20(10).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qalam", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Urdu/Divine_Judgment_and_Resurrection_Explained%20(14).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qamar", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Urdu/Divine_Judgment_and_Resurrection_Explained%20(18).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qadr", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Urdu/Divine_Judgment_and_Resurrection_Explained%20(22).html" }
            ],
            pdfFile: "",
            coverImage: "assets/EngliashBook1.png"
          }
        ],
        Malayalam: [
          {
            partName: "HeartModel Surah wise H-E-A-R-T-TafseerFramework",
            pages: [
              { partPrefix: "Part 1", title: "Surah Al-Fatihah", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Malayalam/Divine_Judgment_and_Resurrection_Explained%20(2).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qasas", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Malayalam/Divine_Judgment_and_Resurrection_Explained%20(7).html" },
              { partPrefix: "Part 1", title: "Surah Qaf", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Malayalam/Divine_Judgment_and_Resurrection_Explained%20(11).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qalam", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Malayalam/Divine_Judgment_and_Resurrection_Explained%20(15).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qamar", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Malayalam/Divine_Judgment_and_Resurrection_Explained%20(19).html" },
              { partPrefix: "Part 1", title: "Surah Al-Qadr", href: "HTM-Files/H-E-A-R-TTafseer%20Framework/Malayalam/Divine_Judgment_and_Resurrection_Explained%20(20).html" }
            ],
            pdfFile: "",
            coverImage: "assets/EngliashBook1.png"
          }
        ]         



      }
    }
  ],
  layer2: []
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