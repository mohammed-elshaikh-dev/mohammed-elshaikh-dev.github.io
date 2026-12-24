(() => {
  const root = document.documentElement;
  const translations = {
    en: {
      skip:"Skip to content",navWork:"Work",navApproach:"Approach",navAbout:"About",navContact:"Contact",
      eyebrow:"DATA · SYSTEMS · PROBLEM SOLVING",headline:"Turning data into <em>clearer questions</em> and useful answers.",
      intro:"I’m Mohammed — a Computer Science student building practical experience in data analytics, with a longer-term interest in data engineering. I use this space to document what I build, what I learn, and how my work develops.",
      explore:"Explore the work",sayHello:"Get in touch",location:"Based in Sudan",degree:"BSc Computer Science · In progress",
      visualLabel:"A WORK IN PROGRESS",visualCaption:"Curiosity → method → evidence",sectionWork:"SELECTED WORK",
      workTitle:"Built, explored, and <em>in progress.</em>",workLead:"A portfolio should reflect the actual state of the work. Published projects, active learning, and future areas are presented separately.",
      records:"RECORDS",published:"PUBLISHED CASE STUDY",projectTitle:"Subscription Churn Analysis",
      projectDesc:"A descriptive and inferential study of subscription cancellations. It examines observed associations, effect sizes, model estimates, and methodological limitations — without presenting correlation as causation or claiming predictive performance.",
      projectType:"Data analysis · Statistical reasoning",readCase:"Read case study",
      oneProject:"One case study is currently published. The portfolio is intended to grow as further work is completed and documented.",
      developing:"DEVELOPING AREAS",notProjects:"Focus areas — not published projects",learningState:"LEARNING PATH",longTermState:"LONG-TERM DIRECTION",developingState:"ONGOING DEVELOPMENT",
      analyticsTitle:"Data analytics",analyticsDesc:"Exploratory analysis, SQL, statistics, visualization, and communicating findings with appropriate context.",
      engineeringTitle:"Data engineering",engineeringDesc:"Building foundations in databases, data modelling, pipelines, and dependable data workflows.",
      visualTitle:"Visualization & communication",visualDesc:"Designing clear dashboards and presenting evidence in ways that support sound decisions.",
      sectionApproach:"HOW I WORK",approachTitle:"Understand first.<br><em>Then make it useful.</em>",approachLead:"I’m interested in the reasoning behind a result as much as the result itself: the question, the quality of the data, the choice of method, and the limits of what can be concluded.",
      stepOne:"Frame the question",stepOneDesc:"Clarify the problem, the decision, and what evidence would be useful.",
      stepTwo:"Understand the data",stepTwoDesc:"Inspect structure, provenance, quality, and assumptions before analysis.",
      stepThree:"Choose the method",stepThreeDesc:"Use tools and statistical methods that fit the question and data.",
      stepFour:"Explain the evidence",stepFourDesc:"Communicate findings, uncertainty, limitations, and reproducible steps.",
      sectionAbout:"ABOUT",aboutTitle:"A technical path shaped by <em>curiosity.</em>",
      aboutP1:"I’m a BSc Computer Science student at the University of the People. My current work centres on data analytics: asking useful questions, preparing data carefully, selecting appropriate methods, and communicating results responsibly.",
      aboutP2:"Over time, I want to deepen my understanding of the systems behind data — how it is stored, modelled, moved, validated, and made reliable for downstream use.",
      educationLabel:"EDUCATION",educationDegree:"BSc Computer Science",inProgress:"In progress",
      sectionToolkit:"TOOLS & LEARNING",toolkitTitle:"Tools I’m <em>working with.</em>",toolkitLead:"A practical toolkit in development. The list describes areas of use, not a claim of expert-level proficiency.",
      toolData:"Data work",toolStats:"Statistics",toolViz:"Visualization",toolWorkflow:"Workflow",
      learningLabel:"CURRENT LEARNING",learningOne:"Google Data Analytics",learningOneStatus:"In progress",learningTwo:"Google UX Design",learningTwoStatus:"In progress",
      completedLabel:"COMPLETED CERTIFICATE",completedOne:"Google IT Support",completedOneStatus:"Completed",
      sectionContact:"CONTACT",contactTitle:"Let’s talk about <em>good work.</em>",contactDesc:"For professional opportunities, collaboration, or a thoughtful conversation, email is the best way to reach me.",
      footer:"A growing record of work, learning, and ideas.",backTop:"Back to top ↑"
    },
    ar: {
      skip:"انتقل إلى المحتوى",navWork:"الأعمال",navApproach:"منهجيتي",navAbout:"نبذة عني",navContact:"التواصل",
      eyebrow:"البيانات · الأنظمة · حل المشكلات",headline:"أحوّل البيانات إلى <em>أسئلة أوضح</em> وإجابات نافعة.",
      intro:"أنا محمد، طالب علوم حاسوب أعمل على بناء خبرة عملية في تحليل البيانات، مع اهتمام مستقبلي بهندسة البيانات. أستخدم هذا الموقع لتوثيق ما أبنيه وما أتعلمه وكيف يتطور عملي.",
      explore:"استكشف الأعمال",sayHello:"تواصل معي",location:"مقيم في السودان",degree:"بكالوريوس علوم الحاسوب · قيد الدراسة",
      visualLabel:"مسار قيد البناء",visualCaption:"فضول ← منهج ← دليل",sectionWork:"نماذج من الأعمال",
      workTitle:"أعمال أُنجزت، وتجارب، <em>ومسارات قيد التطوير.</em>",workLead:"ينبغي أن يعكس الملف المهني الحالة الفعلية للعمل؛ لذلك نميز بين المشروعات المنشورة والتعلم الجاري ومجالات التطوير المستقبلية.",
      records:"سجل",published:"دراسة حالة منشورة",projectTitle:"تحليل إلغاء الاشتراكات",
      projectDesc:"دراسة وصفية واستدلالية لإلغاء الاشتراكات، تفحص الارتباطات المرصودة وحجوم الأثر وتقديرات النماذج والقيود المنهجية، دون تحويل الارتباط إلى علاقة سببية أو ادعاء أداء تنبؤي.",
      projectType:"تحليل البيانات · الاستدلال الإحصائي",readCase:"اقرأ دراسة الحالة",
      oneProject:"توجد حاليًا دراسة حالة واحدة منشورة. سيكبر هذا الملف كلما اكتمل عمل جديد ووُثّق بصورة مناسبة.",
      developing:"مجالات قيد التطوير",notProjects:"مسارات اهتمام وليست مشروعات منشورة",learningState:"مسار تعلم",longTermState:"اتجاه مستقبلي",developingState:"تطوير مستمر",
      analyticsTitle:"تحليل البيانات",analyticsDesc:"التحليل الاستكشافي وSQL والإحصاء والتصور البياني وتوصيل النتائج في سياقها الصحيح.",
      engineeringTitle:"هندسة البيانات",engineeringDesc:"بناء الأساس في قواعد البيانات ونمذجة البيانات وخطوط التدفق وسير العمل الموثوق.",
      visualTitle:"التصور والتواصل",visualDesc:"تصميم لوحات معلومات واضحة وعرض الأدلة بما يساعد على اتخاذ قرارات سليمة.",
      sectionApproach:"كيف أعمل",approachTitle:"نفهم أولًا،<br><em>ثم نجعل المعرفة نافعة.</em>",approachLead:"أهتم بمنطق الوصول إلى النتيجة بقدر اهتمامي بالنتيجة نفسها: السؤال، وجودة البيانات، واختيار المنهج، وحدود ما يمكن استنتاجه.",
      stepOne:"صياغة السؤال",stepOneDesc:"تحديد المشكلة والقرار المطلوب ونوع الدليل المفيد.",
      stepTwo:"فهم البيانات",stepTwoDesc:"فحص البنية والمصدر والجودة والافتراضات قبل التحليل.",
      stepThree:"اختيار المنهج",stepThreeDesc:"استخدام الأدوات والأساليب الإحصائية الملائمة للسؤال والبيانات.",
      stepFour:"تفسير الدليل",stepFourDesc:"عرض النتائج وعدم اليقين والقيود وخطوات إعادة التنفيذ.",
      sectionAbout:"نبذة عني",aboutTitle:"مسار تقني تصوغه <em>الرغبة في الفهم.</em>",
      aboutP1:"أنا طالب بكالوريوس علوم الحاسوب في جامعة University of the People. يتركز عملي حاليًا على تحليل البيانات: صياغة الأسئلة المفيدة، وإعداد البيانات بعناية، واختيار الأساليب المناسبة، وعرض النتائج بمسؤولية.",
      aboutP2:"أطمح مع الوقت إلى تعميق فهمي للأنظمة التي تقف خلف البيانات: كيف تُخزّن وتُمثّل وتُنقل ويُتحقق منها وتصبح موثوقة للاستخدام اللاحق.",
      educationLabel:"التعليم",educationDegree:"بكالوريوس علوم الحاسوب",inProgress:"قيد الدراسة",
      sectionToolkit:"الأدوات والتعلم",toolkitTitle:"أدوات أعمل <em>على تطوير استخدامها.</em>",toolkitLead:"مجموعة أدوات عملية قيد التطوير. يصف هذا القسم مجالات الاستخدام ولا يدّعي مستوى احترافيًا في كل أداة.",
      toolData:"العمل مع البيانات",toolStats:"الإحصاء",toolViz:"تصور البيانات",toolWorkflow:"سير العمل",
      learningLabel:"التعلم الحالي",learningOne:"Google Data Analytics",learningOneStatus:"قيد الدراسة",learningTwo:"Google UX Design",learningTwoStatus:"قيد الدراسة",
      completedLabel:"شهادة مكتملة",completedOne:"Google IT Support",completedOneStatus:"مكتملة",
      sectionContact:"التواصل",contactTitle:"لنتحدث عن <em>عمل جيد.</em>",contactDesc:"للفرص المهنية أو التعاون أو النقاش المعرفي، يُعد البريد الإلكتروني أفضل وسيلة للتواصل معي.",
      footer:"سجل متنامٍ للأعمال والتعلم والأفكار.",backTop:"العودة إلى الأعلى ↑"
    }
  };
  const setLanguage = (lang) => {
    const dict = translations[lang] || translations.en;
    root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dict,key)) node.innerHTML = dict[key];
    });
    const button = document.querySelector("[data-language]");
    if (button) { button.textContent = lang === "en" ? "العربية" : "English"; button.setAttribute("aria-label",lang === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"); }
    localStorage.setItem("portfolio-language",lang);
  };
  let language = localStorage.getItem("portfolio-language") || ((navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");
  setLanguage(language);
  document.querySelector("[data-language]")?.addEventListener("click",() => { language = language === "en" ? "ar" : "en"; setLanguage(language); });
  const themeOrder = ["auto","light","dark"];
  const themeNames = {auto:{en:"Auto",ar:"تلقائي"},light:{en:"Light",ar:"فاتح"},dark:{en:"Dark",ar:"داكن"}};
  const themeIcons = {auto:"◐",light:"☼",dark:"☾"};
  let theme = localStorage.getItem("portfolio-theme") || "auto";
  const applyTheme = () => {
    if (theme === "auto") root.removeAttribute("data-theme"); else root.dataset.theme = theme;
    const label = document.querySelector("[data-theme-label]");
    const icon = document.querySelector("[data-theme-icon]");
    if (label) label.textContent = themeNames[theme][language];
    if (icon) icon.textContent = themeIcons[theme];
    const btn = document.querySelector("[data-theme]");
    if (btn) btn.setAttribute("aria-label",language === "ar" ? "تغيير المظهر الحالي: " + themeNames[theme].ar : "Current theme: " + themeNames[theme].en + ". Change theme");
    localStorage.setItem("portfolio-theme",theme);
  };
  document.querySelector("[data-theme]")?.addEventListener("click",() => { theme = themeOrder[(themeOrder.indexOf(theme)+1)%themeOrder.length]; applyTheme(); });
  applyTheme();
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
  themeMedia.addEventListener?.("change",() => { if (theme === "auto") applyTheme(); });
})();