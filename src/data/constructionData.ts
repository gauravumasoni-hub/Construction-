import { ConstructionStage, ModernTech, MaterialInfo, VastuItem, SafetyChecklistGroup, NewsItem } from "../types";

export const CONSTRUCTION_STAGES: ConstructionStage[] = [
  {
    id: "stage-1",
    stageNumber: 1,
    titleHi: "01. प्लॉट प्लानिंग, सॉइल टेस्टिंग और लेआउट (Soil Testing & Layout)",
    titleEn: "01. Plot Planning, Soil Testing & Site Layout",
    shortDescHi: "मिट्टी की भार वहन क्षमता (SBC) की जांच, आर्किटेक्चरल ड्राइंग की मंजूरी और चूना मार्किंग।",
    shortDescEn: "Soil Bearing Capacity (SBC) test, architectural approval, structural drawings, and center-line marking.",
    durationEstimate: "7-15 दिन (Days)",
    isCodes: ["IS 1892 (Subsurface Investigation)", "IS 6403 (Bearing Capacity)", "IS 456 (General RCC)"],
    keyMaterials: ["चूना पाउडर (Lime powder)", "लकड़ी के खूंटे (Pegs)", "मजबूत डोरी (Strings)", "टोटल स्टेशन / ऑटो लेवल उपकरण"],
    detailsHi: [
      "मिट्टी परीक्षण (Soil Testing): कम से कम 2-3 बोरहोल बनाकर मिट्टी की बेयरिंग कैपेसिटी (SBC) और वॉटर टेबल लेवल जांचें। इससे तय होता है कि आइसोलेटेड फुटिंग लगेगी, राफ्ट (Raft) या पाइल (Pile) फाउंडेशन।",
      "आर्किटेक्चरल और स्ट्रक्चरल डिजाइन: रजिस्टर्ड स्ट्रक्चरल इंजीनियर से कॉलम, बीम और फुटिंग की डिटेल ड्राइंग तैयार करवाएं।",
      "म्यूनिसिपल / नगर निगम स्वीकृति: स्वीकृत नक्शा, FAR (Floor Area Ratio) और सेटबैक (Setbacks) नियमों का पालन।",
      "सेंटर लाइन लेआउट: चूना और धागे (Burji marking) से कॉलम के सेंटर पॉइंट्स जमीन पर 90 डिग्री गुनिया (3-4-5 rule) से मार्क करें।"
    ],
    detailsEn: [
      "Soil Testing: Conduct standard borehole test to measure Soil Bearing Capacity (SBC) and water table level, determining footing type (Isolated, Raft, or Pile).",
      "Architectural & Structural Drawings: Obtain certified drawings detailing reinforcement schedule, column orientations, and load calculations.",
      "Municipal Approval: Ensure setback compliance, FAR clearance, and sanctioned building permits.",
      "Center-Line Layout: Mark column coordinates accurately using the 3-4-5 diagonal right-angle rule and total station surveying."
    ],
    dosHi: [
      "हमेशा प्रयोगशाला से प्रमाणित सॉइल रिपोर्ट जरूर लें।",
      "कॉलम के विकर्ण (Diagonals) की सटीक नाप करें ताकि दीवारें टेढ़ी न हों।",
      "साइट पर पानी और बिजली का अस्थायी कनेक्शन पहले से सुनिश्चित करें।"
    ],
    dosEn: [
      "Always obtain a laboratory-certified Soil Bearing Capacity (SBC) test report.",
      "Verify diagonal measurements across all corner pegs to avoid skewed structural axes.",
      "Secure temporary water supply (TDS < 1000 ppm) and electrical power before excavation."
    ],
    dontsHi: [
      "पड़ोसी की दीवार की मजबूती जांचे बिना गहरी खुदाई न करें।",
      "सॉइल टेस्ट को फालतू खर्च मानकर अनदेखा न करें।"
    ],
    dontsEn: [
      "Do not excavate without inspecting adjacent building foundation safety.",
      "Never skip geotechnical testing to save initial costs."
    ],
    inspectionChecksHi: [
      "कॉलम सेंटर पॉइंट्स की ग्रिड ड्राइंग से 100% मैचिंग।",
      "प्लॉट की चारों भुजाओं और विकर्णों का सटीक मिलान।"
    ],
    inspectionChecksEn: [
      "100% verification of column center coordinates against architectural blueprint.",
      "Diagonal squareness check using pythagorean theorem."
    ]
  },
  {
    id: "stage-2",
    stageNumber: 2,
    titleHi: "02. खुदाई, पीसीसी और फुटिंग (Excavation, PCC & Footing)",
    titleEn: "02. Excavation, PCC Base & Footing Reinforcement",
    shortDescHi: "फाउंडेशन खुदाई, 1:4:8 या 1:3:6 पीसीसी बिछाना, एंटी-दीमक ट्रीटमेंट और फुटिंग जाल बांधना।",
    shortDescEn: "Foundation excavation, Anti-termite treatment, PCC base, and Footing reinforcement cage placement.",
    durationEstimate: "10-20 दिन (Days)",
    isCodes: ["IS 1080 (Shallow Foundations)", "IS 6313 (Anti-Termite Treatment)", "IS 456:2000"],
    keyMaterials: ["M10 PCC (1:4:8)", "M20/M25 कंक्रीट", "Fe500D TMT सरिया", "एंटी-टर्माइट केमिकल (Chlorpyrifos/Imidacloprid)", "कवर ब्लॉक 50mm"],
    curingRequirement: "कंक्रीट डालने के बाद न्यूनतम 10-14 दिन तक तराई (Curing)",
    detailsHi: [
      "खुदाई (Excavation): स्ट्रक्चरल ड्राइंग के अनुसार सही गहराई और चौड़ाई तक खुदाई करें। ढीली मिट्टी पूरी तरह हटा दें।",
      "एंटी-दीमक ट्रीटमेंट (Anti-Termite Treatment): फाउंडेशन के तल और किनारों पर 5 लीटर प्रति वर्ग मीटर की दर से केमिकल का छिड़काव करें।",
      "PCC (Plain Cement Concrete): 4 से 6 इंच मोटी 1:4:8 या 1:3:6 ग्रेड की समतल परत डालें ताकि फुटिंग सरिया सीधे मिट्टी के संपर्क में न आए।",
      "फुटिंग जाल व कॉलम सरिया: ड्राइंग अनुसार 50mm के कंक्रीट कवर ब्लॉक लगाकर सरिया का जाल बांधें और कॉलम के वर्टिकल बार्स खड़े करें।"
    ],
    detailsEn: [
      "Excavation: Dig to sound hard strata as indicated in structural details. Compact the trench bed thoroughly.",
      "Anti-Termite Chemical Barrier: Spray approved chemical emulsion across bottom and trench sides @ 5L/m².",
      "PCC (Plain Cement Concrete): Cast 100-150mm thick M10 (1:4:8) bed to provide a clean, level bed for reinforcement.",
      "Footing Reinforcement: Place rebar mesh over 50mm cover blocks and erect column starter bars securely with chairs."
    ],
    dosHi: [
      "फुटिंग के नीचे 50mm के सीमेंट-कंक्रीट कवर ब्लॉक जरूर लगाएं।",
      "कंक्रीट डालते समय नीडल वाइब्रेटर (Needle Vibrator) का सही इस्तेमाल करें।"
    ],
    dosEn: [
      "Use heavy-duty 50mm concrete cover blocks under footing steel meshes.",
      "Use mechanical pin vibrator (40mm/60mm) to prevent honeycombing."
    ],
    dontsHi: [
      "कवर ब्लॉक की जगह ईंट या पत्थर के टुकड़े कभी न लगाएं।",
      "खुदाई में बारिश का पानी भरा हो तो कंक्रीट न डालें।"
    ],
    dontsEn: [
      "Never substitute broken bricks or wood for certified concrete cover blocks.",
      "Never cast concrete over standing trench water or uncompacted mud."
    ],
    inspectionChecksHi: [
      "फुटing सरिया का व्यास और स्पेसिंग चेक।",
      "कॉलम के 'L' बेंड की लंबाई (कम से कम 300mm या 16d)।"
    ],
    inspectionChecksEn: [
      "Verification of bar diameters and spacing against schedule.",
      "Adequate column bar anchorage leg length (L-bend min 300mm)."
    ]
  },
  {
    id: "stage-3",
    stageNumber: 3,
    titleHi: "03. प्लिंथ बीम, डीपीसी और बैकफिलिंग (Plinth Beam, DPC & Backfilling)",
    titleEn: "03. Plinth Beam, DPC & Soil Backfilling",
    shortDescHi: "जमीन के स्तर पर टाई-बीम, डैम प्रूफ कोर्स (DPC) 50mm वाटरप्रूफिंग और मिट्टी की कुटाई।",
    shortDescEn: "Ground tie-beam casting, Damp Proof Course (DPC) 50mm with waterproofing compound, and layer compaction.",
    durationEstimate: "10-15 दिन (Days)",
    isCodes: ["IS 456:2000", "IS 2645 (Integral Waterproofing Compounds)"],
    keyMaterials: ["M20/M25 कंक्रीट", "Dr. Fixit / Fosroc DPC केमिकल", "वाटरप्रूफिंग बिटुमेन प्राइमर", "25mm/40mm कवर ब्लॉक"],
    curingRequirement: "प्लिंथ बीम की 14 दिन लगातार तराई",
    detailsHi: [
      "प्लिंथ बीम (Tie Beam): सभी कॉलमों को जमीन के स्तर (या रोड से 2-3 फीट ऊपर) बांधता है, जिससे असमान धंसने (Differential Settlement) से बचाव होता है।",
      "DPC (Damp Proof Course): प्लिंथ बीम के ऊपर 40-50mm मोटी 1:1.5:3 कंक्रीट परत वाटरप्रूफिंग केमिकल मिलाकर डाली जाती है ताकि जमीन की सीलन (Capillary moisture) दीवारों में न चढ़े।",
      "बिटुमेन कोटिंग: डीपीसी के ऊपर हॉट बिटुमेन या लिक्विड रबर मेम्ब्रेन की कोटिंग की जाती है।",
      "बैकफिलिंग व कॉम्पेक्शन: अच्छी गुणवत्ता वाली मिट्टी या मुरुम को 6-8 इंच की परतों में डालकर पानी के साथ रोलर/डर्मर से अच्छी तरह दबाएं (Watering & Rimming)।"
    ],
    detailsEn: [
      "Plinth Beam: Ties all foundation columns together above road level (min 2.5-3 ft above finished road) to prevent settlement cracks.",
      "Damp Proof Course (DPC): 40-50mm thick M20 concrete layer with liquid waterproofing compound preventing rising capillary dampness.",
      "Bitumen Seal: Application of cold bitumen or elastomer coating over DPC surface.",
      "Layer Backfilling: Backfill quality soil/murrum in 150-200mm lifts, flooded with water and compacted with mechanical rammers."
    ],
    dosHi: [
      "प्लिंथ लेवल को हमेशा सामने वाली सड़क (Road Level) से कम से कम 2.5 से 3 फीट ऊंचा रखें।",
      "डीपीसी में डॉक्टर फिक्सिट या समतुल्य वाटरप्रूफिंग लिक्विड 200ml प्रति सीमेंट बैग मिलाएं।"
    ],
    dosEn: [
      "Keep plinth top at least 2.5 to 3 feet higher than the road crown to prevent monsoon water logging.",
      "Add integral liquid waterproofing agent (200ml per cement bag) into DPC concrete."
    ],
    dontsHi: [
      "काली कपासी (Black cotton) मिट्टी को बैकफिलिंग में सीधे बिना मुरुम मिलाए न भरें।",
      "डीपीसी को तोड़े बिना प्लंबिंग पाइप न गुजारें (पहले से स्लीव्स लगाएं)।"
    ],
    dontsEn: [
      "Avoid raw black cotton soil without sand/gravel blending for plinth filling.",
      "Do not chisel cured DPC for pipes; embed PVC pipe sleeves beforehand."
    ],
    inspectionChecksHi: [
      "प्लिंथ बीम का वॉटर लेवल एक समान होना।",
      "मिट्टी में कोई खाली जगह (voids) न छूटना।"
    ],
    inspectionChecksEn: [
      "Water-tube level check across all plinth beam corners.",
      "Zero hollow voids under ground floor flooring bed."
    ]
  },
  {
    id: "stage-4",
    stageNumber: 4,
    titleHi: "04. आरसीसी कॉलम और शटरिंग (RCC Columns & Formwork)",
    titleEn: "04. RCC Column Casting & Formwork Alignment",
    shortDescHi: "कॉलम का सरिया बांधना, 40mm कवर ब्लॉक, वाटरप्रूफ प्लाई/स्टील शटरिंग और साहुल (Plumb) चेक।",
    shortDescEn: "Column reinforcement tying, ring spacing, formwork shuttering, plumb alignment, and M25 casting.",
    durationEstimate: "12-18 दिन (Days)",
    isCodes: ["IS 456:2000", "IS 13920 (Ductile Detailing)", "IS 14687 (Falsework Guidelines)"],
    keyMaterials: ["Fe500D / Fe550D सरिया", "8mm/10mm रिंग (Ties) 135° हुक", "M25 रेडी मिक्स या साइट मिक्स", "40mm कवर ब्लॉक", "शटरिंग ऑयल"],
    curingRequirement: "कॉलम पर जूट की बोरी (Hessian cloth) लपेटकर 14-21 दिन तक गीला रखें",
    detailsHi: [
      "रिंग (Stirrups/Ties) का 135 डिग्री बेंड: भूकंपीय सुरक्षा (Earthquake resistance) के लिए रिंग्स का हुक 90 डिग्री नहीं बल्कि 135 डिग्री मुड़ा होना चाहिए और हुक की लंबाई न्यूनतम 75mm (10d) हो।",
      "कॉलम लैपिंग जोन: सरिया को कॉलम के मध्य भाग (L/4 से 3L/4) में लैप करना चाहिए, जॉइंट्स पर स्टिरप्स की दूरी 100mm या कम रखें।",
      "शटरिंग और शटरिंग ऑयल: फिल्म फेस्ड प्लाईवुड या स्टील प्लेट का प्रयोग करें। कंक्रीट चिपके न इसके लिए शटरिंग ऑयल लगाएं।",
      "साहुल (Plumb Bob) व सपोर्ट: कॉलम चारों तरफ से 100% सीधा हो, साहुल से 3 तरफ जांचें और मजबूत सपोर्ट लगाएं।"
    ],
    detailsEn: [
      "135° Seismic Stirrup Hooks: All column lateral ties must have 135-degree seismic hooks with 10d (min 75mm) extension per IS 13920.",
      "Staggered Lap Splicing: Column bar laps must be positioned in the middle half of column height (L/4 to 3L/4), staggered, with 50d lap length.",
      "Quality Formwork: Use shuttering ply with release agent to achieve smooth finishes and zero slurry leakages.",
      "Plumb Alignment: Verify verticality in both orthogonal directions using precision plumb bobs and secure diagonal props."
    ],
    dosHi: [
      "कॉलम के चारों ओर 40mm के पीवीसी/कंक्रीट कवर ब्लॉक लगाएं।",
      "कंक्रीट को 1.5 मीटर से अधिक ऊंचाई से फ्री-फॉल न गिराएं (सेग्रीगेशन से बचें)।"
    ],
    dosEn: [
      "Ensure 40mm clear cover on all column faces using snap-on spacers.",
      "Do not free-drop concrete from over 1.5 meters to prevent segregation."
    ],
    dontsHi: [
      "सारे कॉलम के सरिया एक ही लेवल पर कभी न काटें (लैप्स अल्टरनेट होने चाहिए)।",
      "हनीकॉम्ब (छिद्र) दिखने पर बिना ग्रूटिंग किए केवल सीमेंट का लेप न लगाएं।"
    ],
    dontsEn: [
      "Never lap 100% of rebar at the exact same horizontal elevation.",
      "Never conceal honeycombs with rich mortar without proper non-shrink polymer grouting."
    ],
    inspectionChecksHi: [
      "हुक 135 डिग्री में मुड़े हैं या नहीं।",
      "कॉलम का साहुल (Vertical Plumb) शून्य त्रुटि के साथ।"
    ],
    inspectionChecksEn: [
      "135° hook bend angle inspection.",
      "Plumb alignment check before and after concrete pour."
    ]
  },
  {
    id: "stage-5",
    stageNumber: 5,
    titleHi: "05. बीम, स्लैब शटरिंग और छत ढलाई (Slab & Beam Casting)",
    titleEn: "05. Slab Shuttering, Rebar Reinforcement & RCC Casting",
    shortDescHi: "छत की मजबूत शटरिंग, टॉप-बॉटम सरिया, इलेक्ट्रिकल कंसील्ड पाइपिंग और M20/M25 वाइब्रेटेड ढलाई।",
    shortDescEn: "Sturdy centering props, two-way slab rebar binding, concealed electrical fan boxes, and M25 monolithic pour.",
    durationEstimate: "7-12 दिन तैयारी + 1 दिन ढलाई",
    isCodes: ["IS 456:2000", "IS 457", "SP 34 (Concrete Reinforcement Handbook)"],
    keyMaterials: ["M20/M25 कंक्रीट", "OPC 53 या PPC सीमेंट", "कवर ब्लॉक 20mm (स्लैब) व 25mm (बीम)", "कंसील्ड PVC पाइप और फैन बॉक्स", "चेयर बार (Chair bars)"],
    curingRequirement: "तालाब बनाकर (Ponding method) न्यूनतम 14 से 21 दिन तक पानी भरकर रखें",
    detailsHi: [
      "शटरिंग और प्रोप्स (Centering): स्टील जैक या अच्छी लकड़ी की बल्लियों का प्रयोग करें। स्पैन के बीच में हल्का कैम्बर (Camber 1:300) दें।",
      "बीम और स्लैब सरिया: मेन बार, डिस्ट्रीब्यूशन बार, क्रैंक/बेंट-अप बार या टॉप एक्स्ट्रा बार ड्राइंग के अनुसार बांधें। टॉप और बॉटम सरिया के बीच 'चेयर बार' जरूर लगाएं ताकि दबे नहीं।",
      "इलेक्ट्रिकल व प्लंबिंग स्लीव्स: ढलाई से पहले लाइट पॉइंट, फैन बॉक्स और एसी ड्रेन पाइप्स को तार से मजबूती से बांधें।",
      "ढलाई और वाइब्रेशन: कंक्रीट को एक सिरे से लगातार डालें। नीडल वाइब्रेटर का प्रयोग 5-10 सेकंड प्रति स्थान करें, ज्यादा वाइब्रेट न करें ताकि सीमेंट का पानी अलग न हो।"
    ],
    detailsEn: [
      "Formwork & Centering: Install robust steel props with cross-bracing and slight central upward camber (1:300).",
      "Slab & Beam Steel: Bind main, distribution, and top negative reinforcement. Insert structural 'chair bars' every 1 meter.",
      "Electrical Conduits: Fix heavy-gauge PVC conduits and fan hooks firmly to prevent floating during pour.",
      "Monolithic Casting & Compaction: Maintain continuous pour with screed leveling and systematic mechanical needle vibration."
    ],
    dosHi: [
      "ढलाई शुरू होने से पहले शटरिंग पर पानी छिड़कें और कवर ब्लॉक की जांच करें।",
      "ढलाई के 24 घंटे बाद सीमेंट-रेत के घेरे (Bunds/Kiyari) बनाकर 2 इंच पानी भरें।"
    ],
    dosEn: [
      "Wet the shuttering thoroughly and confirm 20mm slab cover blocks are in place.",
      "Build mortar water ponds (2-inch deep) within 24 hours and maintain for 14-21 days."
    ],
    dontsHi: [
      "ढलाई के समय मजदूरों को सीधे टॉप रिइन्फोर्समेंट सरिया पर चलने न दें (लकड़ी के तख्ते रखें)।",
      "स्लैब की शटरिंग को 14-21 दिन से पहले कभी न हटाएं।"
    ],
    dontsEn: [
      "Do not permit heavy foot traffic directly over top negative rebar; use wooden walkway planks.",
      "Never strip slab props earlier than 14-21 days without engineer verification."
    ],
    inspectionChecksHi: [
      "स्लैब की मोटाई की नाप (न्यूनतम 5 इंच / 125mm-150mm)।",
      "इलेक्ट्रिकल पाइपों के जोड़ टेप से पूरी तरह सील हैं या नहीं।"
    ],
    inspectionChecksEn: [
      "Thickness gauge check during pour (standard min 125mm/150mm).",
      "Taped joints on all fan boxes to prevent slurry intrusion."
    ]
  },
  {
    id: "stage-6",
    stageNumber: 6,
    titleHi: "06. ईंट / AAC ब्लॉक चिनाई (Brickwork & AAC Block Masonry)",
    titleEn: "06. Brickwork & AAC Block Wall Construction",
    shortDescHi: "9 इंच बाहरी और 4.5 इंच आंतरिक दीवारें, लिंटेल बीम, सिल बीम और आरसीसी बैंड्स।",
    shortDescEn: "9-inch exterior and 4.5-inch partition walls, lintel beam casting, sill bands, and curing.",
    durationEstimate: "15-25 दिन (Days)",
    isCodes: ["IS 2212 (Brickwork Code)", "IS 2185 (Concrete & AAC Blocks)", "IS 1905 (Masonry Design)"],
    keyMaterials: ["लाल ईंटें (Class 1) या AAC ब्लॉक", "सीमेंट 1:4 या 1:6", "AAC ब्लॉक जॉइंटिंग एडहेसिव", "लिंटेल सरिया"],
    curingRequirement: "लाल ईंटों की चिनाई को 7-10 दिन तक दिन में 2-3 बार तराई करें",
    detailsHi: [
      "ईंटों की भिगोई (Soaking): लाल ईंटों को चिनाई से 2 घंटे पहले पानी में डुबोकर रखें ताकि वे मसाले का पानी न सोखें। (AAC ब्लॉक को भिगोने की जरूरत नहीं होती)।",
      "चिनाई का तरीका (English Bond): 1:6 सीमेंट-रेत मसाले से 9 इंच दीवार और 1:4 मसाले से 4.5 इंच दीवार बनाएं। हर 3 फीट पर 2 सरिया (Pattis) डालें।",
      "लिंटेल और सिल बीम (Lintel & Sill Band): खिड़की-दरवाजों के ऊपर लिंटेल बीम और खिड़की के नीचे 3 इंच का आरसीसी सिल बैंड जरूर दें ताकि कोनों पर दरारें (Diagonal cracks) न आएं।",
      "साहुल और धागा: हर 2 रद्दे पर साहुल (Plumb) और लेवल ट्यूब से जांच करें।"
    ],
    detailsEn: [
      "Brick Saturation: Immerse red clay bricks in water tank for 2 hours before laying to prevent drying out mortar.",
      "English Bond Masonry: Lay 9\" walls in 1:6 mortar and 4.5\" partition walls in 1:4 mortar with horizontal wire mesh reinforcement.",
      "Sill & Lintel Bands: Cast continuous RCC sill bands under window openings and lintel beams above doors to stop corner cracks.",
      "Plumb & Alignment: Constantly check vertical line and horizontal level with water tube."
    ],
    dosHi: [
      "एक दिन में 1.5 मीटर (लगभग 5 फीट) से ज्यादा ऊंची चिनाई न करें।",
      "कॉलम और दीवार के जोड़ पर लोहे की जाली (Chicken Mesh) लगाने के लिए खांचे (Hacking) बनाएं।"
    ],
    dosEn: [
      "Limit daily wall lift height to 1.5 meters to prevent sagging and mortar deformation.",
      "Hack column concrete surfaces (min 300 hacks/m²) and fix chicken wire mesh at column-masonry junctions."
    ],
    dontsHi: [
      "सूखी ईंटों की चिनाई कभी न करें।",
      "मसाले के जोड़ (Mortar joints) 12mm से ज्यादा मोटे न रखें।"
    ],
    dontsEn: [
      "Never lay dry, dusty clay bricks directly onto mortar.",
      "Never exceed 10-12mm mortar bed thickness."
    ],
    inspectionChecksHi: [
      "मसाले की मोटाई 10mm-12mm के बीच।",
      "दरवाजों-खिड़कियों के फ्रेम (चौखट) का सीधा साहुल।"
    ],
    inspectionChecksEn: [
      "Mortar joint thickness consistency (10-12mm).",
      "Door and window frame plumbness."
    ]
  },
  {
    id: "stage-7",
    stageNumber: 7,
    titleHi: "07. इलेक्ट्रिकल और प्लंबिंग कंसील्ड फिटिंग्स (Electrical & Plumbing Rough-in)",
    titleEn: "07. Concealed Electrical Conduits & Sanitary Plumbing",
    shortDescHi: "दीवारों में झिरी काटना, PVC कंड्यूट पाइप, CPVC/UPVC पानी की लाइनें और ड्रेनेज टेस्टिंग।",
    shortDescEn: "Wall wall chasing, heavy PVC conduits, CPVC hot/cold water piping, SWR drainage, and pressure tests.",
    durationEstimate: "10-15 दिन (Days)",
    isCodes: ["IS 732 (Electrical Wiring)", "IS 2065 (Water Supply in Buildings)", "NBC 2016 Part 9"],
    keyMaterials: ["CPVC पाइप (SDR 11)", "UPVC / SWR पाइप (4\" व 3\")", "FRLS ग्रेड कॉपर वायर", "PVC मॉड्यूलर कंसील्ड बॉक्स", "प्रेशर टेस्टिंग पंप"],
    detailsHi: [
      "झिरी कटिंग (Wall Chasing): ग्राइंडर कटर मशीन से सीधी झिरी काटें। हथौड़े से दीवार को अत्यधिक न तोड़ें।",
      "इलेक्ट्रिकल पाइपिंग: हैवी ड्यूटी PVC कंड्यूट पाइप लगाएं और मॉड्यूलर मेटल बॉक्स को वाटर लेवल पर सेट करें। FRLS (Flame Retardant Low Smoke) तार का प्रयोग करें।",
      "प्लंबिंग पाइप्स: पीने के पानी के लिए CPVC (ब्रास फिटिंग्स के साथ) और ड्रेनेज के लिए रिंग-फिट SWR पाइप 1:40 ढलान पर लगाएं।",
      "हाइड्रोलिक प्रेशर टेस्ट (Pressure Testing): प्लास्टर से पहले पानी की सभी पाइपलाइनों में 7-10 kg/cm² प्रेशर पर 24 घंटे पानी रखकर लीकेज चेक करें।"
    ],
    detailsEn: [
      "Precision Wall Chasing: Use automated grooving wall-chasers to prevent structural masonry vibration.",
      "Electrical Rough-in: Embed heavy PVC conduits with metal modular junction boxes leveled with laser lines.",
      "Plumbing Piping: Run SDR-11 CPVC lines for pressurized water and UPVC SWR pipes with 1:40 minimum gravity gradient.",
      "Hydraulic Pressure Test: Pressurize complete water piping grid to 7-10 bar for 24 hours prior to plastering."
    ],
    dosHi: [
      "प्लास्टर करने से पहले पाइपों का प्रेशर टेस्ट 100% पूरा करें।",
      "बिजली के तार और पानी के पाइप को अलग-अलग दूरी पर रखें।"
    ],
    dosEn: [
      "Mandatory 24-hour hydraulic pressure test before concealing lines.",
      "Maintain minimum 150mm distance between electrical conduits and plumbing lines."
    ],
    dontsHi: [
      "कॉलम और बीम के कंक्रीट को झिरी काटकर कमजोर न करें।",
      "सस्ते बिना ISI मार्क वाले पाइप और वायर न लगाएं।"
    ],
    dontsEn: [
      "Never chisel into structural concrete columns and load-bearing beam faces.",
      "Do not compromise on non-ISI certified wiring or thin-walled drainage pipes."
    ],
    inspectionChecksHi: [
      "प्रेशर गेज पर सुई का न गिरना (No drop in water pressure).",
      "स्विच बोर्ड्स का जमीन से मानक स्तर (4 फीट और 1.5 फीट)।"
    ],
    inspectionChecksEn: [
      "Zero pressure drop over 24-hour hold duration.",
      "Standard switch board elevation check (1200mm from finished floor level)."
    ]
  },
  {
    id: "stage-8",
    stageNumber: 8,
    titleHi: "08. प्लास्टरिंग और वाटरप्रूफिंग (Plastering & Waterproofing)",
    titleEn: "08. Internal & External Plastering & Waterproofing",
    shortDescHi: "चिकन मेश जाली लगाना, 12mm आंतरिक प्लास्टर (1:6) व 20mm बाहरी सैंड-फेस प्लास्टर, बाथरूम वाटरप्रूफिंग।",
    shortDescEn: "Chicken wire mesh over joints, 12mm internal plaster (1:6), 20mm external 2-coat plaster, and bathroom elastomeric waterproofing.",
    durationEstimate: "15-20 दिन (Days)",
    isCodes: ["IS 1661 (Plastering Code)", "IS 3067 (Waterproofing General Practice)"],
    keyMaterials: ["PPC सीमेंट या प्लास्टर सैंड (M-Sand Fine)", "चिकन वायर मेश (GI Mesh)", "वाटरप्रूफिंग लिक्विड (Dr. Fixit Pidiproof / Fosroc)", "2K पॉलीमर वाटरप्रूफिंग कोटिंग"],
    curingRequirement: "प्लास्टर की न्यूनतम 10-14 दिन लगातार तराई (दिन में 3 बार)",
    detailsHi: [
      "चिकन मेश (Chicken Mesh): जहां भी कॉलम/बीम और ईंट की दीवार मिलती है, वहां 6 से 8 इंच चौड़ी लोहे की जाली कीलों से ठोकें ताकि भविष्य में जोड़ पर दरार न आए।",
      "आंतरिक प्लास्टर (12mm): 1:6 या 1:5 सीमेंट-रेत के मसाले से फंटी (Straight edge) लगाकर समतल प्लास्टर करें। छत पर 6mm 1:4 का प्लास्टर करें।",
      "बाहरी प्लास्टर (20mm): दो परतों में - 12mm बेस कोट (वाटरप्रूफिंग केमिकल के साथ) और 8mm फिनिशिंग कोट (स्पंज या सैंड फेस)।",
      "बाथरूम व छत वाटरप्रूफिंग: बाथरूम के फर्श और 3 फीट ऊंची दीवारों पर 2-कोट इलास्टोमेरिक पॉलीमर वाटरप्रूफिंग (जैसे Dr. Fixit Fastflex) लगाएं और 48 घंटे पानी भरकर पॉन्डिंग टेस्ट करें।"
    ],
    detailsEn: [
      "GI Wire Mesh Installation: Fasten 200mm wide GI chicken wire mesh across all concrete-masonry junction interfaces.",
      "Internal Plaster (12mm): Apply 1:5/1:6 cement mortar with aluminum straight edge to ensure true vertical planes. 6mm on ceiling.",
      "External Dual Plaster (20mm): 12mm base coat with integral waterproofer followed by 8mm sand-faced sponge coat.",
      "Wet Area Waterproofing: Apply 2 coats of elastomeric polymer cementitious membrane over toilet sunken slabs and terrace with 48-hr flood ponding test."
    ],
    dosHi: [
      "प्लास्टर करने से 24 घंटे पहले और प्लास्टर के तुरंत पहले दीवार को खूब पानी से गीला करें।",
      "बाथरूम के पाइप जोड़ों के चारों ओर नॉन-श्रिंक ग्रूट (Non-shrink grout) भरें।"
    ],
    dosEn: [
      "Thoroughly saturate brick masonry before applying cement slurry spatter-dash coat.",
      "Pack all plumbing pipe penetrations with polymer-modified non-shrink grout."
    ],
    dontsHi: [
      "बिना छाने हुए मोटे कंकड़ वाले रेत का इस्तेमाल प्लास्टर में न करें।",
      "धूप और तेज हवा में प्लास्टर को बिना तराई के सूखने न दें।"
    ],
    dontsEn: [
      "Never use unsieved sand with organic debris or clay balls.",
      "Never let fresh plaster dry rapidly in direct wind/sun without wet curing."
    ],
    inspectionChecksHi: [
      "एल्युमिनियम फंटी से दीवार की समतलता (Diagonal straight edge check).",
      "बाथरूम में 48 घंटे पानी भरने पर नीचे सीलन का न होना।"
    ],
    inspectionChecksEn: [
      "Surface flatness check with 3-meter aluminum straight edge (max 3mm tolerance).",
      "48-hour toilet slab ponding test confirming zero underside seepage."
    ]
  },
  {
    id: "stage-9",
    stageNumber: 9,
    titleHi: "09. फ्लोरिंग, टाइल्स और ग्रेनाइट (Flooring, Tiling & Granite)",
    titleEn: "09. Floor Tiles, Wall Dados & Granite Countertops",
    shortDescHi: "विट्रिफाइड टाइल्स (GVT/PGVT), 2mm स्पेसर, एपॉक्सी ग्राउट, किचन ग्रेनाइट प्लेटफॉर्म और विंडो मोल्डिंग।",
    shortDescEn: "Vitrified tiles (GVT/PGVT), 2mm tile spacers, epoxy grouting, kitchen granite counters, and window frame jambs.",
    durationEstimate: "15-20 दिन (Days)",
    isCodes: ["IS 13630 (Ceramic Tiles Specification)", "IS 1443 (Tiling Practice)"],
    keyMaterials: ["GVT / PGVT विट्रिफाइड टाइल्स (2x4 ft / 4x6 ft)", "टाइल एडहेसिव (Type 2)", "2mm/3mm टाइल स्पेसर व लेवेलर", "एपॉक्सी ग्राउट (Epoxy Grout)", "प्रीमियम ग्रेनाइट स्लैब"],
    detailsHi: [
      "फ्लोर बेस तैयारी: फर्श पर 1:4 का सूखा मसाला (Mortar bed) या टाइल एडहेसिव बिछाएं। टाइल लगाने से पहले स्लोप (ढलान) चेक करें।",
      "टाइल स्पेसर और लेवेलर: टाइल्स के बीच 2mm से 3mm का स्पेसर छोड़ें ताकि तापमान बदलने पर टाइल्स फूलकर (Tile debonding/pop-up) न टूटे। टाइल क्लिप्स से एक समान लेवल बनाएं।",
      "एपॉक्सी ग्राउटिंग: बाथरूम और किचन में साधारण सीमेंट ग्राउट की जगह वॉटरप्रूफ और दाग-मुक्त एपॉक्सी ग्राउट भरें।",
      "किचन प्लेटफॉर्म और सीढ़ियां: 18-20mm मोल्डेड ग्रेनाइट को मजबूत बेस पर लगाएं और सिंक का अंडर-माउंट कटआउट वॉटरप्रूफ सीलेंट से सील करें।"
    ],
    detailsEn: [
      "Subfloor Bed Preparation: Lay 1:4 semi-dry screed bedding or high-polymer Type 2 tile adhesive. Maintain 1:100 slope towards drains.",
      "Spacers & Leveling Clips: Maintain 2-3mm expansion joints with spacers to prevent thermal buckling and uneven tile lippage.",
      "Epoxy Grout Application: Fill joints in wet zones with stain-resistant, anti-fungal epoxy grout.",
      "Granite Countertops: Install 18-20mm edge-profiled granite on reinforced brackets with silicone-sealed undermount sinks."
    ],
    dosHi: [
      "बड़ी टाइल्स (2x4 या 4x6 फीट) के लिए हमेशा टाइल एडहेसिव (जैसे Roff/Laticrete) का इस्तेमाल करें।",
      "बाथरूम में फिसलन रोकने के लिए एंटी-स्किड (Anti-skid matt finish) टाइल लगाएं।"
    ],
    dosEn: [
      "Use polymer-fortified tile adhesive for large vitrified slabs (600x1200mm+).",
      "Select R10/R11 rated anti-skid floor tiles for bathrooms and balconies."
    ],
    dontsHi: [
      "बड़ी विट्रिफाइड टाइल्स को बिना स्पेसर के सटाकर (Paper joint) कभी न लगाएं।",
      "टाइल्स के नीचे खाली जगह (Hollow sound) न रहने दें।"
    ],
    dontsEn: [
      "Never install large-format vitrified tiles without expansion joint spacers.",
      "Ensure 100% adhesive back-buttering to avoid hollow hollow sound under foot."
    ],
    inspectionChecksHi: [
      "लकड़ी के हैंडल से थपथपाकर हलो साउंड (Hollow sound) चेक।",
      "बाथरूम के ड्रेन की ओर पानी का तेज बहाव।"
    ],
    inspectionChecksEn: [
      "Acoustic coin/tapping check for hollow sub-tile voids.",
      "Water drainage flow test ensuring zero puddle stagnation."
    ]
  },
  {
    id: "stage-10",
    stageNumber: 10,
    titleHi: "10. पेंटिंग, फॉल सीलिंग और अंतिम फिनिशिंग (Painting, Ceiling & Handover)",
    titleEn: "10. Wall Putty, Primer, Emulsion Paint, False Ceiling & Handover",
    shortDescHi: "2-कोट वॉल पुट्टी, 1-कोट प्राइमर, 2-कोट प्रीमियम इमल्शन पेंट, POP/जिप्सम सीलिंग, सेनेटरी और इलेक्ट्रिकल फाइनल फिटिंग्स।",
    shortDescEn: "2 coats white cement putty, primer, 2 coats washable luxury emulsion, gypsum ceiling, switchboards, and deep clean handover.",
    durationEstimate: "20-30 दिन (Days)",
    isCodes: ["IS 5410 (Cement Paint)", "IS 15489 (Decorative Paints)", "IS 2065"],
    keyMaterials: ["व्हाइट सीमेंट बेस्ड वॉल पुट्टी", "एक्रेलिक इंटीरियर/एक्सटीरियर प्राइमर", "वॉशेबल रॉयल/लक्जरी इमल्शन", "जिप्सम बोर्ड और GI चैनल", "LED COB लाइट्स और फैन"],
    detailsHi: [
      "पुट्टी तैयारी: प्लास्टर पूरी तरह सूखने (न्यूनतम 28 दिन) के बाद 2 कोट वॉल पुट्टी लगाएं। 150/220 नंबर सैंडपेपर से चिकनी घिसाई करें।",
      "प्राइमर कोट: 1 कोट एक्रेलिक प्राइमर लगाएं ताकि पेंट की पकड़ मजबूत हो और चमक एक समान आए।",
      "इंटीरियर व एक्सटीरियर पेंट: अंदर 2 कोट रॉयल/लक्जरी सिल्क इमल्शन और बाहर एंटी-फंगल सिलिकॉन/पॉलीयुरेथेन एक्सटीरियर पेंट लगाएं।",
      "जिप्सम फॉल सीलिंग: GI फ्रेमिंग पर 12.5mm सेंट गोबेन जिप्सम बोर्ड स्क्रू से कसें, जोड़ों पर पेपर टेप और जॉइंटिंग कंपाउंड भरें।",
      "फाइनल इलेक्ट्रिकल व सेनेटरी: मॉड्यूलर स्विच, एमसीबी, ग्लास पार्टीशन, प्रीमियम नल व शावर फिटिंग्स और संपूर्ण साइट की डीप क्लीनिंग।"
    ],
    detailsEn: [
      "Putty & Sanding: Ensure plaster moisture < 10%. Apply 2 coats of polymer white putty, polished with 180/220 grit sanding discs.",
      "Penetrating Primer: Apply 1 coat acrylic primer to seal pores and unify porosity.",
      "Luxury Emulsions: Apply 2 coats of high-scrub-resistant interior paint and weatherproof exterior elastomeric silicone coating.",
      "Gypsum False Ceiling: Mount 12.5mm moisture-resistant boards on GI framework with recessed warm LED lighting.",
      "Sanitary & Electrical Trims: Install fixtures, faucets, sanitaryware, and conduct full operational commissioning."
    ],
    dosHi: [
      "पुट्टी लगाने से पहले प्लास्टर की नमी (Moisture meter test) 10% से कम हो।",
      "एक्सटीरियर में डस्ट-प्रूफ और वेदर-शील्ड पेंट का इस्तेमाल करें।"
    ],
    dosEn: [
      "Confirm wall moisture level is below 10% before applying putty coats.",
      "Apply high-solar-reflective coating or weather-guard paint on exterior surfaces."
    ],
    dontsHi: [
      "गीली या तराई के तुरंत बाद वाली दीवार पर पुट्टी कभी न लगाएं (पपड़ी बनेगी)।",
      "पेंट में जरूरत से ज्यादा पानी मिलाकर कवरेज न बढ़ाएं।"
    ],
    dontsEn: [
      "Never apply wall putty over damp unseasoned walls to prevent flaking and peeling.",
      "Never over-dilute premium paints beyond manufacturer ratios."
    ],
    inspectionChecksHi: [
      "तिरछी रोशनी (Raking light) में दीवार पर कोई ब्रश या रोलर के निशान न होना।",
      "सभी नल, स्विच और अर्थिंग का सही काम करना।"
    ],
    inspectionChecksEn: [
      "Raking light inspection for streak-free, flawless wall surface finish.",
      "Complete electrical trip test and sanitary drain functional run."
    ]
  }
];

