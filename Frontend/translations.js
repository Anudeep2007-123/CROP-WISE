// Built-in offline translations for CropWise Farmer Advisory Slip.
// Supports English (default), Telugu, Hindi, Malayalam, Kannada, and Tamil without any Google APIs.

const LANGUAGES = [
    { code: "en", label: "English", native: "English (Default)" },
    { code: "te", label: "Telugu", native: "తెలుగు (Telugu)" },
    { code: "hi", label: "Hindi", native: "हिन्दी (Hindi)" },
    { code: "ml", label: "Malayalam", native: "മലയാളം (Malayalam)" },
    { code: "kn", label: "Kannada", native: "ಕನ್ನಡ (Kannada)" },
    { code: "ta", label: "Tamil", native: "தமிழ் (Tamil)" }
];

const SLIP_TEXT = {
    en: {
        portalTitle: "CropWise — Farmer Crop & Fertilizer Advisory Slip",
        portalSubtitle: "Agricultural Officer Field Consultation Summary",
        slipDate: "Date",
        farmerName: "Farmer Name",
        officerName: "Agricultural Officer",
        location: "Location",
        season: "Season",
        weatherHeading: "Weather & Soil Details",
        temperature: "Temperature",
        humidity: "Humidity",
        rainfall: "Rainfall",
        soilPh: "Soil pH",
        nitrogen: "Nitrogen",
        organicCarbon: "Organic Carbon",
        clay: "Clay",
        sand: "Sand",
        weatherForecastNote: "Based on seasonal weather forecast for your district.",
        weatherHistoricalNote: "Based on 1997–2015 district historical weather averages.",
        top3Heading: "Top 3 Recommended Crops",
        rank1: "1st Choice (Best Match)",
        rank2: "2nd Choice",
        rank3: "3rd Choice",
        confidence: "Confidence",
        cropReasonTemplate: "Ranked by CropWise using your soil ({sand}% sand, {clay}% clay, pH {ph}) and local weather.",
        fertilizerHeading: "Fertilizer Guide (Per Hectare)",
        nutrientsLabel: "Recommended Nutrients (kg/ha)",
        bagsLabel: "Fertilizer Quantities (kg/ha)",
        urea: "Urea",
        ssp: "SSP",
        mop: "MOP",
        soilCheckHeading: "Soil & Rainfall Check",
        paramCol: "Parameter",
        yoursCol: "Yours",
        normalCol: "Normal Range",
        statusCol: "Status",
        guidanceLabel: "Field Guidance",
        noFertilizerNote: "Standard fertilizer dose guide is not available for the predicted crops in this slip. Please consult your local agriculture office.",
        pkNote: "Note: Phosphorus (P) and Potassium (K) use standard crop doses as they are not in the soil input. Confirm exact quantities after a full soil test.",
        disclaimer: "Disclaimer: Crop confidence is a statistical model estimate, not a guaranteed yield. Please consult your local agriculture extension office before sowing.",
        officerSign: "Officer Signature / Stamp",
        farmerCopy: "Farmer's Copy — Please keep this slip for sowing & fertilizer purchase",
        seasons: { Kharif: "Kharif", Rabi: "Rabi", Summer: "Summer", Winter: "Winter", Autumn: "Autumn", "Whole Year": "Whole Year" },
        checks: { "Soil pH": "Soil pH", "Nitrogen": "Nitrogen", "Organic carbon": "Organic Carbon", "Rainfall": "Rainfall" },
        levels: { Low: "Low", Normal: "Normal", High: "High" }
    },
    te: {
        portalTitle: "క్రాప్‌వైజ్ — రైతు పంట మరియు ఎరువుల సలహా స్లిప్",
        portalSubtitle: "వ్యవసాయ అధికారి క్షేత్ర సలహా సారాంశం",
        slipDate: "తేదీ",
        farmerName: "రైతు పేరు",
        officerName: "వ్యవసాయ అధికారి",
        location: "ప్రాంతం",
        season: "పంట కాలం",
        weatherHeading: "వాతావరణం మరియు మట్టి వివరాలు",
        temperature: "ఉష్ణోగ్రత",
        humidity: "తేమ",
        rainfall: "వర్షపాతం",
        soilPh: "మట్టి pH",
        nitrogen: "నత్రజని (N)",
        organicCarbon: "సేంద్రీయ కర్బనం",
        clay: "బంకమట్టి",
        sand: "ఇసుక",
        weatherForecastNote: "మీ జిల్లాకు సంబంధించిన సీజనల్ వాతావరణ అంచనా ఆధారంగా.",
        weatherHistoricalNote: "1997–2015 జిల్లా చారిత్రక వాతావరణ సగటుల ఆధారంగా.",
        top3Heading: "సూచించిన మొదటి 3 పంటలు",
        rank1: "1వ ఎంపిక (ఉత్తమ పంట)",
        rank2: "2వ ఎంపిక",
        rank3: "3వ ఎంపిక",
        confidence: "అనుకూలత",
        cropReasonTemplate: "మీ మట్టి ({sand}% ఇసుక, {clay}% బంకమట్టి, pH {ph}) మరియు వాతావరణం ఆధారంగా క్రాప్‌వైజ్ సూచన.",
        fertilizerHeading: "ఎరువుల మార్గదర్శి (హెక్టారుకు)",
        nutrientsLabel: "సిఫార్సు చేసిన పోషకాలు (కిలోలు/హెక్టారుకు)",
        bagsLabel: "వేయవలసిన ఎరువులు (కిలోలు/హెక్టారుకు)",
        urea: "యూరియా (Urea)",
        ssp: "ఎస్.ఎస్.పి (SSP)",
        mop: "ఎం.ఓ.పి (MOP)",
        soilCheckHeading: "మట్టి మరియు వర్షపాత పరిశీలన",
        paramCol: "అంశం",
        yoursCol: "మీ విలువ",
        normalCol: "సాధారణ స్థాయి",
        statusCol: "స్థితి",
        guidanceLabel: "పాటించవలసిన సూచనలు",
        noFertilizerNote: "ఈ పంటలకు సంబంధించిన ప్రామాణిక ఎరువుల మోతాదు సమాచారం అందుబాటులో లేదు. దయచేసి స్థానిక వ్యవసాయ కార్యాలయాన్ని సంప్రదించండి.",
        pkNote: "గమనిక: మట్టి పరీక్షలో ఫాస్ఫరస్ (P), పొటాషియం (K) లేనందున సాధారణ మోతాదు ఇవ్వబడింది. పూర్తి మట్టి పరీక్ష తర్వాత వ్యవసాయ అధికారితో నిర్ధారించుకోండి.",
        disclaimer: "గమనిక: ఈ పంట అనుకూలత శాతం మోడల్ అంచనా మాత్రమే, దిగుబడి హామీ కాదు. విత్తే ముందు స్థానిక వ్యవసాయ విస్తరణ కార్యాలయాన్ని సంప్రదించండి.",
        officerSign: "అధికారి సంతకం / ముద్ర",
        farmerCopy: "రైతు ప్రతి — విత్తనాలు మరియు ఎరువుల కొనుగోలు కోసం భద్రపరచండి",
        seasons: { Kharif: "ఖరీఫ్", Rabi: "రబీ", Summer: "వేసవి", Winter: "శీతాకాలం", Autumn: "శరదృతువు", "Whole Year": "సంవత్సరం పొడవునా" },
        checks: { "Soil pH": "మట్టి pH", "Nitrogen": "నత్రజని", "Organic carbon": "సేంద్రీయ కర్బనం", "Rainfall": "వర్షపాతం" },
        levels: { Low: "తక్కువ", Normal: "సాధారణం", High: "ఎక్కువ" }
    },
    hi: {
        portalTitle: "क्रॉपवाइज — किसान फसल एवं उर्वरक सलाह पर्ची",
        portalSubtitle: "कृषि अधिकारी परामर्श सारांश",
        slipDate: "दिनांक",
        farmerName: "किसान का नाम",
        officerName: "कृषि अधिकारी",
        location: "स्थान",
        season: "फसल मौसम",
        weatherHeading: "मौसम और मिट्टी का विवरण",
        temperature: "तापमान",
        humidity: "नमी (आर्द्रता)",
        rainfall: "वर्षा",
        soilPh: "मिट्टी का pH",
        nitrogen: "नाइट्रोजन (N)",
        organicCarbon: "जैविक कार्बन",
        clay: "चिकनी मिट्टी",
        sand: "रेत",
        weatherForecastNote: "आपके जिले के मौसमी मौसम पूर्वानुमान के आधार पर।",
        weatherHistoricalNote: "1997–2015 के जिले के ऐतिहासिक मौसम औसत के आधार पर।",
        top3Heading: "शीर्ष 3 अनुशंसित फसलें",
        rank1: "पहला विकल्प (सर्वोत्तम)",
        rank2: "दूसरा विकल्प",
        rank3: "तीसरा विकल्प",
        confidence: "विश्वास स्तर",
        cropReasonTemplate: "आपकी मिट्टी ({sand}% रेत, {clay}% चिकनी मिट्टी, pH {ph}) और मौसम के आधार पर चयनित।",
        fertilizerHeading: "उर्वरक मार्गदर्शिका (प्रति हेक्टेयर)",
        nutrientsLabel: "अनुशंसित पोषक तत्व (किग्रा/हेक्टेयर)",
        bagsLabel: "उर्वरक मात्रा (किग्रा/हेक्टेयर)",
        urea: "यूरिया (Urea)",
        ssp: "एस.एस.पी (SSP)",
        mop: "एम.ओ.पी (MOP)",
        soilCheckHeading: "मिट्टी और वर्षा जांच",
        paramCol: "मापदंड",
        yoursCol: "आपका मान",
        normalCol: "सामान्य सीमा",
        statusCol: "स्थिति",
        guidanceLabel: "खेती के निर्देश",
        noFertilizerNote: "इन फसलों के लिए मानक उर्वरक मात्रा डेटा उपलब्ध नहीं है। कृपया स्थानीय कृषि कार्यालय से परामर्श लें।",
        pkNote: "नोट: मिट्टी के डेटा में फॉस्फोरस (P) और पोटाश (K) न होने के कारण मानक मात्रा दी गई है। पूर्ण मिट्टी जांच के बाद कृषि कार्यालय से पुष्टि करें।",
        disclaimer: "अस्वीकरण: फसल उपयुक्तता मॉडल का अनुमान है, उपज की गारंटी नहीं। बुवाई से पहले अपने स्थानीय कृषि अधिकारी से सलाह अवश्य लें।",
        officerSign: "अधिकारी के हस्ताक्षर / मुहर",
        farmerCopy: "किसान प्रति — बुवाई और खाद खरीद के लिए इस पर्ची को सुरक्षित रखें",
        seasons: { Kharif: "खरीफ", Rabi: "रबी", Summer: "गर्मी (जायद)", Winter: "सर्दी", Autumn: "शरद", "Whole Year": "पूरे वर्ष" },
        checks: { "Soil pH": "मिट्टी का pH", "Nitrogen": "नाइट्रोजन", "Organic carbon": "जैविक कार्बन", "Rainfall": "वर्षा" },
        levels: { Low: "कम", Normal: "सामान्य", High: "अधिक" }
    },
    ml: {
        portalTitle: "ക്രോപ്‌വൈസ് — കർഷക വിള, വളം നിർദ്ദേശ സ്ലിപ്പ്",
        portalSubtitle: "കാർഷിക ഓഫീസർ ഫീൽഡ് കൺസൾട്ടേഷൻ സംഗ്രഹം",
        slipDate: "തീയതി",
        farmerName: "കർഷകന്റെ പേര്",
        officerName: "കാർഷിക ഓഫീസർ",
        location: "സ്ഥലം",
        season: "സീസൺ",
        weatherHeading: "കാലാവസ്ഥയും മണ്ണിന്റെ വിവരങ്ങളും",
        temperature: "താപനില",
        humidity: "ആർദ്രത",
        rainfall: "മഴ",
        soilPh: "മണ്ണിന്റെ pH",
        nitrogen: "നൈട്രജൻ (N)",
        organicCarbon: "ജൈവ കാർബൺ",
        clay: "കളിമണ്ണ്",
        sand: "മണൽ",
        weatherForecastNote: "നിങ്ങളുടെ ജില്ലയിലെ സീസണൽ കാലാവസ്ഥാ പ്രവചനത്തെ അടിസ്ഥാനമാക്കി.",
        weatherHistoricalNote: "1997–2015 ജില്ലയിലെ മുൻകാല കാലാവസ്ഥാ ശരാശരിയെ അടിസ്ഥാനമാക്കി.",
        top3Heading: "ശുപാർശ ചെയ്യുന്ന പ്രധാന 3 വിളകൾ",
        rank1: "ഒന്നാം തിരഞ്ഞെടുപ്പ് (മികച്ചത്)",
        rank2: "രണ്ടാം തിരഞ്ഞെടുപ്പ്",
        rank3: "മൂന്നാം തിരഞ്ഞെടുപ്പ്",
        confidence: "അനുയോജ്യത",
        cropReasonTemplate: "നിങ്ങളുടെ മണ്ണും ({sand}% മണൽ, {clay}% കളിമണ്ണ്, pH {ph}) പ്രാദേശിക കാലാവസ്ഥയും പരിഗണിച്ച് തിരഞ്ഞെടുത്തത്.",
        fertilizerHeading: "വളപ്രയോഗ മാർഗ്ഗനിർദ്ദേശം (ഹെക്ടറിന്)",
        nutrientsLabel: "ശുപാർശ ചെയ്യുന്ന പോഷകങ്ങൾ (കി.ഗ്രാം/ഹെക്ടർ)",
        bagsLabel: "വളത്തിന്റെ അളവ് (കി.ഗ്രാം/ഹെക്ടർ)",
        urea: "യൂറിയ (Urea)",
        ssp: "എസ്.എസ്.പി (SSP)",
        mop: "എം.ഒ.പി (MOP)",
        soilCheckHeading: "മണ്ണും മഴയും പരിശോധന",
        paramCol: "ഘടകം",
        yoursCol: "നിങ്ങളുടെ അളവ്",
        normalCol: "സാധാരണ പരിധി",
        statusCol: "നില",
        guidanceLabel: "കൃഷി നിർദ്ദേശങ്ങൾ",
        noFertilizerNote: "ഈ വിളകൾക്കുള്ള സാധാരണ വളപ്രയോഗ വിവരം ലഭ്യമല്ല. ദയവായി പ്രാദേശിക കൃഷി ഭവനുമായി ബന്ധപ്പെടുക.",
        pkNote: "കുറിപ്പ്: മണ്ണ് വിവരങ്ങളിൽ ഫോസ്ഫറസ് (P), പൊട്ടാഷ് (K) ഇല്ലാത്തതിനാൽ സാധാരണ അളവാണ് നൽകിയിരിക്കുന്നത്. പൂർണ്ണ മണ്ണുപരിശോധനയ്ക്ക് ശേഷം കൃഷി ഓഫീസിൽ ഉറപ്പുവരുത്തുക.",
        disclaimer: "അറിയിപ്പ്: ഇത് മോഡൽ കണക്കാക്കിയ സാധ്യത മാത്രമാണ്, വിളവിന്റെ ഉറപ്പല്ല. വിതയ്ക്കുന്നതിന് മുമ്പ് പ്രാദേശിക കൃഷി ഓഫീസുമായി ആലോചിക്കുക.",
        officerSign: "ഓഫീസറുടെ ഒപ്പ് / സീൽ",
        farmerCopy: "കർഷകന്റെ പകർപ്പ് — വിത്തും വളവും വാങ്ങുന്നതിനായി സൂക്ഷിക്കുക",
        seasons: { Kharif: "ഖരീഫ്", Rabi: "റാബി", Summer: "വേനൽ", Winter: "മഞ്ഞുകാലം", Autumn: "ശരത്കാലം", "Whole Year": "വർഷം മുഴുവൻ" },
        checks: { "Soil pH": "മണ്ണിന്റെ pH", "Nitrogen": "നൈട്രജൻ", "Organic carbon": "ജൈവ കാർബൺ", "Rainfall": "മഴ" },
        levels: { Low: "കുറവ്", Normal: "സാധാരണം", High: "കൂടുതൽ" }
    },
    kn: {
        portalTitle: "ಕ್ರಾಪ್‌ವೈಸ್ — ರೈತರ ಬೆಳೆ ಮತ್ತು ಗೊಬ್ಬರ ಸಲಹಾ ಚೀಟಿ",
        portalSubtitle: "ಕೃಷಿ ಅಧಿಕಾರಿ ಕ್ಷೇತ್ರ ಸಲಹಾ ಸಾರಾಂಶ",
        slipDate: "ದಿನಾಂಕ",
        farmerName: "ರೈತರ ಹೆಸರು",
        officerName: "ಕೃಷಿ ಅಧಿಕಾರಿ",
        location: "ಸ್ಥಳ",
        season: "ಹಂಗಾಮು",
        weatherHeading: "ಹವಾಮಾನ ಮತ್ತು ಮಣ್ಣಿನ ವಿವರಗಳು",
        temperature: "ಉಷ್ಣಾಂಶ",
        humidity: "ತೇವಾಂಶ",
        rainfall: "ಮಳೆ",
        soilPh: "ಮಣ್ಣಿನ pH",
        nitrogen: "ಸಾರಜನಕ (N)",
        organicCarbon: "ಸಾವಯವ ಇಂಗಾಲ",
        clay: "ಜೇಡಿಮಣ್ಣು",
        sand: "ಮರಳು",
        weatherForecastNote: "ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಹಂಗಾಮು ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯ ಆಧಾರದ ಮೇಲೆ.",
        weatherHistoricalNote: "1997–2015 ಜಿಲ್ಲೆಯ ಐತಿಹಾಸಿಕ ಹವಾಮಾನ ಸರಾಸರಿಯ ಆಧಾರದ ಮೇಲೆ.",
        top3Heading: "ಶಿಫಾರಸು ಮಾಡಲಾದ ಅಗ್ರ 3 ಬೆಳೆಗಳು",
        rank1: "1ನೇ ಆಯ್ಕೆ (ಅತ್ಯುತ್ತಮ)",
        rank2: "2ನೇ ಆಯ್ಕೆ",
        rank3: "3ನೇ ಆಯ್ಕೆ",
        confidence: "ಸೂಕ್ತತೆ",
        cropReasonTemplate: "ನಿಮ್ಮ ಮಣ್ಣು ({sand}% ಮರಳು, {clay}% ಜೇಡಿಮಣ್ಣು, pH {ph}) ಮತ್ತು ಸ್ಥಳೀಯ ಹವಾಮಾನದ ಆಧಾರದ ಮೇಲೆ ಆಯ್ಕೆ.",
        fertilizerHeading: "ಗೊಬ್ಬರ ಮಾರ್ಗದರ್ಶಿ (ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ)",
        nutrientsLabel: "ಶಿಫಾರಸು ಮಾಡಿದ ಪೋಷಕಾಂಶಗಳು (ಕೆ.ಜಿ/ಹೆಕ್ಟೇರ್)",
        bagsLabel: "ಗೊಬ್ಬರದ ಪ್ರಮಾಣ (ಕೆ.ಜಿ/ಹೆಕ್ಟೇರ್)",
        urea: "ಯೂರಿಯಾ (Urea)",
        ssp: "ಎಸ್.ಎಸ್.ಪಿ (SSP)",
        mop: "ಎಂ.ಒ.ಪಿ (MOP)",
        soilCheckHeading: "ಮಣ್ಣು ಮತ್ತು ಮಳೆ ಪರಿಶೀಲನೆ",
        paramCol: "ಅಂಶ",
        yoursCol: "ನಿಮ್ಮ ಮೌಲ್ಯ",
        normalCol: "ಸಾಮಾನ್ಯ ಮಿತಿ",
        statusCol: "ಸ್ಥಿತಿ",
        guidanceLabel: "ಬೇಸಾಯ ಸಲಹೆಗಳು",
        noFertilizerNote: "ಈ ಬೆಳೆಗಳಿಗೆ ಪ್ರಮಾಣಿತ ಗೊಬ್ಬರದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ಥಳೀಯ ಕೃಷಿ ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        pkNote: "ಸೂಚನೆ: ಮಣ್ಣಿನ ಮಾಹಿತಿಯಲ್ಲಿ ರಂಜಕ (P) ಮತ್ತು ಪೊಟ್ಯಾಶ್ (K) ಇಲ್ಲದ ಕಾರಣ ಸಾಮಾನ್ಯ ಪ್ರಮಾಣವನ್ನು ನೀಡಲಾಗಿದೆ. ಪೂರ್ಣ ಮಣ್ಣು ಪರೀಕ್ಷೆಯ ನಂತರ ಕೃಷಿ ಕಚೇರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
        disclaimer: "ಸೂಚನೆ: ಬೆಳೆ ಸೂಕ್ತತೆಯು ಅಂಕಿಅಂಶಗಳ ಅಂದಾಜು ಮಾತ್ರ, ಇಳುವರಿಯ ಖಾತ್ರಿಯಲ್ಲ. ಬಿತ್ತನೆ ಮಾಡುವ ಮೊದಲು ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        officerSign: "ಅಧಿಕಾರಿಯ ಸಹಿ / ಮೊಹರು",
        farmerCopy: "ರೈತರ ಪ್ರತಿ — ಬಿತ್ತನೆ ಮತ್ತು ಗೊಬ್ಬರ ಖರೀದಿಗಾಗಿ ಇದನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ",
        seasons: { Kharif: "ಖಾರೀಫ್ (ಮುಂಗಾರು)", Rabi: "ರಬಿ (ಹಿಂಗಾರು)", Summer: "ಬೇಸಿಗೆ", Winter: "ಚಳಿಗಾಲ", Autumn: "ಶರತ್ಕಾಲ", "Whole Year": "ವರ್ಷಪೂರ್ತಿ" },
        checks: { "Soil pH": "ಮಣ್ಣಿನ pH", "Nitrogen": "ಸಾರಜನಕ", "Organic carbon": "ಸಾವಯವ ಇಂಗಾಲ", "Rainfall": "ಮಳೆ" },
        levels: { Low: "ಕಡಿಮೆ", Normal: "ಸಾಮಾನ್ಯ", High: "ಹೆಚ್ಚು" }
    },
    ta: {
        portalTitle: "கிராப்வைஸ் — விவசாயி பயிர் மற்றும் உர ஆலோசனை சீட்டு",
        portalSubtitle: "வேளாண் அலுவலர் கள ஆலோசனை சுருக்கம்",
        slipDate: "தேதி",
        farmerName: "விவசாயி பெயர்",
        officerName: "வேளாண் அலுவலர்",
        location: "இடம்",
        season: "பருவம்",
        weatherHeading: "வானிலை மற்றும் மண் விவரங்கள்",
        temperature: "வெப்பநிலை",
        humidity: "ஈரப்பதம்",
        rainfall: "மழையளவு",
        soilPh: "மண் pH",
        nitrogen: "நைட்ரஜன் (N)",
        organicCarbon: "அங்கக கரிமம்",
        clay: "களிமண்",
        sand: "மணல்",
        weatherForecastNote: "உங்கள் மாவட்டத்தின் பருவகால வானிலை முன்னறிவிப்பின் அடிப்படையில்.",
        weatherHistoricalNote: "1997–2015 மாவட்ட வரலாற்று வானிலை சராசரியின் அடிப்படையில்.",
        top3Heading: "பரிந்துரைக்கப்பட்ட முதல் 3 பயிர்கள்",
        rank1: "1வது தேர்வு (சிறந்த பொருத்தம்)",
        rank2: "2வது தேர்வு",
        rank3: "3வது தேர்வு",
        confidence: "பொருத்தம்",
        cropReasonTemplate: "உங்கள் மண் ({sand}% மணல், {clay}% களிமண், pH {ph}) மற்றும் உள்ளூர் வானிலையின் அடிப்படையில் தேர்வு.",
        fertilizerHeading: "உர வழிகாட்டி (ஒரு ஹெக்டேருக்கு)",
        nutrientsLabel: "பரிந்துரைக்கப்பட்ட ஊட்டச்சத்துக்கள் (கிலோ/ஹெக்டேர்)",
        bagsLabel: "உர அளவுகள் (கிலோ/ஹெக்டேர்)",
        urea: "யூரியா (Urea)",
        ssp: "எஸ்.எஸ்.பி (SSP)",
        mop: "எம்.ஓ.பி (MOP)",
        soilCheckHeading: "மண் மற்றும் மழை ஆய்வு",
        paramCol: "காரணி",
        yoursCol: "உங்கள் அளவு",
        normalCol: "சாதாரண அளவு",
        statusCol: "நிலை",
        guidanceLabel: "வயல் வழிகாட்டுதல்கள்",
        noFertilizerNote: "இந்தப் பயிர்களுக்கான நிலையான உர அளவு வழிகாட்டி கிடைக்கவில்லை. உள்ளூர் வேளாண் அலுவலகத்தைத் தொடர்பு கொள்ளவும்.",
        pkNote: "குறிப்பு: மண் தரவில் பாஸ்பரஸ் (P) மற்றும் பொட்டாசியம் (K) இல்லாததால் நிலையான அளவுகள் வழங்கப்பட்டுள்ளன. முழு மண் பரிசோதனைக்குப் பிறகு வேளாண் அலுவலகத்தில் உறுதிப்படுத்தவும்.",
        disclaimer: "பொறுப்புத்துறப்பு: பயிர் பொருத்த சதவீதம் மாதிரி மதிப்பீடு மட்டுமே, விளைச்சலுக்கான உத்தரவாதம் அல்ல. விதைப்பதற்கு முன் உள்ளூர் வேளாண் விரிவாக்க அலுவலகத்தை அணுகவும்.",
        officerSign: "அலுவலர் கையொப்பம் / முத்திரை",
        farmerCopy: "விவசாயி நகல் — விதை மற்றும் உரம் வாங்க இந்த சீட்டை வைத்திருக்கவும்",
        seasons: { Kharif: "கரீஃப்", Rabi: "ரபி", Summer: "கோடை", Winter: "குளிர்காலம்", Autumn: "இலையுதிர்", "Whole Year": "ஆண்டு முழுவதும்" },
        checks: { "Soil pH": "மண் pH", "Nitrogen": "நைட்ரஜன்", "Organic carbon": "அங்கக கரிமம்", "Rainfall": "மழையளவு" },
        levels: { Low: "குறைவு", Normal: "சாதாரணம்", High: "அதிகம்" }
    }
};

