(() => {
  const root = document.documentElement;
  const translations = {
    en: {
      skip:"Skip to content",navWork:"Portfolio",navApproach:"My approach",navAbout:"About",navContact:"Contact",
      eyebrow:"DATA ANALYTICS · COMPUTER SCIENCE · CONTINUOUS LEARNING",
      headline:"Making data <em>clearer,</em> so decisions can be better informed.",
      intro:"I’m Mohammed Elshaikh, a Computer Science student with a strong focus on data analytics. I enjoy turning raw information into structured analysis, meaningful visualizations, and evidence-led explanations. I’m also building toward a longer-term path in data engineering.",
      explore:"Explore my work",sayHello:"Contact me",location:"Based in Sudan",degree:"BSc Computer Science · Currently studying",
      visualLabel:"ANALYTICAL THINKING IN PRACTICE",visualCaption:"Question → analysis → insight",sectionWork:"PROJECT PORTFOLIO",
      workTitle:"Evidence of work, <em>not just interests.</em>",workLead:"This portfolio brings together completed work and the areas I’m actively developing. Each project will be added when it is ready to be presented and evaluated.",
      records:"DATA POINTS",published:"PUBLISHED PROJECT",projectTitle:"Subscription Churn Analysis",
      projectDesc:"An end-to-end analytical study of subscription cancellations, combining data preparation, exploratory analysis, and statistical investigation. The case study focuses on what the available data supports, how strong the observed relationships are, and where the evidence has limits.",
      projectType:"Data analytics · Exploratory and statistical analysis",readCase:"Explore the case study",
      oneProject:"This is the first case study published here, not the limit of the portfolio. Additional projects will appear as they are completed and documented.",
      developing:"AREAS IN DEVELOPMENT",notProjects:"Professional interests and learning priorities",
      learningState:"CORE SPECIALISM",longTermState:"LONG-TERM CAREER PATH",developingState:"COMPLEMENTARY SKILL",
      analyticsTitle:"Data analytics",analyticsDesc:"My primary professional focus: exploring data, applying statistical reasoning, building visual narratives, and translating findings into clear recommendations.",
      engineeringTitle:"Data engineering",engineeringDesc:"The next technical horizon: database design, data modelling, transformation pipelines, and reliable data infrastructure.",
      visualTitle:"Data visualization",visualDesc:"Making analytical findings accessible through thoughtful dashboards, visual design, and concise communication.",
      sectionApproach:"ANALYTICAL APPROACH",approachTitle:"Good analysis starts with <em>the right question.</em>",approachLead:"Tools matter, but sound analysis depends on the decisions behind them. I aim to make each stage deliberate, explainable, and proportionate to the evidence.",
      stepOne:"Define the problem",stepOneDesc:"Establish the business or research question and the decision the analysis should inform.",
      stepTwo:"Assess the data",stepTwoDesc:"Review sources, structure, completeness, quality, and assumptions before drawing conclusions.",
      stepThree:"Analyse with purpose",stepThreeDesc:"Select techniques that fit the question, validate the results, and avoid overstating what they mean.",
      stepFour:"Communicate clearly",stepFourDesc:"Present the findings, their practical meaning, and the limitations that decision-makers should understand.",
      sectionAbout:"PROFILE",aboutTitle:"A computer science foundation, with <em>data at the centre.</em>",
      aboutP1:"I’m studying for a BSc in Computer Science at the University of the People. Alongside my degree, I’m developing a focused skill set in data analytics through structured study and practical projects. My interests include analytical problem-solving, statistics, databases, and effective data communication.",
      aboutP2:"My longer-term goal is to understand the full data lifecycle — from collection and analysis to the engineering systems that make data accessible, consistent, and dependable.",
      educationLabel:"ACADEMIC BACKGROUND",educationDegree:"BSc in Computer Science",inProgress:"In progress",
      sectionToolkit:"SKILLS & PROFESSIONAL DEVELOPMENT",toolkitTitle:"Building a practical <em>analytical toolkit.</em>",toolkitLead:"The technologies below reflect tools I use or am developing experience with. I value sound problem-solving and transparent methods over a long list of software names.",
      toolData:"Data analysis",toolStats:"Statistics",toolViz:"Visualization",toolWorkflow:"Data workflow",
      featuredCredential:"FEATURED PROFESSIONAL CERTIFICATE",
      credentialDesc:"A structured programme in the data analytics process — from defining questions and preparing data to analysis, visualization, and communicating insights.",
      credentialStatus:"Completed · Verified credential",viewCredential:"View certificate",
      currentDevelopment:"CURRENT DEVELOPMENT",learningTwo:"Google UX Design",learningTwoStatus:"In progress",
      additionalCredentials:"OTHER COMPLETED CERTIFICATES",completedOthers:"Google IT Support · Project Management",completedOthersStatus:"Additional professional training",
      futureStudy:"FURTHER DEVELOPMENT",learningFuture:"Data engineering",learningFutureStatus:"Long-term area of study",
      sectionContact:"GET IN TOUCH",contactTitle:"Open to meaningful <em>work and collaboration.</em>",contactDesc:"I welcome conversations about data analytics, project collaboration, and opportunities where careful analysis can make a difference. Email is the best way to reach me.",
      footer:"Selected work and an evolving professional practice.",backTop:"Back to top ↑"
    },
    ar: {
      skip:"تجاوز إلى المحتوى",navWork:"أعمالي",navApproach:"منهجيتي",navAbout:"نبذة شخصية",navContact:"تواصل",
      eyebrow:"تحليل البيانات · علوم الحاسوب · تعلّم مستمر",
      headline:"أبحث في البيانات عن <em>معنى أوضح</em> ورؤية تسند القرار.",
      intro:"أنا محمد الشيخ، طالب علوم حاسوب ينصبّ اهتمامي المهني على تحليل البيانات. أستمتع بتحويل البيانات الخام إلى تحليل منظم، وتصوّرات بصرية ذات دلالة، وقراءات تستند إلى الأدلة. وأعمل بالتوازي على بناء أساس تقني يمهّد لي التخصص مستقبلًا في هندسة البيانات.",
      explore:"تصفّح أعمالي",sayHello:"راسلني",location:"السودان",degree:"بكالوريوس علوم الحاسوب · طالب",
      visualLabel:"التفكير التحليلي في التطبيق",visualCaption:"سؤال ← تحليل ← استبصار",sectionWork:"معرض الأعمال",
      workTitle:"أعمال قابلة للفحص، <em>لا مجرد اهتمامات.</em>",workLead:"يجمع هذا الملف ما أنجزته من أعمال وما أعمل على تطويره مهنيًا. ولا أدرج أي مشروع ضمن الأعمال المنشورة إلا بعد اكتماله وتجهيزه للعرض والتقييم.",
      records:"سجلًا",published:"مشروع منشور",projectTitle:"تحليل إلغاء الاشتراكات",
      projectDesc:"دراسة تحليلية متكاملة لظاهرة إلغاء الاشتراكات، تجمع بين إعداد البيانات وتحليلها استكشافيًا وفحصها إحصائيًا. وتركّز على ما تسمح البيانات بإثباته، وقوة العلاقات المرصودة، والحدود التي ينبغي مراعاتها عند تفسير النتائج.",
      projectType:"تحليل البيانات · التحليل الاستكشافي والإحصائي",readCase:"اطّلع على دراسة الحالة",
      oneProject:"هذه أول دراسة حالة منشورة في الملف، وليست سقف ما أطمح إلى عرضه. ستُضاف الأعمال تباعًا بعد إنجازها وتوثيقها.",
      developing:"مسارات أعمل على تطويرها",notProjects:"اهتمامات مهنية وأولويات للتعلّم",
      learningState:"التخصص الأساسي",longTermState:"مسار مهني مستقبلي",developingState:"مهارة مساندة",
      analyticsTitle:"تحليل البيانات",analyticsDesc:"محور اهتمامي المهني الأول: استكشاف البيانات، وتوظيف التفكير الإحصائي، وبناء تصورات بصرية، وتحويل النتائج إلى خلاصات واضحة قابلة للاستخدام.",
      engineeringTitle:"هندسة البيانات",engineeringDesc:"امتداد تقني أسعى إليه على المدى البعيد: تصميم قواعد البيانات، ونمذجتها، وبناء مسارات المعالجة، وتطوير بنية بيانات موثوقة.",
      visualTitle:"التصور البياني للبيانات",visualDesc:"تقديم النتائج التحليلية بصورة مفهومة من خلال لوحات معلومات مدروسة وتصميم بصري وتواصل موجز.",
      sectionApproach:"منهجيتي في التحليل",approachTitle:"التحليل الجيد يبدأ <em>بسؤال يستحق الإجابة.</em>",approachLead:"الأدوات مهمة، لكن جودة التحليل تتحدد أيضًا بالقرارات المنهجية التي تقف وراءها. أحرص على أن تكون كل مرحلة مقصودة، قابلة للتفسير، ومتناسبة مع قوة الأدلة المتاحة.",
      stepOne:"تحديد المسألة",stepOneDesc:"صياغة السؤال العملي أو البحثي وتحديد القرار الذي يُفترض أن يسنده التحليل.",
      stepTwo:"تقييم البيانات",stepTwoDesc:"فحص المصادر والبنية والاكتمال والجودة والافتراضات قبل استخلاص النتائج.",
      stepThree:"تحليل منضبط",stepThreeDesc:"اختيار الأساليب الملائمة للسؤال، والتحقق من النتائج، وتجنب تحميلها ما لا تحتمل.",
      stepFour:"عرض النتائج",stepFourDesc:"توضيح ما تكشفه البيانات، وما تعنيه عمليًا، والقيود التي ينبغي لصاحب القرار إدراكها.",
      sectionAbout:"نبذة شخصية",aboutTitle:"تكوين في علوم الحاسوب، <em>والبيانات في القلب.</em>",
      aboutP1:"أدرس بكالوريوس علوم الحاسوب في جامعة University of the People، وأعمل إلى جانب دراستي على بناء مسار متخصص في تحليل البيانات من خلال التعلم المنظم والممارسة العملية. وتشمل اهتماماتي حل المسائل تحليليًا، والإحصاء، وقواعد البيانات، والتواصل الفعّال بالبيانات.",
      aboutP2:"أما طموحي على المدى البعيد فهو فهم دورة حياة البيانات كاملة؛ من جمعها وتحليلها إلى بناء الأنظمة الهندسية التي تجعلها متاحة ومتسقة وجديرة بالاعتماد.",
      educationLabel:"المؤهل الأكاديمي",educationDegree:"بكالوريوس علوم الحاسوب",inProgress:"قيد الدراسة",
      sectionToolkit:"المهارات والتطوير المهني",toolkitTitle:"أبني مجموعة أدوات <em>تحليلية متكاملة.</em>",toolkitLead:"تعكس التقنيات التالية ما أستخدمه أو أعمل على اكتساب خبرة فيه. أقدّم جودة التفكير ووضوح المنهج على مجرد تعداد أسماء الأدوات.",
      toolData:"تحليل البيانات",toolStats:"الإحصاء",toolViz:"التصور البياني",toolWorkflow:"سير العمل",
      featuredCredential:"الشهادة المهنية الأبرز",
      credentialDesc:"برنامج مهني متكامل في منهجية تحليل البيانات؛ يبدأ بتحديد الأسئلة وإعداد البيانات، ويمتد إلى التحليل والتصور البياني واستخلاص الرؤى وعرضها.",
      credentialStatus:"مكتملة · رابط إثبات الشهادة",viewCredential:"عرض الشهادة",
      currentDevelopment:"أعمل على تطويرها حاليًا",learningTwo:"تصميم تجربة المستخدم من Google",learningTwoStatus:"قيد الدراسة",
      additionalCredentials:"شهادات أخرى",completedOthers:"الدعم التقني من Google · إدارة المشروعات",completedOthersStatus:"شهادات مهنية مكتملة",
      futureStudy:"تطوير مستقبلي",learningFuture:"هندسة البيانات",learningFutureStatus:"مسار أطمح إلى التعمق فيه",
      sectionContact:"التواصل المهني",contactTitle:"منفتح على فرص <em>العمل والتعاون المثمر.</em>",contactDesc:"يسعدني التواصل بشأن فرص تحليل البيانات، والتعاون في المشروعات، والأعمال التي يمكن أن يسهم فيها التحليل الدقيق. البريد الإلكتروني هو أفضل وسيلة للوصول إليّ.",
      footer:"أعمال مختارة ومسار مهني في طور النمو.",backTop:"العودة إلى الأعلى ↑"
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
  document.querySelector("[data-language]")?.addEventListener("click",() => { language = language === "en" ? "ar" : "en"; setLanguage(language); applyTheme(); });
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