export const MODERN_TECHNOLOGIES: ModernTech[] = [
  {
    id: "tech-1",
    titleHi: "3D कंक्रीट प्रिंटिंग (3D Concrete Printing)",
    titleEn: "3D Concrete Construction Printing (3DCP)",
    taglineHi: "रोबोटिक आर्म द्वारा बिना शटरिंग के कुछ ही दिनों में पूरा मकान तैयार करना।",
    taglineEn: "Automated robotic nozzle extruding special micro-concrete layer-by-layer without formwork.",
    category: "automation",
    yearIntroduced: "2024-2026",
    efficiencyGain: "70% समय की बचत (Time Reduction)",
    costImpact: "25-35% श्रम और शटरिंग लागत में कमी",
    descriptionHi: "3D कंक्रीट प्रिंटिंग निर्माण क्षेत्र की सबसे क्रांतिकारी तकनीक है। इसमें एक कंप्यूटर नियंत्रित रोबोटिक गेंट्री या आर्म विशेष रूप से तैयार त्वरित-जमने वाले कंक्रीट (Thixotropic micro-concrete) को 3D CAD मॉडल के अनुसार परत-दर-परत बिछाता है। इसमें किसी भी शटरिंग की आवश्यकता नहीं होती और 1000 वर्ग फीट का घर मात्र 3-5 दिनों में खड़ा किया जा सकता है।",
    descriptionEn: "3D Concrete Printing utilizes multi-axis robotic gantry systems extruding rapid-setting geopolymer/mortar mixes directly from CAD designs. Eliminating conventional formwork completely, full structural walls with integrated conduit cavities can be printed in days.",
    keyBenefitsHi: [
      "शटरिंग (Formwork) और लकड़ी की बर्बादी शून्य।",
      "जटिल व घुमावदार (Curved/Organic) आर्किटेक्चरल डिजाइन आसानी से संभव।",
      "मानवीय गलतियों और लेबर पर निर्भरता में 80% कमी।",
      "दीवारों के अंदर पहले से ही इंसुलेशन और पाइपिंग के रास्ते तैयार।"
    ],
    keyBenefitsEn: [
      "Zero formwork timber waste and rapid site erection.",
      "Enables complex freeform curved architectural geometries without extra cost.",
      "Over 80% reduction in manual labor dependencies.",
      "Integrated hollow channels for thermal insulation and electrical services."
    ],
    realWorldExample: "IIT Madras और L&T द्वारा भारत का पहला 3D प्रिंटेड पोस्ट ऑफिस (बेंगलुरु) और डिफेन्स शेल्टर्स मात्र 43 दिनों में बनाए गए।",
    pros: ["अल्ट्रा-फास्ट स्पीड", "सटीक गुणवत्ता", "कम मलबा व वेस्टेज"],
    cons: ["शुरुआती मशीनरी की लागत अधिक", "विशेषज्ञ ऑपरेटर की आवश्यकता", "मल्टी-स्टोरी के लिए क्रेन सेटअप"]
  },
  {
    id: "tech-2",
    titleHi: "सेल्फ-हीलिंग बायो-कंक्रीट (Self-Healing Bio Concrete)",
    titleEn: "Self-Healing Bio-Concrete (Bacterial Concrete)",
    taglineHi: "बैक्टीरिया युक्त कंक्रीट जो अपनी दरारें खुद पानी मिलते ही भर लेता है।",
    taglineEn: "Concrete embedded with dormant bacterial spores (Bacillus) that precipitate limestone to seal cracks automatically.",
    category: "materials",
    yearIntroduced: "2025-2026",
    efficiencyGain: "स्ट्रक्चरल उम्र में 200% की वृद्धि (100+ Years)",
    costImpact: "रखरखाव और मरम्मत खर्च में 90% की कमी",
    descriptionHi: "जब कंक्रीट में सूक्ष्म दरारें (Micro-cracks) आती हैं, तो नमी और पानी अंदर जाकर सरिये को जंग लगाते हैं। सेल्फ-हीलिंग कंक्रीट में बैसिलस बैक्टीरिया और कैल्शियम न्यूट्रिएंट्स के स्पोर्स मिलाए जाते हैं। जैसे ही पानी दरार में प्रवेश करता है, बैक्टीरिया सक्रिय होकर चूना पत्थर (CaCO3 / Limestone) बना देते हैं और 0.8mm तक की दरारें 2-3 हफ्तों में अपने आप सील हो जाती हैं।",
    descriptionEn: "Infused with resilient endospore bacteria and nutrient clay pellets, this concrete remains dormant for centuries until water ingress activates bacterial calcification, sealing micro-fissures up to 0.8mm wide with crystalline limestone.",
    keyBenefitsHi: [
      "सरिये (Rebar) में जंग लगना पूरी तरह बंद।",
      "पुलों, बेसमेंट, पानी की टंकियों और तटीय इलाकों के लिए वरदान।",
      "कार्बन फुटप्रिंट में भारी कमी क्योंकि री-प्लास्टरिंग की जरूरत नहीं।"
    ],
    keyBenefitsEn: [
      "Completely prevents rebar corrosion in bridges, tunnels, and marine structures.",
      "Eliminates repetitive injection grouting and waterproofing repairs.",
      "Significantly enhances infrastructure lifespan up to 100+ years."
    ],
    realWorldExample: "नीदरलैंड्स और जापानी इंफ्रास्ट्रक्चर टनल एवं तटीय समुद्री रिटेनिंग वॉल्स में व्यापक उपयोग।",
    pros: ["स्वयं मरम्मत क्षमता", "वाटरप्रूफ सुरक्षा", "लंबी उम्र"],
    cons: ["सामान्य कंक्रीट से 15-20% प्रीमियम कीमत", "बाजार में अभी सीमित ब्रांड्स"]
  },
  {
    id: "tech-3",
    titleHi: "प्रीकास्ट एवं मॉड्यूलर पॉड कंस्ट्रक्शन (Precast Modular Pods)",
    titleEn: "Precast Concrete & Modular Volumetric Construction",
    taglineHi: "फैक्ट्री में बने पूरे कमरे, बाथरूम पॉड और दीवारें, साइट पर केवल क्रैन से असेंबल।",
    taglineEn: "Factory-precision 3D volumetric room and bathroom pods transported to site and craned into position in hours.",
    category: "sustainability",
    yearIntroduced: "2025",
    efficiencyGain: "60% फास्ट प्रोजेक्ट डिलीवरी",
    costImpact: "सामग्री बर्बादी 0% और सटीक बजट नियंत्रण",
    descriptionHi: "पारंपरिक निर्माण की जगह बीम, कॉलम, स्लैब और यहाँ तक कि पूरे बने-बनाए बाथरूम (Bathroom Pods) अत्याधुनिक ऑटोमेटेड फैक्ट्री में सख्त गुणवत्ता नियंत्रण में ढाले जाते हैं। साइट पर फाउंडेशन तैयार होने के बाद क्रेन की मदद से इन ब्लॉक्स को लेगो ब्लॉक्स की तरह आपस में जोड़ दिया जाता है।",
    descriptionEn: "Volumetric precast technology shifts 80% of construction activities to high-precision manufacturing plants. Modules with integrated electrical, tile, and sanitary fittings are bolted on-site in hours.",
    keyBenefitsHi: [
      "मौसम या बारिश का काम पर कोई असर नहीं।",
      "कंक्रीट की क्यूब स्ट्रेंथ 100% लैबोरेट्री स्तर की।",
      "शहरों में धूल, प्रदूषण और शोर से 90% राहत।"
    ],
    keyBenefitsEn: [
      "Weather-independent year-round factory manufacturing.",
      "Unmatched concrete strength and surface finish.",
      "Drastic reduction in site dust, traffic blockage, and noise."
    ],
    realWorldExample: "दिल्ली-एनसीआर, बेंगलुरु और मुंबई में 20+ मंजिला रिहायशी टावर्स मात्र 6-9 महीनों में डिलीवर हो रहे हैं।",
    pros: ["फिनिशिंग की उच्च गुणवत्ता", "तेज निर्माण", "पर्यावरण अनुकूल"],
    cons: ["भारी क्रेन और चौड़ी सड़क की आवश्यकता", "परिवहन दूरी की सीमा"]
  },
  {
    id: "tech-4",
    titleHi: "6D BIM और डिजिटल ट्विन (6D BIM & Digital Twin)",
    titleEn: "6D Building Information Modeling (BIM) & Digital Twins",
    taglineHi: "AI और 3D मॉडल से निर्माण से पहले ही हर पाइप, बीम और खर्च का वास्तविक सिमुलेशन।",
    taglineEn: "Intelligent digital modeling integrating 3D geometry, time (4D), cost (5D), and lifecycle sustainability (6D).",
    category: "digital",
    yearIntroduced: "2025-2026",
    efficiencyGain: "क्लैश और साइट गलतियों में 98% कमी",
    costImpact: "15-20% अप्रत्याशित खर्च (Cost Overrun) की बचत",
    descriptionHi: "6D BIM तकनीक में आर्किटेक्चर, स्ट्रक्चर, प्लंबिंग, बिजली और एसी डक्ट्स का एक संपूर्ण डिजिटल 3D मॉडल बनाया जाता है। सॉफ्टवेयर निर्माण शुरू होने से पहले ही बता देता है कि कौन सा पाइप किस बीम से टकरा रहा है (Clash Detection), किस दिन कितना सीमेंट लगेगा, और इमारत की बिजली खपत कितनी होगी।",
    descriptionEn: "6D BIM couples smart sensors and parametric modeling to simulate the entire lifecycle of a building. It flags structural-MEP clashes before pouring concrete and tracks real-time carbon metrics.",
    keyBenefitsHi: [
      "दीवारें या स्लैब तोड़ने (Rework) की नौबत शून्य।",
      "सामग्री और बजट का दिन-वार सटीक पूर्वानुमान।",
      "भविष्य में मेंटेनेंस के लिए पूरे पाइप और वायर का डिजिटल एक्स-रे उपलब्ध।"
    ],
    keyBenefitsEn: [
      "Zero on-site rework due to automated clash resolution.",
      "Exact bill of quantities (BOQ) with zero material over-ordering.",
      "As-built digital record for lifelong facility management."
    ],
    realWorldExample: "भारत के सभी नए अंतरराष्ट्रीय हवाई अड्डे, बुलेट ट्रेन स्टेशन और स्मार्ट सिटीज में 6D BIM अनिवार्य।",
    pros: ["त्रुटिहीन प्लानिंग", "पारदर्शिता", "स्मार्ट मैनेजमेंट"],
    cons: ["BIM सॉफ्टवेयर व लाइसेंस का खर्च", "प्रशिक्षित इंजीनियरों की जरूरत"]
  },
  {
    id: "tech-5",
    titleHi: "अल्ट्रा-हाई परफॉरमेंस कंक्रीट - UHPC (Ultra-High Performance Concrete)",
    titleEn: "Ultra-High Performance Concrete (UHPC)",
    taglineHi: "स्टील जैसी मजबूती वाला कंक्रीट (150-200 MPa कंप्रेसिव स्ट्रेंथ)।",
    taglineEn: "Densely packed micro-particle concrete with steel fibers achieving 150-200 MPa compressive strength.",
    category: "materials",
    yearIntroduced: "2025",
    efficiencyGain: "कॉलम का आकार 50% पतला, ज्यादा कार्पेट एरिया",
    costImpact: "फाउंडेशन पर वजन कम, लंबी अवधि में भारी बचत",
    descriptionHi: "साधारण कंक्रीट (M20/M25) की मजबूती 20-25 MPa होती है, जबकि UHPC में माइक्रो सिलिका, स्टील फाइबर्स और सुपरप्लास्टिसाइजर का मिश्रण करके 150 से 200 MPa की अविश्वसनीय ताकत हासिल की जाती है। इससे बहुत पतले कॉलम और लंबे स्पैन वाले बीम बिना बीच के खंभे के बनाए जा सकते हैं।",
    descriptionEn: "Formulated without coarse aggregates and reinforced with high-strength micro steel fibers, UHPC provides extreme impermeability and ductility, allowing slender structural profiles.",
    keyBenefitsHi: [
      "पानी, नमक और केमिकल का कंक्रीट पर शून्य असर।",
      "इमारत में कम कॉलम होने से खुला (Spacious) स्पेस।",
      "पुलों और गगनचुंबी इमारतों के लिए सर्वोत्तम।"
    ],
    keyBenefitsEn: [
      "Extreme resistance to chlorides, carbonation, and freeze-thaw cycles.",
      "Allows ultra-slim architectural columns freeing up valuable floor space.",
      "Eliminates conventional rebar congestion in critical joints."
    ],
    realWorldExample: "हाई-स्पीड रेल वायाडक्ट्स और लक्जरी स्काईस्क्रैपर्स के ग्राउंड ट्रांसफर गर्डर्स।",
    pros: ["सर्वोच्च मजबूती", "जलरोधक घनत्व", "आधुनिक वास्तुकला"],
    cons: ["कच्चे माल की विशेष मिक्सिंग", "सख्त क्योरिंग प्रोटोकॉल"]
  },
  {
    id: "tech-6",
    titleHi: "ड्रोन साइट सर्विलांस और LiDAR मैपिंग (Drone LiDAR Surveying)",
    titleEn: "Drone Site Surveillance & LiDAR Volumetric Scanning",
    taglineHi: "हवाई लेजर स्कैनिंग से जमीन का 3D सर्वे और रोजमर्रा के काम की AI चेकिंग।",
    taglineEn: "Autonomous drone photogrammetry and LiDAR capturing millimeter-accurate 3D point clouds for progress tracking.",
    category: "digital",
    yearIntroduced: "2025-2026",
    efficiencyGain: "सर्वेक्षण 10 गुना तेज, चोरी व बर्बादी पर 100% लगाम",
    costImpact: "ठेकेदार बिलिंग और सामग्री सत्यापन में पारदर्शिता",
    descriptionHi: "ड्रोन पर लगे हाई-रेसोल्यूशन कैमरे और LiDAR सेंसर कुछ ही मिनटों में पूरे प्लॉट या निर्माणाधीन प्रोजेक्ट का 3D मैप तैयार कर देते हैं। सॉफ्टवेयर साइट पर पड़ी रेत, गिट्टी के ढेरों का वॉल्यूम (Volumetric measurement) स्वतः निकाल लेता है और ड्राइंग से तुलना करके गलतियों को तुरंत पकड़ लेता है।",
    descriptionEn: "LiDAR-equipped autonomous drones conduct daily aerial passes, generating dense point clouds that benchmark physical site progress directly against the central BIM model.",
    keyBenefitsHi: [
      "पहाड़ी या बड़े भूभाग का सर्वे कुछ ही घंटों में।",
      "सामग्री के स्टॉक और चोरी पर सटीक निगरानी।",
      "घर बैठे मोबाइल ऐप पर साइट की वास्तविक 3D स्थिति देखना संभव।"
    ],
    keyBenefitsEn: [
      "Rapid topographic contouring of complex terrain in hours.",
      "Accurate volumetric stockpiling audits for sand, aggregate, and earth.",
      "Remote stakeholder progress inspection in immersive 3D."
    ],
    realWorldExample: "नेशनल हाईवे अथॉरिटी (NHAI) और बड़े रियल एस्टेट डेवलपर्स द्वारा दैनिक ड्रोन ऑडिट।",
    pros: ["सटीक डाटा", "तेज निर्णय", "सुरक्षा निगरानी"],
    cons: ["ड्रोन उड़ान अनुमति (DGCA नियम)", "मौसम पर निर्भरता"]
  },
  {
    id: "tech-7",
    titleHi: "ग्रीन जियोपॉलीमर और कार्बन-नेगेटिव सीमेंट (Geopolymer Green Cement)",
    titleEn: "Carbon-Negative Geopolymer Cement & Slag Mixes",
    taglineHi: "पर्यावरण अनुकूल सीमेंट जो हवा से CO2 सोखता है और 80% कम प्रदूषण करता है।",
    taglineEn: "Zero-clinker cement synthesized from industrial fly-ash and blast furnace slag, cutting carbon emissions by 80%.",
    category: "sustainability",
    yearIntroduced: "2025-2026",
    efficiencyGain: "ग्रीन बिल्डिंग IGBC / LEED प्लेटिनम रेटिंग",
    costImpact: "कच्चे माल की कम लागत से 10-15% किफायती",
    descriptionHi: "पारंपरिक पोर्टलैंड सीमेंट बनाने में भारी मात्रा में कोयला जलता है और कार्बन डाइऑक्साइड निकलती है। जियोपॉलीमर सीमेंट थर्मल पावर प्लांट की फ्लाई ऐश और स्टील प्लांट के स्लैग को केमिकल एक्टिवेटर से जोड़कर बनाया जाता है। यह सामान्य सीमेंट से ज्यादा एसिड-रेसिस्टेंट और आग-प्रतिरोधी होता है।",
    descriptionEn: "Geopolymer technology eliminates carbon-intensive limestone calcination by activating pozzolanic industrial byproducts, delivering superior thermal and sulfate resistance.",
    keyBenefitsHi: [
      "तेजाबी मिट्टी और केमिकल से कंक्रीट कभी खराब नहीं होता।",
      "1000°C तापमान पर भी कंक्रीट सुरक्षित रहता है।",
      "पर्यावरण संरक्षण और कार्बन क्रेडिट की प्राप्ति।"
    ],
    keyBenefitsEn: [
      "Outstanding sulfate, chemical, and sea-water corrosion resistance.",
      "High fire resistance up to 1000°C.",
      "Dramatically lowers project embodied carbon."
    ],
    realWorldExample: "ऑस्ट्रेलियाई हवाई अड्डों के रनवे और भारत के तटीय पोर्ट निर्माण।",
    pros: ["पर्यावरण मित्र", "केमिकल रोधी", "कम गर्मी उत्सर्जन"],
    cons: ["केमिकल हैंडलिंग में सावधानी", "स्थानीय उपलब्धता का विस्तार जारी"]
  },
  {
    id: "tech-8",
    titleHi: "पॉलीयूरिया और क्रिस्टलाइन वाटरप्रूफिंग (Polyurea & Crystalline Waterproofing)",
    titleEn: "Polyurea Spray & Crystalline Waterproofing Membranes",
    taglineHi: "5 सेकंड में सूखने वाली 500% खिंचावदार कोटिंग जो 25 साल तक सीलन रोकती है।",
    taglineEn: "Seamless elastomeric fast-curing spray (sets in 5 seconds) with 500% elongation, creating permanent leak-proof barriers.",
    category: "materials",
    yearIntroduced: "2025",
    efficiencyGain: "1 दिन में 10,000 वर्ग फीट वाटरप्रूफिंग",
    costImpact: "25+ साल तक छत या बेसमेंट लीकेज की कोई समस्या नहीं",
    descriptionHi: "पारंपरिक तारकोल या पेंट 2-3 साल में धूप से चटक जाते हैं। पॉलीयूरिया एक उच्च तकनीक वाला पॉलीमर है जिसे गर्म स्प्रे द्वारा लगाया जाता है। यह 5 सेकंड में सूख जाता है और रबर की तरह 500% खिंच सकता है, जिससे कंक्रीट में दरार आने पर भी पानी नहीं टपकता। क्रिस्टलाइन वाटरप्रूफिंग कंक्रीट के अंदर जाकर पोर्स को क्रिस्टल से हमेशा के लिए बंद कर देती है।",
    descriptionEn: "Pure Polyurea elastomer is applied via high-pressure plural component spray. Curing in seconds, it forms an impermeable jointless monolithic liner immune to UV degradation and root punctures.",
    keyBenefitsHi: [
      "छत, बेसमेंट, स्विमिंग पूल और पॉडियम के लिए 100% अचूक।",
      "धूप (UV rays) और पानी के जमाव से अप्रभावित।",
      "पुराने टपकते मकानों की मरम्मत में बिना तोड़-फोड़ के कारगर।"
    ],
    keyBenefitsEn: [
      "Seamless monolithic membrane for terraces, podiums, and basement basements.",
      "Bridges cracks up to 2mm with extreme tensile resilience.",
      "Can be directly tiled or landscaped over without protective screed."
    ],
    realWorldExample: "मेट्रो स्टेशन की छतों, लक्जरी विला टेरेस और अंडरग्राउंड वॉटर टैंकों में मानक।",
    pros: ["अल्ट्रा-फास्ट क्योरिंग", "अति-लचीलापन", "25 साल वारंटी"],
    cons: ["विशेष स्प्रे मशीन की जरूरत", "कुशल तकनीशियन आवश्यक"]
  }
];