// Crop names across all 15 model classes + common crops in the dataset
const CROP_TRANSLATIONS = {
    "Rice": { te: "వరి", hi: "धान (चावल)", ml: "നെല്ല്", kn: "ಭತ್ತ", ta: "நெல்" },
    "Wheat": { te: "గోధుమ", hi: "गेहूँ", ml: "ഗോതമ്പ്", kn: "ಗೋಧಿ", ta: "கோதுமை" },
    "Maize": { te: "మొక్కజొన్న", hi: "मक्का", ml: "ചോളം", kn: "ಮೆಕ್ಕೆಜೋಳ", ta: "மக்காச்சோளம்" },
    "Bajra": { te: "సజ్జలు", hi: "बाजरा", ml: "കമ്പം", kn: "ಸಜ್ಜೆ", ta: "கம்பு" },
    "Jowar": { te: "జొన్నలు", hi: "ज्वार", ml: "മണിച്ചോളം", kn: "ಜೋಳ", ta: "சோளம்" },
    "Cotton(lint)": { te: "పత్తి", hi: "कपास", ml: "പരുത്തി", kn: "ಹತ್ತಿ", ta: "பருத்தி" },
    "Groundnut": { te: "వేరుశనగ", hi: "मूंगफली", ml: "നിലക്കടല", kn: "ಶೇಂಗಾ", ta: "நிலக்கடலை" },
    "Gram": { te: "శనగలు", hi: "चना", ml: "കടല", kn: "ಕಡಲೆ", ta: "கொண்டைக்கடலை" },
    "Moong(Green Gram)": { te: "పెసలు", hi: "मूंग", ml: "ചെറുപയർ", kn: "ಹೆಸರುಕಾಳು", ta: "பச்சைப்பயறு" },
    "Soyabean": { te: "సోయాబీన్", hi: "सोयाबीन", ml: "സോയാബീൻ", kn: "ಸೋಯಾಬೀನ್", ta: "சோயாபீன்" },
    "Potato": { te: "బంగాళదుంప", hi: "आलू", ml: "ഉരുളക്കിഴങ്ങ്", kn: "ಆಲೂಗಡ್ಡೆ", ta: "உருளைக்கிழங்கு" },
    "Sugarcane": { te: "చెరకు", hi: "गन्ना", ml: "കരിമ്പ്", kn: "ಕಬ್ಬು", ta: "கரும்பு" },
    "Rapeseed &Mustard": { te: "ఆవాలు", hi: "सरसों", ml: "കടുക്", kn: "ಸಾಸಿವೆ", ta: "கடுகு" },
    "Jute": { te: "జనపనార", hi: "जूट", ml: "ചണം", kn: "ಸೆಣಬು", ta: "சணல்" },
    "Dry chillies": { te: "ఎండు మిరప", hi: "सूखी मिर्च", ml: "ഉണക്കമുളക്", kn: "ಒಣ ಮೆಣಸಿನಕಾಯಿ", ta: "காய்ந்த மிளகாய்" },
    "Arhar/Tur": { te: "కందులు", hi: "अरहर (तूर)", ml: "തുവര", kn: "ತೊಗರಿ", ta: "துவரை" },
    "Ragi": { te: "రాగులు", hi: "रागी", ml: "റാഗಿ (പഞ്ഞപ്പുല്ല്)", kn: "ರಾಗಿ", ta: "கேழ்வரகு" },
    "Urad": { te: "మినుములు", hi: "उड़द", ml: "ഉഴുന്ന്", kn: "ಉದ್ದು", ta: "உளுந்து" },
    "Sesamum": { te: "నువ్వులు", hi: "तिल", ml: "എള്ള്", kn: "ಎಳ್ಳು", ta: "எள்" },
    "Sunflower": { te: "పొద్దుతిరుగుడు", hi: "सूरजमुखी", ml: "സൂര്യകാന്തി", kn: "ಸೂರ್ಯಕಾಂತಿ", ta: "சூரியகாந்தி" },
    "Banana": { te: "అరటి", hi: "केला", ml: "വാഴ", kn: "ಬಾಳೆ", ta: "வாழை" },
    "Onion": { te: "ఉల్లిపాయ", hi: "प्याज", ml: "ഉള്ളി", kn: "ಈರುಳ್ಳಿ", ta: "வெங்காயம்" },
    "Tomato": { te: "టమాటో", hi: "टमाटर", ml: "തക്കാളി", kn: "ಟೊಮ್ಯಾಟೊ", ta: "தக்காளி" },
    "Turmeric": { te: "పసుపు", hi: "हल्दी", ml: "മഞ്ഞൾ", kn: "ಅರಿಶಿನ", ta: "மஞ்சள்" },
    "Brinjal": { te: "వంకాయ", hi: "बैंगन", ml: "വഴുതന", kn: "ಬದನೆಕಾಯಿ", ta: "கத்திரிக்காய்" },
    "Barley": { te: "బార్లీ", hi: "जौ", ml: "ബാർലി", kn: "ಬಾರ್ಲಿ", ta: "பார்லி" },
    "Masoor": { te: "మసూర్ పప్పు", hi: "मसूर", ml: "മസൂർ പരിപ്പ്", kn: "ಮಸೂರ್ ಬೇಳೆ", ta: "மசூர் பருப்பு" },
    "Castor seed": { te: "ఆముదం", hi: "अरंडी", ml: "ആവണക്ക്", kn: "ಹರಳು", ta: "ஆமணக்கு" },
    "Coriander": { te: "ధనియాలు", hi: "धनिया", ml: "മല്ലി", kn: "ಕೊತ್ತಂಬರಿ", ta: "கொத்தமல்லி" },
    "Garlic": { te: "వెల్లుల్లి", hi: "लहसुन", ml: "വെളുത്തുള്ളി", kn: "ಬೆಳ್ಳುಳ್ಳಿ", ta: "பூண்டு" },
    "Ginger": { te: "అల్లం", hi: "अदरक", ml: "ഇഞ്ചി", kn: "ಶುಂಠಿ", ta: "இஞ்சி" },
    "Mango": { te: "మామిడి", hi: "आम", ml: "മാങ്ങ", kn: "ಮಾವು", ta: "மாம்பழம்" },
    "Papaya": { te: "బొప్పాయి", hi: "पपीता", ml: "പപ്പായ", kn: "ಪಪ್ಪಾಯಿ", ta: "பப்பாளி" },
    "Tapioca": { te: "కర్రపెండలం", hi: "साबूदाना (कसावा)", ml: "മരച്ചീനി", kn: "ಮರಗೆಣಸು", ta: "மரவள்ளிக்கிழங்கு" },
    "Tobacco": { te: "పొగాకు", hi: "तंबाकू", ml: "പുകയില", kn: "ತಂಬಾಕು", ta: "புகையிலை" }
};

