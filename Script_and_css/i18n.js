/**
 * Multi-language dictionary (English, Hindi, Marathi)
 * Updates all [data-i18n] elements and document.documentElement.lang.
 */
window.DisasterI18n = (function () {
    const TRANSLATIONS = {
        en: {
            nav_weather: "Weather",
            nav_alerts: "Alerts",
            nav_emergency: "Emergency",
            nav_location: "Location",
            nav_guides: "Guides",
            nav_preparedness: "Preparedness",
            nav_resources: "Resources",

            hero_status: "Live civic safety & emergency dispatch",
            hero_title: "Stay informed and ready before an emergency strikes",
            hero_desc: "Check local weather advisories, filter active alerts, share your GPS coordinates with family, and reach emergency services in one tap.",
            hero_cta_location: "Share live location",
            hero_cta_helplines: "Emergency helplines",
            hero_cta_guides: "Quick-action guides",

            weather_title: "Live weather monitor",
            weather_use_gps: "Use my location",
            weather_condition: "Condition",
            weather_temp: "Temperature",
            weather_wind: "Wind speed",
            weather_humidity: "Humidity",

            alerts_title: "Critical alerts",
            alerts_sub: "Filter active advisories by severity",
            filter_all: "All",
            filter_critical: "Critical",
            filter_warning: "Warning",
            filter_advisory: "Advisory",
            alerts_enable: "Enable alert updates",

            emergency_title: "Emergency helplines",
            emergency_sub: "Direct-dial numbers for immediate assistance",
            svc_police: "Police",
            svc_ambulance: "Ambulance",
            svc_fire: "Fire Brigade",
            svc_women: "Women's Helpline",
            svc_disaster: "Disaster Management",
            svc_cyber: "Cyber Crime Helpline",
            call_label: "Call",

            location_title: "Share your live location",
            location_sub: "Pin your GPS coordinates on the map and notify trusted contacts",
            btn_get_location: "Get my location",
            broadcast_title: "One-tap family safety broadcast",
            broadcast_sub: "Save up to 3 trusted contacts to send an instant status message",
            btn_im_safe: "I'm Safe",
            btn_send_sos: "Send SOS",
            btn_copy_msg: "Copy message",
            btn_add_contact: "Add contact",

            guides_title: "First-aid & disaster quick-action guides",
            guides_sub: "Offline step-by-step instructions for immediate response",
            guide_tab_earthquake: "Earthquake",
            guide_tab_flood: "Flood",
            guide_tab_fire: "Fire",
            guide_tab_cyclone: "Cyclone",
            guide_tab_cpr: "CPR & First Aid",

            prep_title: "Disaster preparedness checklist",
            prep_sub: "Track household readiness (saved automatically in your browser)",
            prep_download: "Download PDF guide",
            prep_readiness: "Household readiness",

            resources_title: "Official safety resources",
            resources_sub: "Verified government and humanitarian preparedness portals",
        },
        hi: {
            nav_weather: "मौसम",
            nav_alerts: "अलर्ट",
            nav_emergency: "आपातकाल",
            nav_location: "लोकेशन",
            nav_guides: "गाइड",
            nav_preparedness: "तैयारी",
            nav_resources: "संसाधन",

            hero_status: "लाइव नागरिक सुरक्षा और आपातकालीन सहायता",
            hero_title: "आपातकाल आने से पहले सतर्क और तैयार रहें",
            hero_desc: "स्थानीय मौसम की चेतावनी देखें, सक्रिय अलर्ट फ़िल्टर करें, परिवार के साथ GPS लोकेशन साझा करें और एक टैप में मदद पाएं।",
            hero_cta_location: "लाइव लोकेशन साझा करें",
            hero_cta_helplines: "आपातकालीन हेल्पलाइन",
            hero_cta_guides: "त्वरित कार्रवाई गाइड",

            weather_title: "लाइव मौसम मॉनिटर",
            weather_use_gps: "मेरी लोकेशन उपयोग करें",
            weather_condition: "स्थिति",
            weather_temp: "तापमान",
            weather_wind: "हवा की गति",
            weather_humidity: "नमी",

            alerts_title: "महत्वपूर्ण अलर्ट",
            alerts_sub: "गंभीरता के अनुसार सक्रिय चेतावनियाँ फ़िल्टर करें",
            filter_all: "सभी",
            filter_critical: "गंभीर",
            filter_warning: "चेतावनी",
            filter_advisory: "सलाह",
            alerts_enable: "अलर्ट अपडेट चालू करें",

            emergency_title: "आपातकालीन हेल्पलाइन",
            emergency_sub: "तत्काल सहायता के लिए सीधी कॉल करें",
            svc_police: "पुलिस",
            svc_ambulance: "एम्बुलेंस",
            svc_fire: "फायर ब्रिगेड",
            svc_women: "महिला हेल्पलाइन",
            svc_disaster: "आपदा प्रबंधन",
            svc_cyber: "साइबर क्राइम हेल्पलाइन",
            call_label: "कॉल करें",

            location_title: "अपनी लाइव लोकेशन साझा करें",
            location_sub: "मानचित्र पर अपनी GPS स्थिति देखें और विश्वसनीय संपर्कों को सूचित करें",
            btn_get_location: "मेरी लोकेशन प्राप्त करें",
            broadcast_title: "वन-टैप परिवार सुरक्षा संदेश",
            broadcast_sub: "तुरंत स्थिति भेजने के लिए अधिकतम 3 विश्वसनीय संपर्क सहेजें",
            btn_im_safe: "मैं सुरक्षित हूँ",
            btn_send_sos: "SOS भेजें",
            btn_copy_msg: "संदेश कॉपी करें",
            btn_add_contact: "संपर्क जोड़ें",

            guides_title: "प्राथमिक चिकित्सा और आपदा त्वरित गाइड",
            guides_sub: "तत्काल प्रतिक्रिया के लिए ऑफ़लाइन चरण-दर-चरण निर्देश",
            guide_tab_earthquake: "भूकंप",
            guide_tab_flood: "बाढ़",
            guide_tab_fire: "आग",
            guide_tab_cyclone: "चक्रवात",
            guide_tab_cpr: "CPR और प्राथमिक चिकित्सा",

            prep_title: "आपदा तैयारी चेकलिस्ट",
            prep_sub: "अपने घर की तैयारी ट्रैक करें (ब्राउज़र में स्वतः सहेजा जाता है)",
            prep_download: "PDF गाइड डाउनलोड करें",
            prep_readiness: "घर की तैयारी",

            resources_title: "आधिकारिक सुरक्षा संसाधन",
            resources_sub: "सत्यापित सरकारी और मानवीय सहायता पोर्टल",
        },
        mr: {
            nav_weather: "हवामान",
            nav_alerts: "इशारे",
            nav_emergency: "आणीबाणी",
            nav_location: "ठिकाण",
            nav_guides: "मार्गदर्शक",
            nav_preparedness: "पूर्वतयारी",
            nav_resources: "संसाधने",

            hero_status: "थेट नागरी सुरक्षा आणि आपत्कालीन मदत",
            hero_title: "आपत्ती येण्यापूर्वी सतर्क आणि सज्ज राहा",
            hero_desc: "स्थानिक हवामान सूचना पहा, सक्रिय इशारे तपासा, कुटुंबासोबत GPS ठिकाण शेअर करा आणि एका क्लिकवर मदत मिळवा.",
            hero_cta_location: "थेट ठिकाण शेअर करा",
            hero_cta_helplines: "आपत्कालीन हेल्पलाइन",
            hero_cta_guides: "त्वरित कृती मार्गदर्शक",

            weather_title: "थेट हवामान स्थिती",
            weather_use_gps: "माझे ठिकाण वापरा",
            weather_condition: "स्थिती",
            weather_temp: "तापमान",
            weather_wind: "वाऱ्याचा वेग",
            weather_humidity: "आर्द्रता",

            alerts_title: "महत्त्वाचे इशारे",
            alerts_sub: "तीव्रतेनुसार सक्रिय सूचना निवडा",
            filter_all: "सर्व",
            filter_critical: "अतिगंभीर",
            filter_warning: "इशारा",
            filter_advisory: "सूचना",
            alerts_enable: "इशारे सूचना सुरू करा",

            emergency_title: "आपत्कालीन हेल्पलाइन",
            emergency_sub: "तात्काळ मदतीसाठी थेट कॉल क्रमांक",
            svc_police: "पोलीस",
            svc_ambulance: "रुग्णवाहिका",
            svc_fire: "अग्निशमन दल",
            svc_women: "महिला हेल्पलाइन",
            svc_disaster: "आपत्ती व्यवस्थापन",
            svc_cyber: "सायबर गुन्हे हेल्पलाइन",
            call_label: "कॉल करा",

            location_title: "तुमचे थेट ठिकाण शेअर करा",
            location_sub: "नकाशावर तुमचे GPS ठिकाण पहा आणि कुटुंबाला कळवा",
            btn_get_location: "माझे ठिकाण मिळवा",
            broadcast_title: "वन-टॅप कुटुंब सुरक्षा संदेश",
            broadcast_sub: "त्वरित संदेश पाठवण्यासाठी कमाल 3 विश्वासू संपर्क जतन करा",
            btn_im_safe: "मी सुरक्षित आहे",
            btn_send_sos: "SOS पाठवा",
            btn_copy_msg: "संदेश कॉपी करा",
            btn_add_contact: "संपर्क जोडा",

            guides_title: "प्रथमोपचार आणि आपत्ती कृती मार्गदर्शक",
            guides_sub: "तात्काळ मदतीसाठी ऑफलाइन टप्प्याटप्प्याने सूचना",
            guide_tab_earthquake: "भूकंप",
            guide_tab_flood: "पूर",
            guide_tab_fire: "आग",
            guide_tab_cyclone: "चक्रीवादळ",
            guide_tab_cpr: "CPR आणि प्रथमोपचार",

            prep_title: "आपत्ती पूर्वतयारी यादी",
            prep_sub: "घरगुती तयारी तपासा (ब्राउझरमध्ये आपोआप जतन होते)",
            prep_download: "PDF मार्गदर्शक डाउनलोड करा",
            prep_readiness: "घरगुती सज्जता",

            resources_title: "अधिकृत सुरक्षा संसाधने",
            resources_sub: "प्रमाणित सरकारी आणि मदत पोर्टल्स",
        },
    };

    const GUIDES_DATA = {
        earthquake: {
            en: {
                title: "Earthquake: Drop, Cover, and Hold On",
                dos: [
                    "Drop to your hands and knees before shaking knocks you down.",
                    "Cover your head and neck under a sturdy table or against an interior wall.",
                    "Hold on until shaking stops; stay clear of glass, windows, and heavy shelves.",
                    "If outdoors, move to an open area away from buildings, trees, and power lines.",
                ],
                donts: [
                    "Do not use elevators during or immediately after shaking.",
                    "Do not run outside while debris is falling from facades.",
                ],
            },
            hi: {
                title: "भूकंप: झुकें, ढकें और थामे रहें",
                dos: [
                    "कंपन गिरने से पहले घुटनों के बल झुक जाएं।",
                    "मजबूत मेज के नीचे या भीतरी दीवार के सहारे सिर और गर्दन ढकें।",
                    "कंपन रुकने तक थामे रहें; कांच, खिड़कियों और भारी अलमारियों से दूर रहें।",
                    "बाहर हों तो इमारतों, पेड़ों और बिजली के तारों से दूर खुले स्थान पर जाएं।",
                ],
                donts: [
                    "भूकंप के दौरान या तुरंत बाद लिफ्ट का उपयोग न करें।",
                    "मलबा गिरते समय इमारत से बाहर भागने की कोशिश न करें।",
                ],
            },
            mr: {
                title: "भूकंप: खाली बसा, डोकं झाका आणि धरून राहा",
                dos: [
                    "धक्के बसताच गुडघ्यांवर खाली बसा.",
                    "मजबूत टेबलाखाली किंवा आतील भिंतीजवळ डोकं आणि मान झाका.",
                    "धक्के थांबेपर्यंत धरून राहा; काचा, खिडक्या आणि जड कपाटांपासून दूर राहा.",
                    "बाहेर असल्यास इमारती, झाडे आणि विजेच्या तारांपासून दूर मोकळ्या जागेत जा.",
                ],
                donts: [
                    "भूकंपादरम्यान किंवा लगेचच लिफ्ट वापरू नका.",
                    "दगड-विटा पडत असताना घाईने बाहेर धावू नका.",
                ],
            },
        },
        flood: {
            en: {
                title: "Flood & Flash Flood Response",
                dos: [
                    "Move immediately to higher ground or upper floors if water rises.",
                    "Turn off main electricity and gas valves before water enters the home.",
                    "Keep drinking water, medicines, and IDs in a waterproof bag.",
                ],
                donts: [
                    "Never walk, swim, or drive through moving floodwater (15 cm can knock you down).",
                    "Do not touch wet electrical equipment or downed power lines.",
                ],
            },
            hi: {
                title: "बाढ़ और अचानक जलभराव प्रतिक्रिया",
                dos: [
                    "पानी बढ़ने पर तुरंत ऊँचे स्थान या ऊपरी मंजिल पर जाएं।",
                    "घर में पानी घुसने से पहले मुख्य बिजली और गैस वाल्व बंद कर दें।",
                    "पीने का पानी, दवाइयाँ और दस्तावेज़ वाटरप्रूफ बैग में रखें।",
                ],
                donts: [
                    "बहते बाढ़ के पानी में पैदल न चलें और न ही गाड़ी चलाएं।",
                    "गीले बिजली के उपकरणों या गिरे हुए तारों को न छुएं।",
                ],
            },
            mr: {
                title: "पूर आणि अचानक पाणी साचल्यास कृती",
                dos: [
                    "पाणी वाढताच तात्काळ उंच जागी किंवा वरच्या मजल्यावर जा.",
                    "घरात पाणी शिरण्यापूर्वी मुख्य वीज आणि गॅस बंद करा.",
                    "पिण्याचे पाणी, औषधे आणि कागदपत्रे वॉटरप्रूफ पिशवीत ठेवा.",
                ],
                donts: [
                    "वाहत्या पुराच्या पाण्यातून चालण्याचा किंवा वाहन नेण्याचा प्रयत्न करू नका.",
                    "ओल्या विद्युत उपकरणांना किंवा तुटलेल्या तारांना हात लावू नका.",
                ],
            },
        },
        fire: {
            en: {
                title: "Fire Emergency & Smoke Escape",
                dos: [
                    "Alert everyone nearby and dial 101 immediately.",
                    "Stay low to the floor under smoke and cover your nose with a damp cloth.",
                    "Check closed doors with the back of your hand before opening; if hot, use another exit.",
                    "If clothes catch fire: Stop, Drop, and Roll to smother flames.",
                ],
                donts: [
                    "Never use elevators during a fire.",
                    "Do not go back inside a burning building for belongings.",
                ],
            },
            hi: {
                title: "आग लगने और धुएं से बचाव",
                dos: [
                    "आस-पास सभी को सचेत करें और तुरंत 101 पर कॉल करें।",
                    "धुएं से बचने के लिए फर्श के पास झुककर निकलें और गीले कपड़े से नाक ढकें।",
                    "दरवाज़ा खोलने से पहले हाथ के पिछले हिस्से से तापमान जांचें; गर्म हो तो दूसरा रास्ता चुनें।",
                    "कपड़ों में आग लगे तो: रुकें, लेटें और लुढ़कें (Stop, Drop, Roll)।",
                ],
                donts: [
                    "आग लगने पर कभी लिफ्ट का इस्तेमाल न करें।",
                    "सामान लेने के लिए जलती इमारत में वापस न जाएं।",
                ],
            },
            mr: {
                title: "आग आणि धुरापासून बचाव",
                dos: [
                    "जवळच्या सर्वांना सावध करा आणि तात्काळ 101 वर कॉल करा.",
                    "धुराखाली जमिनीलगत राहा आणि ओल्या कापडाने नाक-तोंड झाका.",
                    "दार उघडण्यापूर्वी हाताच्या मागच्या बाजूने उष्णता तपासा; गरम असल्यास दुसरा मार्ग वापरा.",
                    "कपड्यांना आग लागल्यास: थांबा, खाली पडा आणि जमिनीवर लोळा.",
                ],
                donts: [
                    "आगीच्या वेळी कधीही लिफ्ट वापरू नका.",
                    "वस्तूंसाठी जळत्या इमारतीत परत जाऊ नका.",
                ],
            },
        },
        cyclone: {
            en: {
                title: "Cyclone & Severe Storm Safety",
                dos: [
                    "Stay indoors in a windowless interior room or hallway during peak winds.",
                    "Board or tape glass windows and secure loose outdoor objects beforehand.",
                    "Keep a battery radio or charged phone for official evacuation orders.",
                ],
                donts: [
                    "Do not go outside during the calm 'eye' of the storm; winds will return.",
                    "Avoid coastal beaches and flood-prone riverbanks.",
                ],
            },
            hi: {
                title: "चक्रवात और तेज़ तूफ़ान सुरक्षा",
                dos: [
                    "तेज़ हवाओं के दौरान बिना खिड़की वाले भीतरी कमरे में रहें।",
                    "खिड़कियों के कांच सुरक्षित करें और बाहर की ढीली वस्तुएं बांध दें।",
                    "आधिकारिक निर्देशों के लिए चार्ज किया हुआ फ़ोन या बैटरी रेडियो साथ रखें।",
                ],
                donts: [
                    "तूफ़ान के बीच अचानक शांत हुए मौसम में बाहर न निकलें; तेज़ हवा फिर लौटेगी।",
                    "समुद्र तट और नदी के किनारों से दूर रहें।",
                ],
            },
            mr: {
                title: "चक्रीवादळ आणि तीव्र वादळ सुरक्षा",
                dos: [
                    "जोरदार वाऱ्यादरम्यान खिडकी नसलेल्या आतील खोलीत थांबा.",
                    "खिडक्यांच्या काचा सुरक्षित करा आणि बाहेरील सैल वस्तू बांधून ठेवा.",
                    "अधिकृत सूचनांसाठी चार्ज केलेला फोन किंवा बॅटरी रेडिओ जवळ ठेवा.",
                ],
                donts: [
                    "वादळाच्या मधल्या शांत वेळेत बाहेर पडू नका; वारा पुन्हा जोरात येऊ शकतो.",
                    "समुद्रकिनारा आणि नदीकाठच्या भागात जाऊ नका.",
                ],
            },
        },
        cpr: {
            en: {
                title: "CPR & Basic First Aid",
                dos: [
                    "Check responsiveness and breathing; call 102 (Ambulance) right away.",
                    "For unresponsive non-breathing adults: push hard and fast in the center of the chest (100–120 compressions/min, ~5 cm deep).",
                    "For heavy bleeding: apply firm, continuous direct pressure with a clean cloth.",
                    "For minor burns: cool under clean running water for 15–20 minutes.",
                ],
                donts: [
                    "Do not apply ice, butter, or toothpaste to burns.",
                    "Do not move a person with a suspected neck or spine injury unless in immediate danger.",
                ],
            },
            hi: {
                title: "CPR और बुनियादी प्राथमिक चिकित्सा",
                dos: [
                    "व्यक्ति की चेतना और सांस जांचें; तुरंत 102 (एम्बुलेंस) पर कॉल करें।",
                    "सांस न चलने पर छाती के बीच में तेज़ और गहरा दबाव दें (100–120 प्रति मिनट, ~5 सेमी)।",
                    "तेज़ रक्तस्राव होने पर साफ कपड़े से लगातार सीधा दबाव बनाए रखें।",
                    "हल्की जलन पर 15–20 मिनट तक साफ ठंडे बहते पानी में रखें।",
                ],
                donts: [
                    "जले हुए स्थान पर बर्फ, मक्खन या टूथपेस्ट न लगाएं।",
                    "गर्दन या रीढ़ की चोट की आशंका में व्यक्ति को अनावश्यक न हिलाएं।",
                ],
            },
            mr: {
                title: "CPR आणि मूलभूत प्रथमोपचार",
                dos: [
                    "व्यक्ती शुद्धीवर आहे का आणि श्वास घेत आहे का ते तपासा; लगेच 102 वर कॉल करा.",
                    "श्वास बंद असल्यास छातीच्या मध्यभागी जोरात आणि वेगाने दाब द्या (100–120 वेळा/मिनिट, ~5 सेमी).",
                    "जास्त रक्तस्त्राव होत असल्यास स्वच्छ कापडाने घट्ट दाब देऊन ठेवा.",
                    "किरकोळ भाजल्यास 15–20 मिनिटे स्वच्छ वाहत्या थंड पाण्याखाली धरा.",
                ],
                donts: [
                    "भाजलेल्या जागेवर बर्फ, लोणी किंवा टूथपेस्ट लावू नका.",
                    "मान किंवा मणक्याला दुखापत असल्यास तातडीच्या धोक्याशिवाय व्यक्तीला हलवू नका.",
                ],
            },
        },
    };

    function applyLanguage(lang) {
        const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });
    }

    return { TRANSLATIONS, GUIDES_DATA, applyLanguage };
})();