export const MATERIALS_GUIDE: MaterialInfo[] = [
  {
    id: "mat-cement",
    nameHi: "सीमेंट (Cement Types & Selection)",
    nameEn: "Cement Grades: OPC 53, OPC 43, PPC & PSC",
    category: "cement",
    standardGrades: ["OPC 53 (IS 12269)", "OPC 43 (IS 8112)", "PPC (IS 1489)", "PSC (IS 455)", "White Cement (IS 8042)"],
    bestUseCasesHi: [
      "OPC 53: कॉलम, बीम, स्लैब और भारी स्ट्रक्चरल कंक्रीट जहां तेजी से ताकत चाहिए।",
      "PPC (Portland Pozzolana): प्लास्टरिंग, ईंट चिनाई, टाइलिंग और तटीय/जमीन के नीचे का काम। कम गर्मी छोड़ता है जिससे दरारें नहीं पड़तीं।",
      "PSC (Portland Slag): सीवेज, मरीन और बेसमेंट वाटरप्रूफ कंक्रीट के लिए सर्वोत्तम।"
    ],
    bestUseCasesEn: [
      "OPC 53: Fast-setting, heavy structural columns, beams, slabs, and multi-story frame components.",
      "PPC: Plastering, masonry, tile bedding, and foundations. Low heat of hydration prevents shrinkage micro-cracks.",
      "PSC: Marine, sewage, underground water tanks, and aggressive chemical environments."
    ],
    qualityTestsHi: [
      { testName: "रंग और रूप टेस्ट (Color Check)", procedure: "बोरी खोलकर देखें कि सीमेंट का रंग एक समान हल्का हरा-भूरा (Greenish Grey) हो।", acceptableStandard: "एक समान रंग, कोई रंग भिन्नता नहीं।" },
      { testName: "हाथ डालने का टेस्ट (Temperature Test)", procedure: "सीमेंट की बोरी में हाथ गहराई तक डालें।", acceptableStandard: "सीमेंट हाथ को ठंडा (Cool sensation) लगना चाहिए, गर्म नहीं।" },
      { testName: "ढेले की जांच (Lump Check)", procedure: "अंगूठे और उंगली के बीच सीमेंट को मसलें।", acceptableStandard: "चिकना पाउडर जैसा लगे। कोई कठोर गांठे या ढेले (Hard lumps) नहीं होने चाहिए।" },
      { testName: "पानी में तैरने का टेस्ट (Float Test)", procedure: "एक चुटकी सीमेंट बाल्टी भर पानी में डालें।", acceptableStandard: "सीमेंट कुछ क्षण पानी पर तैरे और फिर धीरे-धीरे तली में बैठे, तुरंत भारी पत्थर की तरह न गिरे।" },
      { testName: "मैन्युफैक्चरिंग डेट (Date of Bag)", procedure: "बोरी पर छपी निर्माण तारीख (Week/Year) जांचें।", acceptableStandard: "सीमेंट 90 दिन (3 महीने) से पुराना न हो। 3 महीने बाद ताकत 20-30% घट जाती है।" }
    ],
    qualityTestsEn: [
      { testName: "Uniform Color Check", procedure: "Inspect powder under daylight.", acceptableStandard: "Uniform greenish-grey tint throughout." },
      { testName: "Thermal Feel Test", procedure: "Thrust bare hand into cement bag depth.", acceptableStandard: "Should feel distinctly cool to touch." },
      { testName: "Lump & Fineness Test", procedure: "Rub sample between index finger and thumb.", acceptableStandard: "Silky smooth feel with zero hardened gritty lumps." },
      { testName: "Water Buoyancy Test", procedure: "Drop small pinch into water bucket.", acceptableStandard: "Floats briefly before settling uniformly to bottom." },
      { testName: "Manufacturing Age Check", procedure: "Check week/month stamp on packaging.", acceptableStandard: "Must be used within 90 days of factory bagging date." }
    ],
    topBrandsIndia: ["UltraTech", "Ambuja", "ACC", "Shree Cement", "Dalmia", "JK Lakshmi", "Birla Gold"],
    priceRange: "₹340 - ₹430 प्रति 50kg बैग (Per Bag)",
    isStandardCode: "IS 12269, IS 1489, IS 8112"
  },
  {
    id: "mat-steel",
    nameHi: "सरिया / स्टील (TMT Rebar Steel)",
    nameEn: "TMT Steel Rebar (Thermo-Mechanically Treated)",
    category: "steel",
    standardGrades: ["Fe 500D (IS 1786)", "Fe 550D", "Fe 600", "CRS (Corrosion Resistant Steel)"],
    bestUseCasesHi: [
      "Fe 500D: 'D' का मतलब डक्टाइल (Ductile / लचीला)। भूकंपरोधी मकानों, कॉलम, बीम और स्लैब के लिए सबसे सुरक्षित मानक।",
      "Fe 550D: हाई-राइज गगनचुंबी इमारतों और लंबे स्पैन के कमर्शियल प्रोजेक्ट्स के लिए।",
      "CRS TMT: तटीय इलाकों, खारे पानी या दलदली जमीन पर फाउंडेशन के लिए।"
    ],
    bestUseCasesEn: [
      "Fe 500D: High elongation 'D' grade specifically engineered for earthquake-resistant residential & commercial RCC structures.",
      "Fe 550D: High-strength grade for multi-story towers and heavily loaded transfer girders.",
      "CRS Grade: Copper-phosphorus alloyed rebar for coastal, marshy, or chemically aggressive soils."
    ],
    qualityTestsHi: [
      { testName: "ISI व ब्रांड मार्क चेक", procedure: "सरिये की हर 1 मीटर पर ब्रांड का नाम, ग्रेड (Fe 500D), ISI मार्क और 'D' उभरा हुआ देखें।", acceptableStandard: "स्पष्ट एम्बॉस्ड मार्किंग।" },
      { testName: "180° बेंड टेस्ट (Bend Test)", procedure: "सरिये को 180 डिग्री पर U-आकार में मोड़ें।", acceptableStandard: "मुड़े हुए हिस्से पर कोई दरार या चिटकन नहीं आनी चाहिए।" },
      { testName: "वजन प्रति मीटर (Weight per Meter Check)", procedure: "1 मीटर सरिया काटें और वजन तोलें। सूत्र: (D² / 162.2) kg।", acceptableStandard: "IS टॉलरेंस (±3% से ±7%) के अंदर।" },
      { testName: "जंग की जांच (Rust Inspection)", procedure: "सतह देखें।", acceptableStandard: "हल्की पीली धूल (Flash rust) सामान्य है, लेकिन पपड़ीदार काला-भूरा जंग (Flaky rust) अस्वीकार्य है।" }
    ],
    qualityTestsEn: [
      { testName: "Embossing Verification", procedure: "Check factory stamped markings every 1 meter.", acceptableStandard: "Clear brand name, Fe-500D grade, and ISI emblem." },
      { testName: "180-Degree Cold Bend Test", procedure: "Bend rebar cold around a mandrel to 180°.", acceptableStandard: "Zero fracture cracks on outer tension surface." },
      { testName: "Unit Weight Tolerances", procedure: "Weigh exactly 1 meter length (Formula: D²/162.2 kg).", acceptableStandard: "Must comply with standard IS 1786 weight limits." },
      { testName: "Surface Rust Evaluation", procedure: "Rub surface with dry clean cloth.", acceptableStandard: "Superficial orange oxide allowed; pitted flaky scale rejected." }
    ],
    topBrandsIndia: ["Tata Tiscon 550D", "JSW Neosteel", "Jindal Panther", "Sail TMT", "Kamdhenu Nxt", "Rungta Steel", "Electrosteel"],
    priceRange: "₹54,000 - ₹66,000 प्रति मीट्रिक टन (Per MT / Ton)",
    isStandardCode: "IS 1786:2008 (High Strength Deformed Steel Bars)"
  },
  {
    id: "mat-sand",
    nameHi: "रेत एवं एम-सैंड (River Sand vs M-Sand)",
    nameEn: "Sand: Natural River Sand vs Manufactured Sand (M-Sand)",
    category: "sand",
    standardGrades: ["Zone II M-Sand (Concrete)", "Zone IV Plaster Sand (P-Sand)", "Natural River Sand (IS 383)"],
    bestUseCasesHi: [
      "M-Sand (Zone II): कंक्रीट और आरसीसी वर्क के लिए नदी की रेत से बेहतर क्योंकि इसमें मिट्टी/सिल्ट नहीं होता और दानेदार क्यूबिकल शेप होता है।",
      "P-Sand (Plaster Sand): 2.36mm से कम बारीक एम-सैंड, आंतरिक और बाहरी चिकने प्लास्टर के लिए।",
      "नदी की रेत (River Sand): प्लास्टर और चिनाई में पारंपरिक रूप से उपयोगी, लेकिन सिल्ट (मिट्टी) की जांच अनिवार्य है।"
    ],
    bestUseCasesEn: [
      "Manufactured Sand (M-Sand Zone II): Superior to river sand for RCC work due to angular cubical grains and zero organic silt.",
      "Plaster Sand (P-Sand Zone IV): Micro-screened <2.36mm fine sand tailored for smooth wall plastering.",
      "Natural River Sand: Traditional medium for masonry, provided silt content is strictly tested."
    ],
    qualityTestsHi: [
      { testName: "सिल्ट टेस्ट (Silt Content Test)", procedure: "कांच के गिलास में आधा रेत और पानी भरें, 1 चम्मच नमक मिलाकर हिलाएं और 3 घंटे छोड़ें।", acceptableStandard: "ऊपर जमी मिट्टी/सिल्ट की परत 6% से 8% से ज्यादा नहीं होनी चाहिए।" },
      { testName: "हाथ से रगड़ने की जांच", procedure: "गीली रेत को हथेलियों में रगड़ें।", acceptableStandard: "हथेलियों पर मिट्टी का पीला/काला लेप न चिपके।" },
      { testName: "जैविक अशुद्धि टेस्ट", procedure: "रेत को साफ पानी में घोलें।", acceptableStandard: "पानी गंदा या झागदार न हो।" }
    ],
    qualityTestsEn: [
      { testName: "Jar Silt Sedimentation Test", procedure: "Mix sand + water + pinch of salt in jar; settle for 3 hours.", acceptableStandard: "Top silt sediment layer must remain < 6% by volume." },
      { testName: "Palm Cleanliness Rub", procedure: "Rub moist sand between clean palms.", acceptableStandard: "Hands should remain clean with zero muddy staining." },
      { testName: "Organic Matter Check", procedure: "Observe water clarity after settling.", acceptableStandard: "Clear supernatant water with zero floating decay." }
    ],
    topBrandsIndia: ["Robo Silicon", "Tiger M-Sand", "Ambuja Cool Sand", "Certified Local Quarry VSI Sand"],
    priceRange: "M-Sand: ₹35 - ₹55/cft | River Sand: ₹60 - ₹110/cft",
    isStandardCode: "IS 383:2016 (Coarse and Fine Aggregate Specifications)"
  },
  {
    id: "mat-bricks",
    nameHi: "ईंटें एवं एएसी ब्लॉक (Red Bricks vs AAC Blocks)",
    nameEn: "Wall Units: Red Clay Bricks, AAC Blocks & Fly-Ash Bricks",
    category: "bricks",
    standardGrades: ["AAC Blocks (IS 2185-3)", "Class 1 Red Bricks (IS 1077)", "Fly Ash Bricks (IS 12894)"],
    bestUseCasesHi: [
      "AAC ब्लॉक: वजन में 60% हल्के, 3 गुना तेज चिनाई, बेहतरीन थर्मल इंसुलेशन (कमरा 3-5°C ठंडा), और आरसीसी फ्रेम स्ट्रक्चर पर कम लोड।",
      "फ्लाई-ऐश ईंटें: एकदम सीधी और मजबूत, कम सीमेंट प्लास्टर की खपत, पर्यावरण हितैषी।",
      "क्लास 1 लाल ईंटें: पारंपरिक 9 इंच बाहरी दीवारों और लोड बेयरिंग दीवारों के लिए।"
    ],
    bestUseCasesEn: [
      "Autoclaved Aerated Concrete (AAC): 60% lighter, thermal insulation (saves 25% AC bills), acoustic damping, and eliminates heavy slab dead-load.",
      "Fly-Ash Bricks: High dimensional uniformity, sharp edges, low plaster consumption, and zero soil depletion.",
      "Class 1 Red Clay Bricks: Traditional choice for perimeter walls and unreinforced load-bearing structures."
    ],
    qualityTestsHi: [
      { testName: "खनकती आवाज टेस्ट (Ringing Sound Test)", procedure: "दो ईंटों को हाथ में लेकर आपस में टकराएं।", acceptableStandard: "स्पष्ट धातु जैसी खनकती आवाज (Clear metallic ringing sound) आए, भद्दी आवाज नहीं।" },
      { testName: "ड्रॉप टेस्ट (Drop Test)", procedure: "ईंट को 1 मीटर (लगभग 3.5 फीट) की ऊंचाई से समतल जमीन पर गिराएं।", acceptableStandard: "ईंट टूटनी या बिखरनी नहीं चाहिए।" },
      { testName: "पानी सोखने की जांच (Water Absorption)", procedure: "सूखी ईंट को 24 घंटे पानी में डुबोकर रखें।", acceptableStandard: "वजन में 20% से ज्यादा पानी न सोखे।" },
      { testName: "नाखून से खुरचना (Scratch Test)", procedure: "ईंट पर नाखून से खुरचें।", acceptableStandard: "कोई गहरा निशान नहीं पड़ना चाहिए।" }
    ],
    qualityTestsEn: [
      { testName: "Acoustic Ringing Test", procedure: "Strike two bricks firmly against each other.", acceptableStandard: "Clear, resonant metallic bell sound." },
      { testName: "1-Meter Drop Test", procedure: "Drop unit from 1-meter height flat onto hard floor.", acceptableStandard: "Must not fracture, crack or shatter." },
      { testName: "Water Absorption Saturation", procedure: "Submerge oven-dried brick in cold water for 24 hours.", acceptableStandard: "Water uptake must not exceed 20% of dry weight." },
      { testName: "Hardness Scratch Test", procedure: "Attempt to gouge brick face with a steel nail.", acceptableStandard: "Leaves no visible deep impression." }
    ],
    topBrandsIndia: ["Siporex AAC", "Magicrete", "Aerocon", "UltraTech Xtralite", "Biltech", "Ecolite"],
    priceRange: "Red Brick: ₹8-₹12/pc | AAC Block (600x200x150mm): ₹55-₹75/pc",
    isStandardCode: "IS 1077, IS 2185 Part 3"
  }
];

