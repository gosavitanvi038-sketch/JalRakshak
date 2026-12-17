(function () {
  "use strict";

  const STORAGE_USERS_KEY = "jalrakshak_users_v1";
  const STORAGE_SESSION_KEY = "jalrakshak_session_v1";
  const STORAGE_LANG_KEY = "jalrakshak_lang_v1";
  const EMBEDDED_CONTAINER_ID = "bp-embedded-webchat";

  const I18N = {
    en: {
      langName: "English",
      sdgBadge: "UN SDG 6 • Clean Water & Sanitation",
      authTitle: "Is Your Water Safe? Ask JalRakshak",
      authLead: "Sign in or create an account to access the multilingual AI water safety dashboard.",
      tabLogin: "Login",
      tabRegister: "Register",
      labelIdentifier: "Email or Mobile Number",
      labelPassword: "Password",
      labelName: "Full Name",
      labelLocation: "Village / Town (Optional)",
      labelConfirmPassword: "Confirm Password",
      btnLogin: "Sign In to Dashboard",
      btnDemo: "Quick Demo Access",
      btnRegister: "Create Account & Continue",
      btnLogout: "Logout",
      navAssistant: "AI Chatbot Assistant",
      navSafety: "Water Safety & Purification",
      navDiseases: "Waterborne Diseases",
      navConservation: "Save Water & Hygiene",
      navSchemes: "Govt. Water Schemes",
      labelLanguage: "Preferred Language",
      welcomeTitle: "Welcome, {name} — Is Your Water Safe?",
      welcomeSub:
        "Ask natural questions in English, Hindi, or Marathi about drinking water safety, purification, diseases, conservation, or government schemes.",
      chatTitle: "JalRakshak AI Assistant",
      btnNewChat: "New Conversation",
      composerPlaceholder: "Ask JalRakshak AI about water safety...",
      statusConnecting: "Connecting to Botpress AI...",
      statusReady: "Connected • Botpress AI Ready",
      statusOffline: "Botpress AI unavailable (check internet connection)",
      noticeLoading: "Loading JalRakshak Botpress AI interface...",
      noticeNotReady: "Botpress AI is still initializing. Please wait a moment and try again.",
      noticeOffline:
        "Could not load Botpress Webchat v5.0. Please verify internet access and ensure cdn.botpress.cloud is not blocked.",
      card1Title: "Check Water Quality",
      card1Desc:
        "Inspect water colour, smell, and taste before drinking. Ask JalRakshak AI for purification steps if water looks cloudy or yellow.",
      card1Btn: "Ask AI About Water Quality",
      card2Title: "Disease Info",
      card2Desc:
        "Learn symptoms and prevention for diarrhoea, typhoid, cholera, and hepatitis caused by contaminated drinking water.",
      card2Btn: "Ask AI About Diseases",
      card3Title: "Save Water",
      card3Desc:
        "Practical household and village water conservation, rainwater harvesting, and safe water storage habits.",
      card3Btn: "Ask AI for Saving Tips",
      secSafetyTitle: "Drinking Water Safety & Purification Methods",
      secSafetyDesc: "Simple household methods to make unsafe water safe for drinking.",
      secDiseasesTitle: "Waterborne Diseases & Prevention",
      secDiseasesDesc: "Recognize common waterborne illnesses early and protect your family.",
      secConservationTitle: "Water Conservation & General Hygiene",
      secConservationDesc: "Everyday practices to save water and keep village water sources clean.",
      secSchemesTitle: "Government Water & Sanitation Schemes",
      secSchemesDesc: "Public programs supporting safe drinking water and sanitation in India.",
      prompts: [
        { label: "Is my water safe?", topic: "waterCheck" },
        { label: "Purification methods", topic: "boiling" },
        { label: "Waterborne diseases", topic: "diseases" },
        { label: "Save water tips", topic: "saveWater" },
        { label: "Jal Jeevan Mission", topic: "jjm" }
      ],
      topicQuestions: {
        waterCheck:
          "How can I check if my drinking water is safe? What should I do if it looks yellow or has a bad smell?",
        diseases:
          "What are the common waterborne diseases like diarrhoea, typhoid, and cholera, and how can we prevent them?",
        saveWater: "Give me practical tips to save water at home and in our village.",
        boiling: "How long should we boil drinking water to make it safe, and how should we store it?",
        filtration: "What simple water filtration methods can be used at home in rural areas?",
        chlorination: "How do chlorine tablets and solar water disinfection (SODIS) work safely?",
        cholera: "What are the symptoms of cholera and severe diarrhoea, and how do we prepare ORS?",
        typhoid: "How does typhoid spread through water and how can a family stay protected?",
        hygiene: "What daily water hygiene and handwashing habits keep drinking water safe?",
        rainwater: "How can households collect and use rainwater harvesting safely?",
        sanitation: "How does proper sanitation protect wells and handpumps from contamination?",
        jjm: "Explain Jal Jeevan Mission and how it helps rural households get safe tap water.",
        sbm: "How does Swachh Bharat Mission help keep village drinking water sources clean?",
        ftk: "How do Field Test Kits (FTK) test village drinking water quality?"
      }
    },
    hi: {
      langName: "Hindi",
      sdgBadge: "UN SDG 6 • स्वच्छ जल और स्वच्छता",
      authTitle: "क्या आपका पानी सुरक्षित है? जलरक्षक से पूछें",
      authLead: "बहुभाषी AI जल सुरक्षा डैशबोर्ड खोलने के लिए लॉगिन करें या नया खाता बनाएं।",
      tabLogin: "लॉगिन",
      tabRegister: "रजिस्टर करें",
      labelIdentifier: "ईमेल या मोबाइल नंबर",
      labelPassword: "पासवर्ड",
      labelName: "पूरा नाम",
      labelLocation: "गाँव / शहर (वैकल्पिक)",
      labelConfirmPassword: "पासवर्ड की पुष्टि करें",
      btnLogin: "डैशबोर्ड में लॉगिन करें",
      btnDemo: "त्वरित डेमो प्रवेश",
      btnRegister: "खाता बनाएं और आगे बढ़ें",
      btnLogout: "लॉगआउट",
      navAssistant: "AI चैटबॉट सहायक",
      navSafety: "जल सुरक्षा और शुद्धिकरण",
      navDiseases: "जलजनित रोग",
      navConservation: "जल संरक्षण और स्वच्छता",
      navSchemes: "सरकारी जल योजनाएं",
      labelLanguage: "पसंदीदा भाषा",
      welcomeTitle: "स्वागत है, {name} — क्या आपका पानी सुरक्षित है?",
      welcomeSub:
        "पीने के पानी की सुरक्षा, शुद्धिकरण, जलजनित रोगों, जल संरक्षण या सरकारी योजनाओं के बारे में हिंदी, अंग्रेजी या मराठी में पूछें।",
      chatTitle: "जलरक्षक AI सहायक",
      btnNewChat: "नई बातचीत",
      composerPlaceholder: "पानी की सुरक्षा के बारे में पूछें...",
      statusConnecting: "Botpress AI से जुड़ रहा है...",
      statusReady: "कनेक्टेड • Botpress AI तैयार है",
      statusOffline: "Botpress AI उपलब्ध नहीं है (इंटरनेट जांचें)",
      noticeLoading: "जलरक्षक Botpress AI लोड हो रहा है...",
      noticeNotReady: "Botpress AI अभी लोड हो रहा है। कृपया थोड़ी देर बाद प्रयास करें।",
      noticeOffline:
        "Botpress Webchat v5.0 लोड नहीं हो सका। कृपया इंटरनेट कनेक्शन जांचें।",
      card1Title: "पानी की गुणवत्ता जांचें",
      card1Desc:
        "पीने से पहले पानी का रंग, गंध और स्वाद जांचें। गंदा या पीला पानी दिखने पर AI से शुद्धिकरण के उपाय पूछें।",
      card1Btn: "AI से गुणवत्ता के बारे में पूछें",
      card2Title: "रोगों की जानकारी",
      card2Desc:
        "दूषित पानी से होने वाले दस्त, टाइफाइड, हैजा और पीलिया के लक्षण व बचाव के उपाय जानें।",
      card2Btn: "AI से रोगों के बारे में पूछें",
      card3Title: "पानी बचाएं",
      card3Desc:
        "घर और गाँव में पानी बचाने, वर्षा जल संचयन और सुरक्षित भंडारण के आसान तरीके।",
      card3Btn: "AI से बचत के उपाय पूछें",
      secSafetyTitle: "पीने के पानी की सुरक्षा और शुद्धिकरण के तरीके",
      secSafetyDesc: "असुरक्षित पानी को पीने योग्य बनाने के सरल घरेलू उपाय।",
      secDiseasesTitle: "जलजनित रोग और उनसे बचाव",
      secDiseasesDesc: "पानी से होने वाली बीमारियों की समय पर पहचान और सुरक्षा।",
      secConservationTitle: "जल संरक्षण और सामान्य स्वच्छता",
      secConservationDesc: "पानी बचाने और जल स्रोतों को स्वच्छ रखने की दैनिक आदतें।",
      secSchemesTitle: "सरकारी जल एवं स्वच्छता योजनाएं",
      secSchemesDesc: "भारत में सुरक्षित पेयजल और स्वच्छता के लिए प्रमुख योजनाएं।",
      prompts: [
        { label: "क्या मेरा पानी सुरक्षित है?", topic: "waterCheck" },
        { label: "पानी शुद्ध करने के तरीके", topic: "boiling" },
        { label: "जलजनित रोग", topic: "diseases" },
        { label: "पानी बचाने के उपाय", topic: "saveWater" },
        { label: "जल जीवन मिशन", topic: "jjm" }
      ],
      topicQuestions: {
        waterCheck:
          "कृपया हिंदी में बताएं: मैं कैसे जांचूं कि मेरा पीने का पानी सुरक्षित है? अगर पानी पीला हो या बदबू आए तो क्या करूं?",
        diseases:
          "कृपया हिंदी में बताएं: दूषित पानी से दस्त, टाइफाइड और हैजा जैसे कौन से रोग होते हैं और उनसे कैसे बचें?",
        saveWater: "कृपया हिंदी में घर और गाँव में पानी बचाने के आसान उपाय बताएं।",
        boiling: "कृपया हिंदी में बताएं: पानी को सुरक्षित बनाने के लिए कितनी देर उबालना चाहिए?",
        filtration: "कृपया हिंदी में ग्रामीण घरों के लिए सरल पानी छानने के तरीके बताएं।",
        chlorination: "कृपया हिंदी में क्लोरीन की गोली और सोलर डिसइन्फेक्शन (SODIS) के बारे में बताएं।",
        cholera: "कृपया हिंदी में हैजा और दस्त में ORS बनाने का तरीका और लक्षण बताएं।",
        typhoid: "कृपया हिंदी में टाइफाइड पानी से कैसे फैलता है और इससे बचाव कैसे करें?",
        hygiene: "कृपया हिंदी में पीने के पानी की स्वच्छता और हाथ धोने के नियम बताएं।",
        rainwater: "कृपया हिंदी में वर्षा जल संचयन (Rainwater Harvesting) के आसान तरीके बताएं।",
        sanitation: "कृपया हिंदी में कुएं और हैंडपंप के आसपास स्वच्छता कैसे रखें, यह बताएं।",
        jjm: "कृपया हिंदी में जल जीवन मिशन क्या है और इससे ग्रामीण परिवारों को क्या लाभ मिलता है, बताएं।",
        sbm: "कृपया हिंदी में स्वच्छ भारत मिशन (ग्रामीण) जल स्रोतों को स्वच्छ रखने में कैसे मदद करता है?",
        ftk: "कृपया हिंदी में फील्ड टेस्ट किट (FTK) से पानी की गुणवत्ता कैसे जांची जाती है?"
      }
    },
    mr: {
      langName: "Marathi",
      sdgBadge: "UN SDG 6 • स्वच्छ पाणी आणि स्वच्छता",
      authTitle: "तुमचे पाणी सुरक्षित आहे का? जलरक्षकला विचारा",
      authLead: "बहुभाषिक AI जल सुरक्षा डॅशबोर्ड वापरण्यासाठी लॉगिन करा किंवा नवीन खाते तयार करा.",
      tabLogin: "लॉगिन",
      tabRegister: "नोंदणी करा",
      labelIdentifier: "ईमेल किंवा मोबाईल क्रमांक",
      labelPassword: "पासवर्ड",
      labelName: "पूर्ण नाव",
      labelLocation: "गाव / शहर (ऐच्छिक)",
      labelConfirmPassword: "पासवर्डची पुष्टी करा",
      btnLogin: "डॅशबोर्डवर प्रवेश करा",
      btnDemo: "त्वरित डेमो प्रवेश",
      btnRegister: "खाते तयार करा आणि पुढे जा",
      btnLogout: "लॉगआउट",
      navAssistant: "AI चॅटबॉट सहाय्यक",
      navSafety: "जल सुरक्षा आणि शुद्धीकरण",
      navDiseases: "पाण्यामुळे होणारे आजार",
      navConservation: "पाणी बचत आणि स्वच्छता",
      navSchemes: "सरकारी जल योजना",
      labelLanguage: "पसंतीची भाषा",
      welcomeTitle: "स्वागत आहे, {name} — तुमचे पाणी सुरक्षित आहे का?",
      welcomeSub:
        "पिण्याच्या पाण्याची सुरक्षितता, शुद्धीकरण, आजार, पाणी बचत किंवा सरकारी योजनांबद्दल मराठी, हिंदी किंवा इंग्रजीत प्रश्न विचारा.",
      chatTitle: "जलरक्षक AI सहाय्यक",
      btnNewChat: "नवीन संवाद",
      composerPlaceholder: "पाण्याच्या सुरक्षिततेबद्दल विचारा...",
      statusConnecting: "Botpress AI शी जोडत आहे...",
      statusReady: "जोडलेले • Botpress AI तयार आहे",
      statusOffline: "Botpress AI उपलब्ध नाही (इंटरनेट तपासा)",
      noticeLoading: "जलरक्षक Botpress AI लोड होत आहे...",
      noticeNotReady: "Botpress AI अद्याप सुरू होत आहे. कृपया काही सेकंदांनी प्रयत्न करा.",
      noticeOffline:
        "Botpress Webchat v5.0 लोड होऊ शकले नाही. कृपया इंटरनेट कनेक्शन तपासा.",
      card1Title: "पाण्याची गुणवत्ता तपासा",
      card1Desc:
        "पिण्यापूर्वी पाण्याचा रंग, वास आणि चव तपासा. पाणी गढूळ किंवा पिवळे दिसल्यास AI ला शुद्धीकरणाचे उपाय विचारा.",
      card1Btn: "AI ला गुणवत्तेबद्दल विचारा",
      card2Title: "आजारांची माहिती",
      card2Desc:
        "अशुद्ध पाण्यामुळे होणारे जुलाब, टायफॉइड, कॉलरा आणि कावीळ यांची लक्षणे व प्रतिबंधाचे उपाय जाणून घ्या.",
      card2Btn: "AI ला आजारांबद्दल विचारा",
      card3Title: "पाणी वाचवा",
      card3Desc:
        "घर आणि गावात पाणी बचत, पावसाचे पाणी साठवण आणि स्वच्छ जलसाठ्याच्या सोप्या सवयी.",
      card3Btn: "AI ला बचतीचे उपाय विचारा",
      secSafetyTitle: "पिण्याच्या पाण्याची सुरक्षा आणि शुद्धीकरणाचे उपाय",
      secSafetyDesc: "असुरक्षित पाणी पिण्यायोग्य करण्यासाठी सोपे घरगुती उपाय.",
      secDiseasesTitle: "पाण्यामुळे होणारे आजार आणि प्रतिबंध",
      secDiseasesDesc: "पाण्याशी संबंधित आजार लवकर ओळखा आणि कुटुंबाचे रक्षण करा.",
      secConservationTitle: "पाणी बचत आणि स्वच्छता",
      secConservationDesc: "पाणी वाचवण्याच्या आणि पाण्याचे स्रोत स्वच्छ ठेवण्याच्या सवयी.",
      secSchemesTitle: "सरकारी जल आणि स्वच्छता योजना",
      secSchemesDesc: "भारतातील स्वच्छ पेयजल आणि स्वच्छतेसाठी प्रमुख सरकारी उपक्रम.",
      prompts: [
        { label: "माझे पाणी सुरक्षित आहे का?", topic: "waterCheck" },
        { label: "पाणी शुद्ध करण्याचे उपाय", topic: "boiling" },
        { label: "पाण्यामुळे होणारे आजार", topic: "diseases" },
        { label: "पाणी वाचवण्याचे उपाय", topic: "saveWater" },
        { label: "जल जीवन मिशन", topic: "jjm" }
      ],
      topicQuestions: {
        waterCheck:
          "कृपया मराठीत उत्तर द्या: माझे पिण्याचे पाणी सुरक्षित आहे का ते कसे तपासावे? पाणी पिवळे किंवा वास येत असल्यास काय करावे?",
        diseases:
          "कृपया मराठीत उत्तर द्या: अशुद्ध पाण्यामुळे जुलाब, टायफॉइड आणि कॉलरा हे आजार कसे होतात आणि त्यापासून बचाव कसा करावा?",
        saveWater: "कृपया मराठीत घर आणि गावात पाणी वाचवण्याचे सोपे उपाय सांगा.",
        boiling: "कृपया मराठीत सांगा: पाणी सुरक्षित होण्यासाठी किती वेळ उकळावे आणि कसे साठवावे?",
        filtration: "कृपया मराठीत ग्रामीण भागासाठी सोप्या पाणी गाळण्याच्या पद्धती सांगा.",
        chlorination: "कृपया मराठीत क्लोरीनच्या गोळ्या आणि सौर शुद्धीकरण (SODIS) बद्दल माहिती द्या.",
        cholera: "कृपया मराठीत कॉलरा व जुलाबाची लक्षणे आणि ओआरएस (ORS) कसे तयार करावे ते सांगा.",
        typhoid: "कृपया मराठीत टायफॉइड पाण्यापासून कसा पसरतो आणि काळजी कशी घ्यावी ते सांगा.",
        hygiene: "कृपया मराठीत पिण्याच्या पाण्याची स्वच्छता आणि हात धुण्याचे नियम सांगा.",
        rainwater: "कृपया मराठीत पावसाचे पाणी साठवण्याचे (Rainwater Harvesting) सोपे उपाय सांगा.",
        sanitation: "कृपया मराठीत विहिरी व हँडपंप परिसरात स्वच्छता कशी राखावी ते सांगा.",
        jjm: "कृपया मराठीत जल जीवन मिशन काय आहे आणि ग्रामीण घरांना त्याचा कसा फायदा होतो ते सांगा.",
        sbm: "कृपया मराठीत स्वच्छ भारत मिशन (ग्रामीण) पाण्याचे स्रोत स्वच्छ ठेवण्यास कशी मदत करते ते सांगा.",
        ftk: "कृपया मराठीत फील्ड टेस्ट किट (FTK) द्वारे पाण्याची गुणवत्ता कशी तपासतात ते सांगा."
      }
    }
  };

  let currentLang = loadStoredLang();
  let botInitialized = false;
  let botReady = false;

  // DOM References
  const authView = document.getElementById("auth-view");
  const dashboardView = document.getElementById("dashboard-view");
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const demoLoginBtn = document.getElementById("demo-login-btn");
  const authFeedback = document.getElementById("auth-feedback");

  const sidebar = document.getElementById("sidebar-nav");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const sidebarToggleBtn = document.getElementById("sidebar-toggle-btn");
  const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
  const logoutBtn = document.getElementById("logout-btn");

  const userAvatar = document.getElementById("user-avatar");
  const userDisplayName = document.getElementById("user-display-name");
  const userDisplayLocation = document.getElementById("user-display-location");
  const welcomeHeading = document.getElementById("welcome-heading");
  const welcomeSubtext = document.getElementById("welcome-subtext");

  const langSelects = document.querySelectorAll("[data-lang-select]");
  const navItems = document.querySelectorAll(".nav-item[data-nav-target]");
  const dashboardSections = document.querySelectorAll(".dashboard-section");
  const quickPromptsEl = document.getElementById("quick-prompts");
  const askAiButtons = document.querySelectorAll(".ask-ai-btn");
  const restartBotBtn = document.getElementById("restart-bot-btn");
  const botStatusDot = document.getElementById("bot-status-dot");
  const botStatusText = document.getElementById("bot-status-text");
  const botNotice = document.getElementById("bot-notice");

  function loadStoredLang() {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    return saved && I18N[saved] ? saved : "en";
  }

  function safeParseJson(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function getUsers() {
    return safeParseJson(localStorage.getItem(STORAGE_USERS_KEY), []);
  }

  function saveUsers(users) {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  }

  function getSession() {
    return safeParseJson(localStorage.getItem(STORAGE_SESSION_KEY), null);
  }

  function saveSession(user) {
    const sessionData = {
      name: user.name,
      identifier: user.identifier,
      location: user.location || "India",
      preferredLang: user.preferredLang || currentLang
    };
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionData));
    return sessionData;
  }

  function clearSession() {
    localStorage.removeItem(STORAGE_SESSION_KEY);
  }

  async function hashPassword(password) {
    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined") {
      const bytes = new TextEncoder().encode(password);
      const digest = await window.crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    // Simple deterministic fallback for restricted file:// environments without crypto.subtle
    let hash = 2166136261;
    for (let i = 0; i < password.length; i += 1) {
      hash ^= password.charCodeAt(i);
      hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
    }
    return "fnv-" + (hash >>> 0).toString(16);
  }

  function showAuthFeedback(message, type) {
    authFeedback.textContent = message;
    authFeedback.className = "auth-feedback " + type;
    authFeedback.hidden = false;
  }

  function clearAuthFeedback() {
    authFeedback.textContent = "";
    authFeedback.hidden = true;
  }

  function switchAuthTab(mode) {
    clearAuthFeedback();
    const isLogin = mode === "login";
    tabLogin.classList.toggle("active", isLogin);
    tabLogin.setAttribute("aria-selected", String(isLogin));
    tabRegister.classList.toggle("active", !isLogin);
    tabRegister.setAttribute("aria-selected", String(!isLogin));
    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;
  }

  function computeInitials(name) {
    const parts = (name || "JR").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "JR";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function openMobileSidebar() {
    sidebar.classList.add("open");
    sidebarBackdrop.hidden = false;
    sidebarToggleBtn.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    sidebarBackdrop.hidden = true;
    sidebarToggleBtn.setAttribute("aria-expanded", "false");
  }

  function activateDashboardSection(targetId) {
    dashboardSections.forEach((sec) => {
      sec.hidden = sec.id !== targetId;
    });
    navItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("data-nav-target") === targetId);
    });
    closeMobileSidebar();

    if (targetId === "sec-assistant" && window.botpress && botInitialized) {
      window.botpress.open();
    }
  }

  function applyTranslations() {
    const dict = I18N[currentLang] || I18N.en;
    document.documentElement.lang = currentLang;

    langSelects.forEach((sel) => {
      sel.value = currentLang;
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    const session = getSession();
    const displayName = session ? session.name : "Friend";
    welcomeHeading.textContent = dict.welcomeTitle.replace("{name}", displayName);
    welcomeSubtext.textContent = dict.welcomeSub;

    renderQuickPrompts();

    if (botReady || botInitialized) {
      botStatusText.textContent = dict.statusReady;
    } else if (typeof window.botpress === "undefined") {
      botStatusText.textContent = dict.statusOffline;
      botNotice.textContent = dict.noticeOffline;
    } else {
      botStatusText.textContent = dict.statusConnecting;
      botNotice.textContent = dict.noticeLoading;
    }
  }

  function renderQuickPrompts() {
    const dict = I18N[currentLang] || I18N.en;
    quickPromptsEl.innerHTML = "";
    dict.prompts.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "prompt-chip";
      btn.textContent = item.label;
      btn.addEventListener("click", () => {
        askBotTopic(item.topic);
      });
      quickPromptsEl.appendChild(btn);
    });
  }

  function syncBotpressConfig() {
    if (!window.botpress) return;
    const dict = I18N[currentLang] || I18N.en;
    const session = getSession();

    const payload = {
      configuration: {
        embeddedChatId: EMBEDDED_CONTAINER_ID,
        language: currentLang,
        composerPlaceholder: dict.composerPlaceholder
      }
    };

    if (session) {
      payload.user = {
        name: session.name,
        data: {
          preferredLanguage: dict.langName,
          location: session.location || "India"
        }
      };
    }

    try {
      window.botpress.config(payload);
    } catch (err) {
      console.error("Botpress configuration error:", err);
    }
  }

  function removeUnexpectedFloatingContainers() {
    document.querySelectorAll(".bpChatContainer").forEach((node) => {
      if (!node.closest("#" + EMBEDDED_CONTAINER_ID)) {
        node.remove();
      }
    });
  }

  function setupBotpressIntegration() {
    const dict = I18N[currentLang] || I18N.en;

    if (typeof window.botpress === "undefined") {
      botStatusDot.className = "status-dot error";
      botStatusText.textContent = dict.statusOffline;
      botNotice.className = "bot-notice error";
      botNotice.textContent = dict.noticeOffline;
      botNotice.hidden = false;
      return;
    }

    // Apply embeddedChatId immediately so v5.0 mounts directly into #bp-embedded-webchat
    // without creating a floating chat bubble.
    syncBotpressConfig();

    window.botpress.on("webchat:initialized", () => {
      botInitialized = true;
      syncBotpressConfig();
      removeUnexpectedFloatingContainers();

      botStatusDot.className = "status-dot connected";
      botStatusText.textContent = (I18N[currentLang] || I18N.en).statusReady;
      botNotice.hidden = true;

      if (!dashboardView.hidden) {
        window.botpress.open();
      }
    });

    window.botpress.on("webchat:ready", () => {
      botReady = true;
      botStatusDot.className = "status-dot connected";
      botStatusText.textContent = (I18N[currentLang] || I18N.en).statusReady;
      botNotice.hidden = true;

      const session = getSession();
      if (session) {
        window.botpress
          .updateUser({
            name: session.name,
            data: {
              preferredLanguage: (I18N[currentLang] || I18N.en).langName,
              location: session.location || "India"
            }
          })
          .catch((err) => {
            console.warn("Botpress updateUser skipped:", err);
          });
      }
    });

    window.botpress.on("error", (err) => {
      console.error("Botpress runtime error:", err);
      botStatusDot.className = "status-dot error";
      botStatusText.textContent = (I18N[currentLang] || I18N.en).statusOffline;
      botNotice.className = "bot-notice error";
      botNotice.textContent = (I18N[currentLang] || I18N.en).noticeOffline;
      botNotice.hidden = false;
    });

    // If Botpress takes longer or fails silently (e.g. blocked network), check after 10s
    window.setTimeout(() => {
      if (!botInitialized && !botReady) {
        if (window.botpress && window.botpress.error) {
          botStatusDot.className = "status-dot error";
          botStatusText.textContent = (I18N[currentLang] || I18N.en).statusOffline;
          botNotice.className = "bot-notice error";
          botNotice.textContent = (I18N[currentLang] || I18N.en).noticeOffline;
          botNotice.hidden = false;
        }
      }
    }, 10000);
  }

  async function askBotTopic(topicKey) {
    const dict = I18N[currentLang] || I18N.en;
    const question = dict.topicQuestions[topicKey];
    if (!question) return;

    activateDashboardSection("sec-assistant");
    document
      .getElementById("sec-assistant")
      .scrollIntoView({ behavior: "smooth", block: "start" });

    if (!window.botpress || !botInitialized) {
      botNotice.className = "bot-notice";
      botNotice.textContent = dict.noticeNotReady;
      botNotice.hidden = false;
      return;
    }

    try {
      window.botpress.open();
      await window.botpress.sendMessage(question);
    } catch (err) {
      console.error("Failed to send message to Botpress:", err);
      botNotice.className = "bot-notice error";
      botNotice.textContent = dict.noticeOffline;
      botNotice.hidden = false;
    }
  }

  function showDashboard(session) {
    authView.hidden = true;
    dashboardView.hidden = false;

    userAvatar.textContent = computeInitials(session.name);
    userDisplayName.textContent = session.name;
    userDisplayLocation.textContent = session.location || "India • SDG 6";

    applyTranslations();
    activateDashboardSection("sec-assistant");
    syncBotpressConfig();

    if (window.botpress && botInitialized) {
      window.botpress.open();
    }
  }

  function showAuth() {
    dashboardView.hidden = true;
    authView.hidden = false;
    closeMobileSidebar();
    applyTranslations();
  }

  // Event Listeners: Auth Tabs
  tabLogin.addEventListener("click", () => switchAuthTab("login"));
  tabRegister.addEventListener("click", () => switchAuthTab("register"));

  // Registration Handler
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearAuthFeedback();

    const name = document.getElementById("reg-name").value.trim();
    const identifier = document.getElementById("reg-identifier").value.trim().toLowerCase();
    const location = document.getElementById("reg-location").value.trim();
    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-confirm").value;

    if (name.length < 2) {
      showAuthFeedback("Please enter your full name.", "error");
      return;
    }
    if (identifier.length < 4) {
      showAuthFeedback("Please enter a valid email address or mobile number.", "error");
      return;
    }
    if (password.length < 6) {
      showAuthFeedback("Password must be at least 6 characters long.", "error");
      return;
    }
    if (password !== confirm) {
      showAuthFeedback("Passwords do not match.", "error");
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.identifier === identifier)) {
      showAuthFeedback("An account with this email or mobile number already exists. Please login.", "error");
      return;
    }

    const passwordHash = await hashPassword(password);
    const newUser = {
      name,
      identifier,
      location: location || "Rural India",
      preferredLang: currentLang,
      passwordHash,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    const session = saveSession(newUser);
    registerForm.reset();
    showDashboard(session);
  });

  // Login Handler
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearAuthFeedback();

    const identifier = document.getElementById("login-identifier").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    if (!identifier || !password) {
      showAuthFeedback("Please enter both your email/mobile and password.", "error");
      return;
    }

    const users = getUsers();
    const matched = users.find((u) => u.identifier === identifier);
    if (!matched) {
      showAuthFeedback("Account not found. Please check your details or register first.", "error");
      return;
    }

    const enteredHash = await hashPassword(password);
    if (matched.passwordHash !== enteredHash) {
      showAuthFeedback("Incorrect password. Please try again.", "error");
      return;
    }

    if (matched.preferredLang && I18N[matched.preferredLang]) {
      currentLang = matched.preferredLang;
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    }

    const session = saveSession(matched);
    loginForm.reset();
    showDashboard(session);
  });

  // Quick Demo Access (creates a local session without storing a hardcoded password)
  demoLoginBtn.addEventListener("click", () => {
    clearAuthFeedback();
    const session = saveSession({
      name: "Aasha Worker",
      identifier: "demo@jalrakshak.in",
      location: "Wardha, Maharashtra",
      preferredLang: currentLang
    });
    showDashboard(session);
  });

  // Logout
  logoutBtn.addEventListener("click", () => {
    clearSession();
    showAuth();
  });

  // Sidebar Navigation
  navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav-target");
      if (target) activateDashboardSection(target);
    });
  });

  sidebarToggleBtn.addEventListener("click", openMobileSidebar);
  sidebarCloseBtn.addEventListener("click", closeMobileSidebar);
  sidebarBackdrop.addEventListener("click", closeMobileSidebar);

  // Language Selectors (Auth + Mobile + Dashboard)
  langSelects.forEach((select) => {
    select.addEventListener("change", (event) => {
      const chosen = event.target.value;
      if (!I18N[chosen]) return;

      currentLang = chosen;
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);

      const session = getSession();
      if (session) {
        session.preferredLang = currentLang;
        saveSession(session);
      }

      applyTranslations();
      syncBotpressConfig();

      if (window.botpress && botReady && session) {
        window.botpress
          .updateUser({
            name: session.name,
            data: {
              preferredLanguage: (I18N[currentLang] || I18N.en).langName,
              location: session.location || "India"
            }
          })
          .catch(() => {});
      }
    });
  });

  // Ask AI buttons on Cards
  askAiButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.getAttribute("data-topic");
      if (topic) askBotTopic(topic);
    });
  });

  // Restart Conversation
  restartBotBtn.addEventListener("click", async () => {
    if (!window.botpress || !botInitialized) return;
    try {
      await window.botpress.restartConversation();
      window.botpress.open();
    } catch (err) {
      console.error("Could not restart Botpress conversation:", err);
    }
  });

  // Initialize App
  setupBotpressIntegration();
  const activeSession = getSession();
  if (activeSession) {
    showDashboard(activeSession);
  } else {
    showAuth();
  }
})();