// Exact translations for the deterministic sentences generated by fertilizer.py
const FERTILIZER_ACTION_TRANSLATIONS = {
    "Nitrogen is Low, so the nitrogen dose is increased by 20%.": {
        te: "నత్రజని తక్కువగా ఉన్నందున, నత్రజని మోతాదును 20% పెంచాము.",
        hi: "नाइट्रोजन कम है, इसलिए नाइट्रोजन की मात्रा 20% बढ़ाई गई है।",
        ml: "നൈട്രജൻ കുറവായതിനാൽ നൈട്രജന്റെ അളവ് 20% വർദ്ധിപ്പിച്ചിട്ടുണ്ട്.",
        kn: "ಸಾರಜನಕ ಕಡಿಮೆ ಇರುವುದರಿಂದ, ಸಾರಜನಕದ ಪ್ರಮಾಣವನ್ನು 20% ಹೆಚ್ಚಿಸಲಾಗಿದೆ.",
        ta: "நைட்ரஜன் குறைவாக உள்ளதால், நைட்ரஜன் அளவு 20% அதிகரிக்கப்பட்டுள்ளது."
    },
    "Nitrogen is High, so the nitrogen dose is reduced by 20%.": {
        te: "నత్రజని ఎక్కువగా ఉన్నందున, నత్రజని మోతాదును 20% తగ్గించాము.",
        hi: "नाइट्रोजन अधिक है, इसलिए नाइट्रोजन की मात्रा 20% कम की गई है।",
        ml: "നൈട്രജൻ കൂടുതലായതിനാൽ നൈട്രജന്റെ അളവ് 20% കുറച്ചിട്ടുണ്ട്.",
        kn: "ಸಾರಜನಕ ಹೆಚ್ಚಿರುವುದರಿಂದ, ಸಾರಜನಕದ ಪ್ರಮಾಣವನ್ನು 20% ಕಡಿಮೆ ಮಾಡಲಾಗಿದೆ.",
        ta: "நைட்ரஜன் அதிகமாக உள்ளதால், நைட்ரஜன் அளவு 20% குறைக்கப்பட்டுள்ளது."
    },
    "Nitrogen is Normal, so the standard nitrogen dose is enough.": {
        te: "నత్రజని సాధారణంగా ఉన్నందున, సాధారణ నత్రజని మోతాదు సరిపోతుంది.",
        hi: "नाइट्रोजन सामान्य है, इसलिए मानक नाइट्रोजन मात्रा पर्याप्त है।",
        ml: "നൈട്രജൻ സാധാരണ നിലയിലായതിനാൽ സാധാരണ അളവ് മതിയാകും.",
        kn: "ಸಾರಜನಕ ಸಾಮಾನ್ಯವಾಗಿರುವುದರಿಂದ ಪ್ರಮಾಣಿತ ಸಾರಜನಕ ಪ್ರಮಾಣ ಸಾಕು.",
        ta: "நைட்ரஜன் சாதாரணமாக உள்ளதால் நிலையான நைட்ரஜன் அளவு போதுமானது."
    },
    "Organic carbon is Low, so add 5 tonnes of farmyard manure or compost per hectare.": {
        te: "సేంద్రీయ కర్బనం తక్కువగా ఉన్నందున, హెక్టారుకు 5 టన్నుల పశువుల ఎరువు లేదా కంపోస్ట్ వేయండి.",
        hi: "जैविक कार्बन कम है, इसलिए प्रति हेक्टेयर 5 टन गोबर की खाद या कम्पोस्ट डालें।",
        ml: "ജൈവ കാർബൺ കുറവായതിനാൽ ഹെക്ടറിന് 5 ടൺ ചാണകപ്പൊടിയോ കമ്പോസ്റ്റോ ചേർക്കുക.",
        kn: "ಸಾವಯವ ಇಂಗಾಲ ಕಡಿಮೆ ಇರುವುದರಿಂದ ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 5 ಟನ್ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಅಥವಾ ಕಾಂಪೋಸ್ಟ್ ಸೇರಿಸಿ.",
        ta: "அங்கக கரிமம் குறைவாக உள்ளதால் ஒரு ஹெக்டேருக்கு 5 டன் தொழு உரம் அல்லது மக்கும் உரம் இடவும்."
    },
    "Soil is more acidic than usual for this crop, so apply agricultural lime (usually 2-4 quintal/ha).": {
        te: "ఈ పంటకు మట్టి ఆమ్లత్వం ఎక్కువగా ఉంది, కాబట్టి వ్యవసాయ సున్నం (సాధారణంగా హెక్టారుకు 2–4 క్వింటాళ్లు) వేయండి.",
        hi: "इस फसल के लिए मिट्टी अधिक अम्लीय है, इसलिए कृषि चूना (आमतौर पर 2–4 क्विंटल/हेक्टेयर) डालें।",
        ml: "ഈ വിളയ്ക്ക് മണ്ണിൽ അമ്ലത്വം കൂടുതലാണ്, അതിനാൽ കാർഷിക കുമ്മായം (ഹെക്ടറിന് 2–4 ക്വിന്റൽ) ചേർക്കുക.",
        kn: "ಈ ಬೆಳೆಗೆ ಮಣ್ಣಿನಲ್ಲಿ ಆಮ್ಲೀಯತೆ ಹೆಚ್ಚಾಗಿದೆ, ಆದ್ದರಿಂದ ಕೃಷಿ ಸುಣ್ಣವನ್ನು (ಸಾಮಾನ್ಯವಾಗಿ ಹೆಕ್ಟೇರಿಗೆ 2–4 ಕ್ವಿಂಟಾಲ್) ಹಾಕಿ.",
        ta: "இந்தப் பயிருக்கு மண்ணில் அமிலத்தன்மை அதிகமாக உள்ளதால் வேளாண் சுண்ணாம்பு (ஹெக்டேருக்கு 2–4 குவிண்டால்) இடவும்."
    },
    "Soil is more alkaline than usual for this crop, so use gypsum or sulphur and avoid extra urea.": {
        te: "ఈ పంటకు మట్టి క్షారత్వం ఎక్కువగా ఉంది, కాబట్టి జిప్సం లేదా గంధకం వాడండి మరియు అదనపు యూరియా వేయవద్దు.",
        hi: "इस फसल के लिए मिट्टी अधिक क्षारीय है, इसलिए जिप्सम या सल्फर का उपयोग करें और अतिरिक्त यूरिया से बचें।",
        ml: "ഈ വിളയ്ക്ക് മണ്ണിൽ ക്ഷാരഗുണം കൂടുതലാണ്, അതിനാൽ ജിപ്സമോ സൾഫറോ ഉപയോഗിക്കുക, അധിക യൂറിയ ഒഴിവാക്കുക.",
        kn: "ಈ ಬೆಳೆಗೆ ಮಣ್ಣಿನಲ್ಲಿ ಕ್ಷಾರೀಯತೆ ಹೆಚ್ಚಾಗಿದೆ, ಆದ್ದರಿಂದ ಜಿಪ್ಸಂ ಅಥವಾ ಗಂಧಕ ಬಳಸಿ ಮತ್ತು ಹೆಚ್ಚುವರಿ ಯೂರಿಯಾ ತಪ್ಪಿಸಿ.",
        ta: "இந்தப் பயிருக்கு மண்ணில் காரத்தன்மை அதிகமாக உள்ளதால் ஜிப்சம் அல்லது கந்தகம் பயன்படுத்தி, கூடுதல் யூரியாவைத் தவிர்க்கவும்."
    },
    "Rainfall is High, so split nitrogen into 3 doses to avoid washing it away.": {
        te: "వర్షపాతం ఎక్కువగా ఉన్నందున, ఎరువు కొట్టుకుపోకుండా నత్రజనిని 3 విడతలుగా వేయండి.",
        hi: "वर्षा अधिक है, इसलिए खाद बहने से बचाने के लिए नाइट्रोजन को 3 भागों में बाँटकर डालें।",
        ml: "മഴ കൂടുതലായതിനാൽ നൈട്രജൻ ഒലിച്ചുപോകാതിരിക്കാൻ 3 തവണകളായി നൽകുക.",
        kn: "ಮಳೆ ಹೆಚ್ಚಿರುವುದರಿಂದ ಗೊಬ್ಬರ ಕೊಚ್ಚಿಹೋಗದಂತೆ ತಡೆಯಲು ಸಾರಜನಕವನ್ನು 3 ಕಂತುಗಳಲ್ಲಿ ನೀಡಿ.",
        ta: "மழையளவு அதிகமாக உள்ளதால் உரம் அடித்துச் செல்லப்படாமல் இருக்க நைட்ரஜனை 3 முறை பிரித்து இடவும்."
    },
    "Rainfall is Low, so apply all fertilizer at sowing and irrigate after applying.": {
        te: "వర్షపాతం తక్కువగా ఉన్నందున, విత్తే సమయంలోనే ఎరువులు వేసి తర్వాత నీరు పెట్టండి.",
        hi: "वर्षा कम है, इसलिए बुवाई के समय ही पूरा उर्वरक डालें और बाद में सिंचाई करें।",
        ml: "മഴ കുറവായതിനാൽ വിതയ്ക്കുമ്പോൾ തന്നെ വളം മുഴുവൻ നൽകി നനയ്ക്കുക.",
        kn: "ಮಳೆ ಕಡಿಮೆ ಇರುವುದರಿಂದ ಬಿತ್ತನೆ ಸಮಯದಲ್ಲೇ ಎಲ್ಲಾ ಗೊಬ್ಬರವನ್ನು ಹಾಕಿ ನೀರು ಹಾಯಿಸಿ.",
        ta: "மழையளவு குறைவாக உள்ளதால் விதைக்கும்போதே அனைத்து உரத்தையும் இட்டுப் பின்னர் நீர்ப்பாசனம் செய்யவும்."
    },
    "Rainfall is Normal, so apply half nitrogen at sowing and half 30 days later.": {
        te: "వర్షపాతం సాధారణంగా ఉన్నందున, సగం నత్రజని విత్తే సమయంలో మరియు మిగిలిన సగం 30 రోజుల తర్వాత వేయండి.",
        hi: "वर्षा सामान्य है, इसलिए आधा नाइट्रोजन बुवाई के समय और आधा 30 दिन बाद डालें।",
        ml: "മഴ സാധാരണമായതിനാൽ പകുതി നൈട്രജൻ വിതയ്ക്കുമ്പോഴും ബാക്കി പകുതി 30 ദിവസത്തിന് ശേഷവും നൽകുക.",
        kn: "ಮಳೆ ಸಾಮಾನ್ಯವಾಗಿರುವುದರಿಂದ ಅರ್ಧ ಸಾರಜನಕವನ್ನು ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ ಮತ್ತು ಉಳಿದರ್ಧವನ್ನು 30 ದಿನಗಳ ನಂತರ ನೀಡಿ.",
        ta: "மழையளவு சாதாரணமாக உள்ளதால் பாதி நைட்ரஜனை விதைக்கும்போதும் மீதியை 30 நாட்களுக்குப் பிறகும் இடவும்."
    }
};