export const VASTU_GUIDELINES: VastuItem[] = [
  {
    roomHi: "मुख्य द्वार (Main Entrance)",
    roomEn: "Main Entrance Door",
    idealDirection: "उत्तर (North) या पूर्व (East) या ईशान कोण (North-East)",
    reasonHi: "सुबह की सकारात्मक सूर्य ऊर्जा और चुंबकीय तरंगों का गृह प्रवेश होता है, जिससे सुख-समृद्धि आती है।",
    reasonEn: "Optimizes morning solar infrared rays and positive geomagnetic flow for ambient vitality.",
    precautionsHi: "मुख्य द्वार के सामने कोई खंभा, पेड़ या सीढ़ी नहीं होनी चाहिए। चौखट अन्य कमरों के दरवाजों से बड़ी हो।",
    precautionsEn: "Avoid physical obstructions (poles/trees) directly facing entrance threshold.",
    score: 95
  },
  {
    roomHi: "रसोई घर (Kitchen)",
    roomEn: "Kitchen (Cooking Area)",
    idealDirection: "आग्नेय कोण (South-East - पूर्व-दक्षिण)",
    reasonHi: "आग्नेय कोण अग्नि तत्व (Fire element) का स्थान है। खाना बनाते समय मुख पूर्व दिशा की ओर होना शुभ माना जाता है।",
    reasonEn: "South-East aligns with the Fire element quadrant. Chef faces East towards morning light.",
    precautionsHi: "रसोई घर पूजा घर या शौचालय के ठीक ऊपर या नीचे नहीं होना चाहिए। सिंक (जल) और गैस चूल्हा (अग्नि) पास न हों।",
    precautionsEn: "Never position kitchen directly over or under toilets; maintain separation between stove and wash sink.",
    score: 90
  },
  {
    roomHi: "मास्टर बेडरूम (Master Bedroom)",
    roomEn: "Master Bedroom",
    idealDirection: "नैऋत्य कोण (South-West - दक्षिण-पश्चिम)",
    reasonHi: "नैऋत्य कोण पृथ्वी तत्व और स्थिरता का प्रतीक है। घर के मुखिया का बेडरूम यहाँ होने से नेतृत्व और शांति मिलती है।",
    reasonEn: "South-West quadrant represents the Earth element, offering grounding stability and sound sleep.",
    precautionsHi: "सोते समय सिर हमेशा दक्षिण (South) या पूर्व (East) की ओर रखें, उत्तर की ओर सिर कभी न रखें।",
    precautionsEn: "Align sleeping posture with head towards South or East; avoid sleeping with head to magnetic North.",
    score: 92
  },
  {
    roomHi: "पूजा घर / ध्यान कक्ष (Pooja Room)",
    roomEn: "Pooja & Meditation Room",
    idealDirection: "ईशान कोण (North-East - उत्तर-पूर्व)",
    reasonHi: "ईशान कोण जल व देव तत्व का केंद्र है। यहाँ सबसे अधिक सात्विक और शांत ऊर्जा का वास होता है।",
    reasonEn: "North-East quadrant radiates the purest cosmic and early morning UV solar rays.",
    precautionsHi: "पूजा घर सीढ़ियों के नीचे या बाथरूम से सटा हुआ कभी न बनाएं।",
    precautionsEn: "Do not build under staircases or adjoining bathroom walls.",
    score: 98
  },
  {
    roomHi: "भूमिगत जल टैंक व बोरवेल (Underground Water Tank & Borewell)",
    roomEn: "Underground Water Sump & Borewell",
    idealDirection: "ईशान कोण (North-East) या उत्तर (North)",
    reasonHi: "जल तत्व की स्वाभाविक दिशा उत्तर और उत्तर-पूर्व है। यहाँ भूमिगत पानी होने से वंश वृद्धि और धन लाभ होता है।",
    reasonEn: "North-East depression aligns with geographical water drainage and positive magnetic flux.",
    precautionsHi: "दक्षिण-पश्चिम (South-West) में कभी भी बोरवेल या अंडरग्राउंड टैंक न खोदें।",
    precautionsEn: "Never excavate underground tanks in South-West, as it destabilizes structural and psychic balance.",
    score: 95
  },
  {
    roomHi: "ओवरहेड वाटर टैंक (Overhead Roof Tank)",
    roomEn: "Overhead Roof Water Tank",
    idealDirection: "नैऋत्य कोण (South-West) या पश्चिम (West)",
    reasonHi: "छत पर सबसे भारी वजन दक्षिण-पश्चिम दिशा में होना चाहिए, जिससे घर में संतुलन बना रहता है।",
    reasonEn: "Elevated dead load in the South-West counterbalances seismic stability and solar radiation shielding.",
    precautionsHi: "उत्तर-पूर्व (North-East) कोने पर कभी भी भारी ओवरहेड टैंक न रखें।",
    precautionsEn: "Never position heavy water load on the North-East roof terrace.",
    score: 88
  },
  {
    roomHi: "सेप्टिक टैंक (Septic Tank)",
    roomEn: "Septic Tank / Sewage Waste Pit",
    idealDirection: "वायव्य कोण (North-West) या पश्चिम (West)",
    reasonHi: "वायव्य कोण वायु तत्व और विसर्जन की दिशा है। यह अशुद्धियों को घर से बाहर निकालने के लिए अनुकूल है।",
    reasonEn: "North-West quadrant aids aerodynamic venting of foul odors away from residential living quarters.",
    precautionsHi: "सेप्टिक टैंक को मुख्य घर की दीवार से कम से कम 2-3 फीट दूर रखें और कभी भी उत्तर-पूर्व में न बनाएं।",
    precautionsEn: "Keep septic tank isolated from main foundation walls and strictly away from North-East zone.",
    score: 85
  }
];

export const SAFETY_CHECKLIST_GROUPS: SafetyChecklistGroup[] = [
  {
    categoryHi: "व्यक्तिगत सुरक्षा उपकरण - PPE (Personal Protective Equipment)",
    categoryEn: "Personal Protective Equipment (PPE) Compliance",
    items: [
      { id: "ppe-1", titleHi: "साइट पर मौजूद सभी व्यक्तियों के लिए ISI मार्क सेफ्टी हेलमेट अनिवार्य।", titleEn: "ISI certified industrial safety helmets for all site personnel.", importance: "critical", isStandard: "IS 2925" },
      { id: "ppe-2", titleHi: "स्टील-टो (Steel-toe) सेफ्टी जूते ताकि कील या भारी वस्तु से पैर सुरक्षित रहें।", titleEn: "Steel-toed anti-puncture protective boots.", importance: "critical", isStandard: "IS 15298" },
      { id: "ppe-3", titleHi: "ऊंचाई पर काम करने वाले श्रमिकों के लिए फुल बॉडी सेफ्टी हार्नेस (Safety Belt) लाइफलाइन से बंधी हो।", titleEn: "Full body harness anchored to certified static lifeline for work >2m height.", importance: "critical", isStandard: "IS 3521" },
      { id: "ppe-4", titleHi: "ग्राइंडिंग, वेल्डिंग और कटिंग के समय सेफ्टी गॉगल्स और फेस शील्ड।", titleEn: "Impact goggles and face shields during cutting and welding.", importance: "high", isStandard: "IS 5983" }
    ]
  },
  {
    categoryHi: "मचान एवं शटरिंग सुरक्षा (Scaffolding & Formwork Safety)",
    categoryEn: "Scaffolding, Formwork & Structural Safety",
    items: [
      { id: "scaf-1", titleHi: "शटरिंग प्रॉप्स (Jacks) को 100% साहुल में सीधा और नीचे मजबूत लकड़ी के बेस प्लेट पर खड़ा करें।", titleEn: "Vertical props seated on timber sole plates with horizontal cross-bracing.", importance: "critical", isStandard: "IS 14687" },
      { id: "scaf-2", titleHi: "स्लैब और बीम शटरिंग हटाने का न्यूनतम समय (Props removal schedule) का कड़ाई से पालन।", titleEn: "Strict adherence to minimum formwork stripping period per IS 456.", importance: "critical", isStandard: "IS 456 Cl. 11.3" },
      { id: "scaf-3", titleHi: "ऊंची मचानों के चारों ओर डबल गार्डरेल (1 मीटर ऊंचाई) और टो-बोर्ड (Toe board)।", titleEn: "Double guardrails (1m height) and toe-boards on all open edges.", importance: "high", isStandard: "IS 4014" }
    ]
  },
  {
    categoryHi: "विद्युत एवं कंक्रीट मिक्सिंग सुरक्षा (Electrical & Machine Safety)",
    categoryEn: "Electrical & Plant Machinery Protocols",
    items: [
      { id: "elec-1", titleHi: "साइट के सभी अस्थायी बिजली कनेक्शनों में ELCB / RCCB (30mA) अर्थ लीकेज ब्रेकर।", titleEn: "Mandatory 30mA RCCB/ELCB tripping breaker on temporary power panels.", importance: "critical", isStandard: "IS 732" },
      { id: "elec-2", titleHi: "कंक्रीट मिक्सर, वाइब्रेटर और लिफ्ट के घूमने वाले पुर्जों पर सेफ्टी गार्ड।", titleEn: "Protective mechanical guards on mixer gears, pulleys, and hoist drums.", importance: "high", isStandard: "IS 13367" },
      { id: "elec-3", titleHi: "साइट पर प्राथमिक चिकित्सा पेटी (First Aid Box) और आपातकालीन डॉक्टर संपर्क नंबर।", titleEn: "Equipped first aid station and emergency medical contact board.", importance: "medium", isStandard: "BOCW Act 1996" }
    ]
  }
];