function escHtml(value) {
    const div = document.createElement("div");
    div.textContent = value ?? "";
    return div.innerHTML;
}

function getLanguageMeta(code) {
    return LANGUAGES.find(l => l.code === code) || LANGUAGES[0];
}

function translateCropName(crop, lang) {
    if (!crop || lang === "en") return crop || "";
    const entry = CROP_TRANSLATIONS[crop];
    if (entry && entry[lang]) {
        return `${entry[lang]} (${crop})`;
    }
    return crop;
}

function translateAction(action, lang) {
    if (lang === "en") return action;
    const entry = FERTILIZER_ACTION_TRANSLATIONS[action];
    return (entry && entry[lang]) ? entry[lang] : action;
}

function buildFarmerSlipHTML(context, langCode) {
    const lang = SLIP_TEXT[langCode] ? langCode : "en";
    const t = SLIP_TEXT[lang];
    const result = context.result || {};
    const weather = result.historical_weather || {};
    const soil = context.soil || {};
    const crops = result.top_3_crops || [];
    const adviceList = result.fertilizer_advice || [];

    const formattedDate = context.createdAt
        ? new Date(context.createdAt).toLocaleString()
        : new Date().toLocaleString();

    const seasonLabel = (t.seasons && t.seasons[context.season]) || context.season || "";
    const weatherNote = result.weather_source === "forecast"
        ? t.weatherForecastNote
        : t.weatherHistoricalNote;

    const rankLabels = [t.rank1, t.rank2, t.rank3];

    const cropCardsHtml = crops.map((c, idx) => {
        const cropName = translateCropName(c.crop, lang);
        const reason = t.cropReasonTemplate
            .replace("{sand}", soil.sand ?? "-")
            .replace("{clay}", soil.clay ?? "-")
            .replace("{ph}", soil.ph ?? "-");

        return `
            <div class="slip-crop-card ${idx === 0 ? "primary" : ""}">
                <div class="slip-crop-top">
                    <span class="slip-rank">${escHtml(rankLabels[idx] || `#${idx + 1}`)}</span>
                    <span class="slip-conf">${escHtml(t.confidence)}: <strong>${escHtml(c.confidence)}%</strong></span>
                </div>
                <div class="slip-crop-name">${escHtml(cropName)}</div>
                <div class="slip-crop-desc">${escHtml(reason)}</div>
            </div>`;
    }).join("");

    const fertilizerHtml = adviceList.length
        ? adviceList.map(item => {
            const cropLabel = translateCropName(item.crop, lang);
            const checkRows = (item.checks || []).map(ch => {
                const paramName = (t.checks && t.checks[ch.name]) || ch.name;
                const levelName = (t.levels && t.levels[ch.level]) || ch.level;
                return `
                    <tr>
                        <td>${escHtml(paramName)}</td>
                        <td>${escHtml(ch.yours)}</td>
                        <td>${escHtml(ch.low)} – ${escHtml(ch.high)}</td>
                        <td><span class="slip-level ${escHtml(ch.level)}">${escHtml(levelName)}</span></td>
                    </tr>`;
            }).join("");

            const actionItems = (item.actions || [])
                .map(a => `<li>${escHtml(translateAction(a, lang))}</li>`)
                .join("");

            return `
                <div class="slip-fert-block">
                    <div class="slip-fert-title">${escHtml(cropLabel)}</div>
                    <div class="slip-dose-grid">
                        <div class="slip-dose-box">
                            <span class="slip-dose-label">${escHtml(t.nutrientsLabel)}</span>
                            <strong>N: ${escHtml(item.dose.N)} · P₂O₅: ${escHtml(item.dose.P2O5)} · K₂O: ${escHtml(item.dose.K2O)}</strong>
                        </div>
                        <div class="slip-dose-box">
                            <span class="slip-dose-label">${escHtml(t.bagsLabel)}</span>
                            <strong>${escHtml(t.urea)}: ${escHtml(item.products.Urea)} kg · ${escHtml(t.ssp)}: ${escHtml(item.products.SSP)} kg · ${escHtml(t.mop)}: ${escHtml(item.products.MOP)} kg</strong>
                        </div>
                    </div>
                    <table class="slip-table">
                        <thead>
                            <tr>
                                <th>${escHtml(t.paramCol)}</th>
                                <th>${escHtml(t.yoursCol)}</th>
                                <th>${escHtml(t.normalCol)}</th>
                                <th>${escHtml(t.statusCol)}</th>
                            </tr>
                        </thead>
                        <tbody>${checkRows}</tbody>
                    </table>
                    <div class="slip-guidance">
                        <strong>${escHtml(t.guidanceLabel)}:</strong>
                        <ul>${actionItems}</ul>
                    </div>
                </div>`;
        }).join("")
        : `<p class="slip-note">${escHtml(t.noFertilizerNote)}</p>`;

    return `
        <div class="slip-sheet" lang="${escHtml(lang)}">
            <div class="slip-header">
                <div>
                    <div class="slip-brand">CropWise</div>
                    <h2>${escHtml(t.portalTitle)}</h2>
                    <p>${escHtml(t.portalSubtitle)}</p>
                </div>
                <div class="slip-meta-date">
                    <span>${escHtml(t.slipDate)}</span>
                    <strong>${escHtml(formattedDate)}</strong>
                </div>
            </div>

            <div class="slip-details-grid">
                <div><span>${escHtml(t.farmerName)}:</span> <strong>${escHtml(context.farmerName || "-")}</strong></div>
                <div><span>${escHtml(t.officerName)}:</span> <strong>${escHtml(context.officerName || "-")}</strong></div>
                <div><span>${escHtml(t.location)}:</span> <strong>${escHtml(context.district || "-")}, ${escHtml(context.state || "-")}</strong></div>
                <div><span>${escHtml(t.season)}:</span> <strong>${escHtml(seasonLabel)}</strong></div>
            </div>

            <div class="slip-section">
                <h3>${escHtml(t.weatherHeading)}</h3>
                <div class="slip-metrics-grid">
                    <div><span>${escHtml(t.temperature)}</span><strong>${escHtml(weather.temperature ?? "-")} °C</strong></div>
                    <div><span>${escHtml(t.humidity)}</span><strong>${escHtml(weather.humidity ?? "-")} %</strong></div>
                    <div><span>${escHtml(t.rainfall)}</span><strong>${escHtml(weather.rainfall ?? "-")} mm</strong></div>
                    <div><span>${escHtml(t.soilPh)}</span><strong>${escHtml(soil.ph ?? "-")}</strong></div>
                    <div><span>${escHtml(t.nitrogen)}</span><strong>${escHtml(soil.nitrogen ?? "-")} g/kg</strong></div>
                    <div><span>${escHtml(t.organicCarbon)}</span><strong>${escHtml(soil.soc ?? "-")} g/kg</strong></div>
                    <div><span>${escHtml(t.clay)}</span><strong>${escHtml(soil.clay ?? "-")} %</strong></div>
                    <div><span>${escHtml(t.sand)}</span><strong>${escHtml(soil.sand ?? "-")} %</strong></div>
                </div>
                <p class="slip-subnote">${escHtml(weatherNote)}</p>
            </div>

            <div class="slip-section">
                <h3>${escHtml(t.top3Heading)}</h3>
                <div class="slip-crops-grid">${cropCardsHtml}</div>
            </div>

            <div class="slip-section">
                <h3>${escHtml(t.fertilizerHeading)}</h3>
                ${fertilizerHtml}
                <p class="slip-subnote">${escHtml(t.pkNote)}</p>
            </div>

            <div class="slip-footer">
                <p class="slip-disclaimer">${escHtml(t.disclaimer)}</p>
                <div class="slip-sign-row">
                    <span>${escHtml(t.farmerCopy)}</span>
                    <span class="slip-sign-box">${escHtml(t.officerSign)}</span>
                </div>
            </div>
        </div>
    `;
}