export const LATEST_NEWS_FEED: NewsItem[] = [
  {
    id: "news-1",
    titleHi: "2026 में ग्रीन बिल्डिंग नॉर्म्स: अब आवासीय मकानों में रेनवाटर हार्वेस्टिंग और सोलर पैनल अनिवार्य",
    titleEn: "2026 Green Building Mandates: Rooftop Solar & Rainwater Harvesting for New Approvals",
    date: "August 2026",
    categoryHi: "सरकारी नियम (Regulations)",
    categoryEn: "Government Policy",
    summaryHi: "शहरी विकास मंत्रालय के नए सर्कुलर के अनुसार 1500 वर्ग फीट से बड़े सभी नए प्लॉटों के नक्शा पास कराने के लिए रूफटॉप सोलर प्रोविजन और रीचार्जेबल रेनवाटर हार्वेस्टिंग पिट अनिवार्य कर दिया गया है।",
    summaryEn: "Ministry of Urban Development mandates dual plumbing lines, rooftop solar grid readiness, and scientific groundwater recharge pits for all plots above 1500 sq.ft.",
    impactHi: "बिजली और पानी के मासिक बिल में 50-70% की स्थायी बचत।",
    impactEn: "Saves up to 60% on domestic municipal utility consumption.",
    source: "National Building Code Regulatory Update"
  },
  {
    id: "news-2",
    titleHi: "स्टील और सीमेंट के मौजूदा भाव का विश्लेषण: मानसून बाद निर्माण की सही रणनीति",
    titleEn: "Steel & Cement Market Index: Strategic Procurement Windows Post-Monsoon",
    date: "August 2026",
    categoryHi: "बाजार दरें (Market Rates)",
    categoryEn: "Market Pricing",
    summaryHi: "TMT Fe500D सरिए के भाव ₹58,000-₹62,000/टन पर स्थिर हैं। बल्क में एडवांस बुकिंग करके और सीधे प्राइमरी उत्पादकों से खरीदकर 5-8% लागत बचाई जा सकती है।",
    summaryEn: "TMT Fe500D rebar holds stable at ₹58,000-₹62,000/MT. Direct secondary mills vs primary OEM purchasing can yield 6-8% volume discounts.",
    impactHi: "1000 वर्ग फीट मकान में लगभग ₹40,000 से ₹65,000 की संभावित बचत।",
    impactEn: "Potential savings of ₹50,000+ per 1000 sq.ft frame construction.",
    source: "Steel & Commodities Construction Index"
  },
  {
    id: "news-3",
    titleHi: "भारत में 3D कंक्रीट प्रिंटेड विला प्रोजेक्ट्स का तेजी से विस्तार",
    titleEn: "Exponential Rise of 3D Concrete Printed Villas in Indian Tier-1 & Tier-2 Cities",
    date: "August 2026",
    categoryHi: "नई तकनीक (Innovation)",
    categoryEn: "Tech Innovation",
    summaryHi: "देश के 10 प्रमुख शहरों में रोबोटिक 3D प्रिंटर से मात्र 7 दिनों में 2BHK विला के ढांचे तैयार किए जा रहे हैं। इसमें सामान्य निर्माण की तुलना में 30% कम कंक्रीट और 0% लकड़ी की शटरिंग लगती है।",
    summaryEn: "Robotic gantry 3D printers are delivering complete 2BHK structural shells in 7 working days with zero timber formwork across 10 major metro zones.",
    impactHi: "तेज पजेशन और अनूठी भूकंपरोधी घुमावदार दीवारें।",
    impactEn: "Swift handover with monolithic seismic load resilience.",
    source: "Civil Tech Daily"
  }
];
