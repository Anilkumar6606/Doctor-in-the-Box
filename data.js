const testData = [
    {
        "sno": 1,
        "name": "Neonatal Screen (Trisomy 21, 18, 13 , X, Y)-5 Markers - FISH",
        "price": 10500,
        "category": "General"
    },
    {
        "sno": 2,
        "name": "17- HYDROXY OH PROGESTERONE",
        "price": 2200,
        "category": "General"
    },
    {
        "sno": 3,
        "name": "17-OH PREGNENALONE",
        "price": 7500,
        "category": "General"
    },
    {
        "sno": 4,
        "name": "24 HOURS URINE COPPER",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 5,
        "name": "24 HOURS URINE CORTISOL",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 6,
        "name": "24 HOURS URINE FOR CALCIUM",
        "price": 350,
        "category": "General"
    },
    {
        "sno": 7,
        "name": "24 HOURS URINE FOR CREATININE",
        "price": 350,
        "category": "General"
    },
    {
        "sno": 8,
        "name": "24 HOURS URINE FOR MAGNESIUM",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 9,
        "name": "24 Hours Urine For Oxalates",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 10,
        "name": "24 HOURS URINE FOR PHOSPHOROUS",
        "price": 350,
        "category": "General"
    },
    {
        "sno": 11,
        "name": "24 HOURS URINE FOR POTASSIUM",
        "price": 360,
        "category": "General"
    },
    {
        "sno": 12,
        "name": "24 HOURS URINE FOR UREA",
        "price": 350,
        "category": "General"
    },
    {
        "sno": 13,
        "name": "24 HOURS URINE FOR URIC ACID",
        "price": 350,
        "category": "General"
    },
    {
        "sno": 14,
        "name": "24 HOURS URINE SODIUM",
        "price": 360,
        "category": "General"
    },
    {
        "sno": 15,
        "name": "24 HRS BLOOD CULTURE AND SENSITIVITY",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 16,
        "name": "24 HRS URINE FOR CALCIUM CREATININE RATIO",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 17,
        "name": "24 HRS URINE FOR IRON",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 18,
        "name": "24 HRS URINE FOR PROTIEN CREATININE RATIO",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 19,
        "name": "25 - Hydroxy Vitamin D2 & D3 - Serum",
        "price": 2200,
        "category": "General"
    },
    {
        "sno": 20,
        "name": "48 HRS BLOOD CULTURE AND SENSITIVITY",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 21,
        "name": "5-Alpha-Dihydrotestosterone - Serum",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 22,
        "name": "5DAYS BLOOD CULTURE AND SENSITIVITY",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 23,
        "name": "72 HRS BLOOD CULTURE AND SENSITIVITY",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 24,
        "name": "ABSOLUTE BASOPHIL COUNT",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 25,
        "name": "ABSOLUTE BASOPHIL COUNT",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 26,
        "name": "ABSOLUTE EOSINOPHILIC COUNT (AEC)",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 27,
        "name": "ABSOLUTE LYMPHOCYTE COUNT",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 28,
        "name": "ABSOLUTE MONOCYTE COUNT",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 29,
        "name": "ABSOLUTE NEUTROPHILIC COUNT ( ANC )",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 30,
        "name": "ACETAMINOPHEN (PARACETAMOL)",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 31,
        "name": "ACID PHOSPHATASE - TOTAL",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 32,
        "name": "ACID PHOSPHATASE -PROSTATIC",
        "price": 800,
        "category": "General"
    },
    {
        "sno": 33,
        "name": "ACTIVATED PARTIAL THROMBOPLASTIN TIME (APTT)",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 34,
        "name": "ADENOSINE DEAMINASE (ADA)  CSF FLUID",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 35,
        "name": "ADENOSINE DEAMINASE (ADA)  PLEURAL FLUID",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 36,
        "name": "ADENOSINE DEAMINASE (ADA) SERUM",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 37,
        "name": "ADENOSINE DEAMINASE (ADA)FLUID",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 38,
        "name": "ADENOVIRUS DNA REAL TIME PCR",
        "price": 2800,
        "category": "General"
    },
    {
        "sno": 39,
        "name": "ADRENO CORTICOTROPHIC HORMONE (ACTH)",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 40,
        "name": "AFB CULTURE(MGIT)",
        "price": 1800,
        "category": "General"
    },
    {
        "sno": 41,
        "name": "AFB SMEAR",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 42,
        "name": "AGAR PLATE",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 43,
        "name": "Air count (B/A)",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 44,
        "name": "ALANINE TRANSMINASE (ALT/SGPT)",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 45,
        "name": "ALB, GLO,Ratio",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 46,
        "name": "ALBERT STAIN / SMEAR FOR DIPTHERIA",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 47,
        "name": "ALBUMIN",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 48,
        "name": "ALBUMIN - FLUID",
        "price": 100,
        "category": "General"
    },
    {
        "sno": 49,
        "name": "ALDOLASE",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 50,
        "name": "Aldosterone",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 51,
        "name": "ALKALINE PHOSPHATASE (ALP)",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 52,
        "name": "ALLERGIC PROFILE - FOOD (VEG/NONVEG)",
        "price": 5000,
        "category": "General"
    },
    {
        "sno": 53,
        "name": "ALLERGIC PROFILE (VEG+NONVEG+INHALANT+DRUGS)",
        "price": 12000,
        "category": "General"
    },
    {
        "sno": 54,
        "name": "ALLERGIC PROFILE (VEG+NONVEG+INHALANT+DRUGS)",
        "price": 10000,
        "category": "General"
    },
    {
        "sno": 55,
        "name": "ALLERGIC PROFILE INHALANT",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 56,
        "name": "ALLERGIC PROFILE NONVEG",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 57,
        "name": "ALLERGIC PROFILE VEG",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 58,
        "name": "ALLERGY PANEL (DRUGS)",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 59,
        "name": "ALLERGY SCREENING (PHADIATOP-INFANT)",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 60,
        "name": "ALPHA FETO PROTEIN (AFP)",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 61,
        "name": "AMINO ACID PLASMA QUANTITATIVE",
        "price": 9000,
        "category": "General"
    },
    {
        "sno": 62,
        "name": "AMMONIA",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 63,
        "name": "AMMONIA",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 64,
        "name": "AMYLASE",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 65,
        "name": "AMYLASE - FLUID",
        "price": 220,
        "category": "General"
    },
    {
        "sno": 66,
        "name": "ANA PROFILE",
        "price": 5000,
        "category": "General"
    },
    {
        "sno": 67,
        "name": "ANAEROBIC BACTERIAL CULTURE",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 68,
        "name": "ANAEROBIC BLOOD CULTURE",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 69,
        "name": "ANCA - MYELOPEROXIDASE (P-ANCA)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 70,
        "name": "ANCA - SERINE PROTEINASE (C-ANCA)",
        "price": 1400,
        "category": "General"
    },
    {
        "sno": 71,
        "name": "ANCA (IFA)",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 72,
        "name": "ANDROSTEINDIONE (A4)",
        "price": 1900,
        "category": "General"
    },
    {
        "sno": 73,
        "name": "ANEMIA PROFILE",
        "price": 1170,
        "category": "General"
    },
    {
        "sno": 74,
        "name": "ANGIOTENSION CONVERTING ENZYME(ACE)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 75,
        "name": "ANTI CYSTICERCOSIS ANTI BODY - IGG",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 76,
        "name": "ANTI ds DNA ANTI BODY",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 77,
        "name": "ANTI GLIADIN ANTIBODY - IgG",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 78,
        "name": "ANTI GLOMERULAR BASEMENT MEBRANE (GBM) ANTIBODY",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 79,
        "name": "ANTI MITOCHONDIRAL AB",
        "price": 2200,
        "category": "General"
    },
    {
        "sno": 80,
        "name": "ANTI MULARIAN HARMONE (AMH)",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 81,
        "name": "Anti NMDA Receptor Encephalitis IgG Antibodies",
        "price": 9000,
        "category": "General"
    },
    {
        "sno": 82,
        "name": "ANTI NUCLEAR ANTI BODY(ANA)",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 83,
        "name": "ANTI NUCLEAR ANTIBODY TITRE",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 84,
        "name": "ANTI NUCLEAR ANTIBODY(IFA METHOD)",
        "price": 1800,
        "category": "General"
    },
    {
        "sno": 85,
        "name": "ANTI PARIETAL CELL ANTIBODY",
        "price": 3200,
        "category": "General"
    },
    {
        "sno": 86,
        "name": "ANTI PHOSPHOLIPID ANTIBODY lgA",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 87,
        "name": "ANTI PHOSPHOLIPID ANTIBODY lgG",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 88,
        "name": "ANTI PHOSPHOLIPID ANTIBODY lgM",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 89,
        "name": "ANTI SACCHAROMYCES CEREVISIAE (ASCA) IGA ANTIBODY",
        "price": 3600,
        "category": "General"
    },
    {
        "sno": 90,
        "name": "ANTI SACCHAROMYCES CEREVISIAE (ASCA) IGG ANTIBODY",
        "price": 3600,
        "category": "General"
    },
    {
        "sno": 91,
        "name": "ANTI SM-ANTI BODY",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 92,
        "name": "ANTI SMOOTH MUSCLE AB(Qualitative)",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 93,
        "name": "ANTI THROMBIN -III",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 94,
        "name": "ANTI THYROGLOBULIN Ab",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 95,
        "name": "ANTI TPO ANTIBODY (ANTI MICROSOMAL Ab)",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 96,
        "name": "ANTINATAL PROFILE",
        "price": 4090,
        "category": "General"
    },
    {
        "sno": 97,
        "name": "ANTINATAL PROFILE",
        "price": 374,
        "category": "General"
    },
    {
        "sno": 98,
        "name": "APOLIPOPROTEIN-B (APO-B)",
        "price": 750,
        "category": "General"
    },
    {
        "sno": 99,
        "name": "APOLIPOPROTIEN-A1 (APO-A1)",
        "price": 750,
        "category": "General"
    },
    {
        "sno": 100,
        "name": "ASCITIC FLUID FOR BIO-CHEMICAL ANALYSIS",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 101,
        "name": "ASCITIC FLUID FOR CELL COUNT",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 102,
        "name": "ASCITIC FLUID FOR CELL TYPE",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 103,
        "name": "ASCITIC FLUID FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 104,
        "name": "ASCITIC FLUID FOR CYTOLOGY",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 105,
        "name": "ASO TITRE - FLUID",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 106,
        "name": "ASO TITRES",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 107,
        "name": "ASO TITRES (ANTI STEREPTOLYSIN O)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 108,
        "name": "ASPARTATE TRANSFERASE (SGOT / AST)",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 109,
        "name": "ASPERGILLUS IgG",
        "price": 3400,
        "category": "General"
    },
    {
        "sno": 110,
        "name": "ASPERGILLUS IgM",
        "price": 3400,
        "category": "General"
    },
    {
        "sno": 111,
        "name": "BACTERIAL / PYOGENIC MENINGITIS PANEL",
        "price": 12500,
        "category": "General"
    },
    {
        "sno": 112,
        "name": "BACTERIAL SEPSIS PANEL",
        "price": 12500,
        "category": "General"
    },
    {
        "sno": 113,
        "name": "BAL FLUID FOR BIO-CHEMICAL ANALYSIS",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 114,
        "name": "BAL FLUID FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 115,
        "name": "BENZODIAZEPINE - Serum",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 116,
        "name": "BENZODIAZEPINE - URINE",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 117,
        "name": "BENZODIAZIPINE(FLUID)",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 118,
        "name": "BETA 2 MICROGLOBULIN",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 119,
        "name": "BETA -2-GLYCOPROTEIN I-IgG",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 120,
        "name": "BETA -2-GLYCOPROTEIN I-IgM",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 121,
        "name": "BETA HUMAN CHORIONIC GONADOTROPIN(HCG)",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 122,
        "name": "BICARBONATES",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 123,
        "name": "Bile -Acids Total(Serum)",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 124,
        "name": "BILE SALTS & BILE PIGMENTS (BSBP)",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 125,
        "name": "BILE SALTS & BILE PIGMENTS (BSBP)",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 126,
        "name": "BILIRUBIN (TOTAL & DIRECT)",
        "price": 320,
        "category": "General"
    },
    {
        "sno": 127,
        "name": "Biological indicator for culture and sensitivity",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 128,
        "name": "BIOPSY - LIVER",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 129,
        "name": "BIOPSY (DOUBLE EXTRA LARGE SPECIMENS)",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 130,
        "name": "BIOPSY (EXTRA LARGE SPECIMENS)",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 131,
        "name": "BIOPSY (LARGE SPECIMENS)",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 132,
        "name": "BIOPSY (MEDIUM SPECIMENS)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 133,
        "name": "BIOPSY (SMALL SPECIMENS)",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 134,
        "name": "BIOPSY (SMALL SPECIMENS)1",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 135,
        "name": "BIOPSY SECOND OPINIONS",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 136,
        "name": "BIOTINIDASE QUANTITATIVE",
        "price": 11000,
        "category": "General"
    },
    {
        "sno": 137,
        "name": "BLEEDING TIME & CLOTTING TIME (BT&CT)",
        "price": 280,
        "category": "General"
    },
    {
        "sno": 138,
        "name": "BLEEDING TIME (BT)",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 139,
        "name": "BLOOD CULTURE AUTOMATED",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 140,
        "name": "BLOOD FOR FUNGAL CULTURE AUTOMATED",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 141,
        "name": "BLOOD FOR GLYCINE",
        "price": 9000,
        "category": "General"
    },
    {
        "sno": 142,
        "name": "BLOOD FOR KETONES",
        "price": 1800,
        "category": "General"
    },
    {
        "sno": 143,
        "name": "BLOOD GROUP ANTIBODY SCREENING WITH REFLEX ANTIBODY ID",
        "price": 3800,
        "category": "General"
    },
    {
        "sno": 144,
        "name": "BLOOD GROUPING AND Rh TYPING",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 145,
        "name": "BLOOD LEAD LEVELS",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 146,
        "name": "BLOOD UREA",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 147,
        "name": "BLOOD UREA NITROGEN(BUN)",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 148,
        "name": "BONE MARROW 24 HOURS AEROBIC BLOOD CULTURE (Bact/Alert)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 149,
        "name": "BONE MARROW 48 HOURS AEROBIC BLOOD CULTURE (Bact/Alert)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 150,
        "name": "BONE MARROW 5 DAYS AEROBIC BLOOD CULTURE (Bact/Alert)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 151,
        "name": "BONE MARROW 72 HOURS AEROBIC BLOOD CULTURE (Bact/Alert)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 152,
        "name": "BONE MARROW BIOPSY",
        "price": 5000,
        "category": "General"
    },
    {
        "sno": 153,
        "name": "BONE MARROW CULTURE AND SENSIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 154,
        "name": "BONE MARROW IMPRINT CYTOLOGY",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 155,
        "name": "BONE MARROW SLIDES 2ND OPINION",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 156,
        "name": "BREAST MILK FOR CULTURE & SENSITIVITY",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 157,
        "name": "BRONCHIAL WASH FOR CELLCOUNT",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 158,
        "name": "BRONCHIAL WASH FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 159,
        "name": "BRUCELLA AGGLUTINATION",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 160,
        "name": "BRUCELLA IgG",
        "price": 1300,
        "category": "General"
    },
    {
        "sno": 161,
        "name": "BRUCELLA IgM",
        "price": 1300,
        "category": "General"
    },
    {
        "sno": 162,
        "name": "C.Difficile Toxin, A & B & GDH Stool",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 163,
        "name": "C1 ESTERASE INHIBITOR",
        "price": 8000,
        "category": "General"
    },
    {
        "sno": 164,
        "name": "CA 19.9",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 165,
        "name": "CA-125",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 166,
        "name": "CA-15.3",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 167,
        "name": "CALCITONIN",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 168,
        "name": "CALCIUM - FLUID",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 169,
        "name": "CALCIUM CREATININE CLEARANCE",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 170,
        "name": "CALCIUM SERUM",
        "price": 160,
        "category": "General"
    },
    {
        "sno": 171,
        "name": "CALCIUM URINARY",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 172,
        "name": "CARBAMEZAPINE (TEGRETOL)",
        "price": 1998,
        "category": "General"
    },
    {
        "sno": 173,
        "name": "Carcino Embryonic Antigen (CEA)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 174,
        "name": "CARDIOLIPIN IgA ANTIBODY",
        "price": 1100,
        "category": "General"
    },
    {
        "sno": 175,
        "name": "CARDIOLIPIN IgG ANTIBODY",
        "price": 1100,
        "category": "General"
    },
    {
        "sno": 176,
        "name": "CATECHOLAMINES - 24HOURS URINE",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 177,
        "name": "CATECHOLAMINES - PLASMA",
        "price": 8500,
        "category": "General"
    },
    {
        "sno": 178,
        "name": "CD3/CD4/CD8 CELLS COUNTS",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 179,
        "name": "CD4 ABSOLUTE COUNT",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 180,
        "name": "CD8 ABSOLUTE COUNT",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 181,
        "name": "CENTRAL LINE TIP FOR CULTURE AND SENSITIVE",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 182,
        "name": "CERULOPLASMIN",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 183,
        "name": "CHIKUNGUNIYA IgG",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 184,
        "name": "CHIKUNGUNIYA IgM",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 185,
        "name": "Chikungunya RNA PCR",
        "price": 2800,
        "category": "General"
    },
    {
        "sno": 186,
        "name": "CHLAMYDIA PNEUMONIAE - IgG",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 187,
        "name": "CHLAMYDIA PNEUMONIAE - IgM",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 188,
        "name": "CHLAMYDIA TRACHOMATIS DNA PCR",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 189,
        "name": "CHLAMYDIA TRACHOMATIS IgA",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 190,
        "name": "CHLORIDE SERUM",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 191,
        "name": "CHLORIDE URINE",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 192,
        "name": "CHLORIDE-FLUID",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 193,
        "name": "CHOLESTEROL - FLUID",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 194,
        "name": "CHOLESTEROL-HDL",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 195,
        "name": "CHOLESTEROL-LDL",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 196,
        "name": "CHOLESTEROL-TOTAL",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 197,
        "name": "CHOLESTEROL-VLDL",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 198,
        "name": "CHOLINESTERASE",
        "price": 1800,
        "category": "General"
    },
    {
        "sno": 199,
        "name": "CHYLE / CHYLURIA",
        "price": 120,
        "category": "General"
    },
    {
        "sno": 200,
        "name": "CIDEX FOR CULTURE AND SENSIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 201,
        "name": "Citrate- Urine- 24 hrs",
        "price": 1900,
        "category": "General"
    },
    {
        "sno": 202,
        "name": "CK - TOTAL",
        "price": 350,
        "category": "General"
    },
    {
        "sno": 203,
        "name": "CLOTTING TIME (CT)",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 204,
        "name": "CMV DNA PCR (QUALITATIVE)",
        "price": 4200,
        "category": "General"
    },
    {
        "sno": 205,
        "name": "COLD AGGLUTININS",
        "price": 750,
        "category": "General"
    },
    {
        "sno": 206,
        "name": "COLLAGEN PROFILE",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 207,
        "name": "COMPLEMENT 3 (C3)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 208,
        "name": "COMPLEMENT 4 (C4)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 209,
        "name": "COMPLEMENT C3 / C4",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 210,
        "name": "COMPLETE BLOOD COUNT (CBC)",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 211,
        "name": "COMPLETE BLOOD PICTURE (CBP)",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 212,
        "name": "COMPLETE STOOL EXAMINATION (CSE)",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 213,
        "name": "COMPLETE URINE EXAMINATION (CUE )",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 214,
        "name": "COMPRAHENSIVE MENINGITIS PANEL",
        "price": 18000,
        "category": "General"
    },
    {
        "sno": 215,
        "name": "COMPRAHENSIVE RESPIRATORY PANEL",
        "price": 20000,
        "category": "General"
    },
    {
        "sno": 216,
        "name": "COOMBS TEST (DIRECT)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 217,
        "name": "COOMBS TEST (INDIRECT)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 218,
        "name": "COPPER",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 219,
        "name": "CORNEAL SCRAPPINGS FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 220,
        "name": "CORTISOL",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 221,
        "name": "CORTISOL EVENING",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 222,
        "name": "CORTISOL MORNING",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 223,
        "name": "C-PEPTIDE",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 224,
        "name": "C-REACTIVE PROTEIN (CRP)",
        "price": 450,
        "category": "General"
    },
    {
        "sno": 225,
        "name": "CREATINE KINASE MB (CPK-MB)",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 226,
        "name": "CREATININE CLEARANCE TEST",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 227,
        "name": "CREATININE SERUM",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 228,
        "name": "CREATININE URINE",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 229,
        "name": "Cryoglobins (Qualitative)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 230,
        "name": "CSF FLUID FOR CYTOLOGY",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 231,
        "name": "CSF FOR ANALYSIS",
        "price": 3520,
        "category": "General"
    },
    {
        "sno": 232,
        "name": "CSF FOR BIO-CHEMICAL ANALYSIS",
        "price": 420,
        "category": "General"
    },
    {
        "sno": 233,
        "name": "CSF FOR CELL COUNT",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 234,
        "name": "CSF FOR CELL TYPES",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 235,
        "name": "CSF FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 236,
        "name": "CSF FOR GLYCINE",
        "price": 8000,
        "category": "General"
    },
    {
        "sno": 237,
        "name": "CSF FOR PROTEIN ELECTROPHROSIS",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 238,
        "name": "CSF FOR VDRL",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 239,
        "name": "CSF PROTEIN",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 240,
        "name": "CULTURE - BIOLOGICAL INDICATOR",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 241,
        "name": "CYCLOSPORINE -A",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 242,
        "name": "CYSTATIN- C",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 243,
        "name": "CYTOMEGALOVIRUS IgG ANTIBODY (CMV-IgG)",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 244,
        "name": "CYTOMEGALOVIRUS IgG ANTIBODY (CMV-IgG)Avidity",
        "price": 1650,
        "category": "General"
    },
    {
        "sno": 245,
        "name": "CYTOMEGALOVIRUS IgM ANTIBODY (CMV-IgM)",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 246,
        "name": "D-DIMER",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 247,
        "name": "DEHYDROEPIANDROSTERONE SULPHATE (DHEA-S)",
        "price": 1300,
        "category": "General"
    },
    {
        "sno": 248,
        "name": "DENGUE - IgG (ELISA)",
        "price": 1250,
        "category": "General"
    },
    {
        "sno": 249,
        "name": "DENGUE - IgM (ELISA)",
        "price": 1250,
        "category": "General"
    },
    {
        "sno": 250,
        "name": "DENGUE NS1 ANTIGEN  (ELISA)",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 251,
        "name": "DENGUE QUALITATIVE PCR - PLASMA",
        "price": 6500,
        "category": "General"
    },
    {
        "sno": 252,
        "name": "DHR FLOWCYTOMETRY",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 253,
        "name": "DIFFERENTIAL LEUCOCYTE COUNT (DLC)",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 254,
        "name": "DIGOXIN",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 255,
        "name": "DIRECT RENIN",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 256,
        "name": "DOUBLE MARKER (PREGNANCY)",
        "price": 3800,
        "category": "General"
    },
    {
        "sno": 257,
        "name": "DRAIN FLUID FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 258,
        "name": "DRINKING WATER",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 259,
        "name": "DRUGS OF ABUSE 6",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 260,
        "name": "DRUGS OF ABUSE 9",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 261,
        "name": "DU TEST (Weak D)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 262,
        "name": "E.T SECRETION FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 263,
        "name": "EAR SWAB FOR C/S LEFT",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 264,
        "name": "EAR SWAB FOR C/S Right",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 265,
        "name": "EBV DNA PCR (Qualitative)",
        "price": 7000,
        "category": "General"
    },
    {
        "sno": 266,
        "name": "EBV IgM Antibody to Nuclear Antigen",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 267,
        "name": "EBV IgM Antibody to Viral Antigen",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 268,
        "name": "e-GLOMERULAR FILTRATION RATE (e-GFR)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 269,
        "name": "ELECTROLYTES SERUM",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 270,
        "name": "ELECTROLYTES URINE",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 271,
        "name": "ENDOMENT FOR HPE",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 272,
        "name": "ENDOSCOPIC BIOPSY",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 273,
        "name": "EOSINOPHILS",
        "price": 120,
        "category": "General"
    },
    {
        "sno": 274,
        "name": "EPSTEIN BARR VIRUS - IgG",
        "price": 2800,
        "category": "General"
    },
    {
        "sno": 275,
        "name": "EPSTEIN BARR VIRUS - IgM",
        "price": 2800,
        "category": "General"
    },
    {
        "sno": 276,
        "name": "ERYTHROCYTE COUNT (RBC COUNT)",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 277,
        "name": "ERYTHROCYTE SEDIMENTATION RATE (ESR)",
        "price": 160,
        "category": "General"
    },
    {
        "sno": 278,
        "name": "ESTRADIOL (E2)",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 279,
        "name": "ESTROGEN",
        "price": 950,
        "category": "General"
    },
    {
        "sno": 280,
        "name": "Estrogen receptors ER(IHC)",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 281,
        "name": "ESTROIL, UNCONJUGATED (E3)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 282,
        "name": "EYE SWAB FOR CULTURE AND SENSITIVITY",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 283,
        "name": "Factor - II (Prothrombin) Mutation Study",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 284,
        "name": "FACTOR - IX (PLASMA)",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 285,
        "name": "FACTOR - VII",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 286,
        "name": "FACTOR - VIII",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 287,
        "name": "FACTOR - X",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 288,
        "name": "FACTOR - XIII ACTIVITY",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 289,
        "name": "Factor V Leiden Mutation",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 290,
        "name": "Factor-V",
        "price": 3800,
        "category": "General"
    },
    {
        "sno": 291,
        "name": "FASTING BLOOD GLUCOSE (FBS)",
        "price": 100,
        "category": "General"
    },
    {
        "sno": 292,
        "name": "FASTING INSULIN",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 293,
        "name": "FAT GLOBULES",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 294,
        "name": "FERRITTIN",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 295,
        "name": "FIBRINOGEN",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 296,
        "name": "FIBRINOGEN DEGRADATION PRODUCTS (FDP)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 297,
        "name": "FINE NEEDLE ASPIRATION (FNAC)",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 298,
        "name": "FISH FOR XY",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 299,
        "name": "FLUID (PLEU/ASP/ASCI) FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 300,
        "name": "FLUID FOR AFB",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 301,
        "name": "FLUID FOR BIO-CHEMICIAL ANALYSIS",
        "price": 650,
        "category": "General"
    },
    {
        "sno": 302,
        "name": "FLUID FOR CELL COUNT",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 303,
        "name": "FLUID FOR CHYLE",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 304,
        "name": "FLUID FOR CULTURE AND SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 305,
        "name": "FLUID FOR CYTOLOGY",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 306,
        "name": "FLUID FOR PHOSPHOROUS",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 307,
        "name": "FLUID FOR TRIGLYCERIDES",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 308,
        "name": "FOETAL Hb (QUALITATIVE)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 309,
        "name": "FOLIC ACID / FOLATE",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 310,
        "name": "FOLLICLE STIMULATING HORMONE (FSH)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 311,
        "name": "FREE BETA HCG",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 312,
        "name": "Free Light Chains (Kappa and Lambda)- Serum",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 313,
        "name": "FREE-PSA",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 314,
        "name": "FSH, LH, PROLACTIN",
        "price": 1300,
        "category": "General"
    },
    {
        "sno": 315,
        "name": "FUNGAL ELEMENTS (KOH MOUNT)",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 316,
        "name": "GAD65",
        "price": 7000,
        "category": "General"
    },
    {
        "sno": 317,
        "name": "GALECTOSE CLASSICAL TRANSFERACE",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 318,
        "name": "GAMMA GLUTAMYL TRANSFERASE (GGT)",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 319,
        "name": "Ganglioside Antibody IgG",
        "price": 5500,
        "category": "General"
    },
    {
        "sno": 320,
        "name": "Ganglioside Antibody IgM",
        "price": 5500,
        "category": "General"
    },
    {
        "sno": 321,
        "name": "GASTRIC ASPIRATION FOR AFB",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 322,
        "name": "GASTRIC ASPIRATION FOR CULTURE AND SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 323,
        "name": "Gene Xpert MTB with RIFAMPICIN Resistance, Qualitative",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 324,
        "name": "Gene Xpert MTB with RIFAMPICIN Resistance, Qualitative(SPUTUM)",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 325,
        "name": "GLUCOSE 6 PHOSPHATE DEHYDROGENASE (G6PD)",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 326,
        "name": "GLYCOSYLATED HAEMOGLOBIN (GHB / HBA1C)",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 327,
        "name": "GRAM STAIN",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 328,
        "name": "GROWTH HORMONE",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 329,
        "name": "GTT - 4 Samples",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 330,
        "name": "H1N1 (Swine Flu) RNA PCR",
        "price": 5000,
        "category": "General"
    },
    {
        "sno": 331,
        "name": "HAEMOGLOBIN (HB)",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 332,
        "name": "HAEMOGLOBIN ELECTROPHORESIS",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 333,
        "name": "HAEMOGLOBIN UREA",
        "price": 800,
        "category": "General"
    },
    {
        "sno": 334,
        "name": "HAEMOGRAM (CBP,PLT,RBC)",
        "price": 350,
        "category": "General"
    },
    {
        "sno": 335,
        "name": "HANGING DROP PREPARATION (STOOL)",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 336,
        "name": "HAPTOGLOBIN",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 337,
        "name": "HAV IgG",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 338,
        "name": "HAV IgM",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 339,
        "name": "HBSAG - CMIA",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 340,
        "name": "HBSAG - ELISA",
        "price": 450,
        "category": "General"
    },
    {
        "sno": 341,
        "name": "HBsAG Rapid Australian Antigen Rapid",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 342,
        "name": "HCV - ELISA",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 343,
        "name": "HCV VIRAL GENOTYPING",
        "price": 7000,
        "category": "General"
    },
    {
        "sno": 344,
        "name": "HELICOBACTER PYLORI - IgA",
        "price": 1700,
        "category": "General"
    },
    {
        "sno": 345,
        "name": "HELICOBACTER PYLORI - IgG",
        "price": 1700,
        "category": "General"
    },
    {
        "sno": 346,
        "name": "HELICOBACTER PYLORI - IgM",
        "price": 1700,
        "category": "General"
    },
    {
        "sno": 347,
        "name": "HEPATITIS A VIRUS - TOTAL",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 348,
        "name": "HEPATITIS A VIRUS IgM",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 349,
        "name": "HEPATITIS B CORE ANTIBODY - TOTAL",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 350,
        "name": "HEPATITIS B CORE ANTIBODY IGM (ANTI HBC-IgM)",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 351,
        "name": "HEPATITIS B ENVELOPE ANTIBODY (HBeAb)",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 352,
        "name": "HEPATITIS B ENVELOPE ANTIGEN (HBe AG)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 353,
        "name": "HEPATITIS B SURFACE ANTIBODY TOTAL (ANTI HBs Ag)",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 354,
        "name": "HEPATITIS B SURFACE ANTIGEN",
        "price": 450,
        "category": "General"
    },
    {
        "sno": 355,
        "name": "Hepatitis B Virus - Quantitative - Viral Load",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 356,
        "name": "HEPATITIS C ANTIBODY (HCV) IGM",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 357,
        "name": "Hepatitis C Virus - (HCV) RNA PCR",
        "price": 5000,
        "category": "General"
    },
    {
        "sno": 358,
        "name": "HEPATITIS C VIRUS (HCV ANTIBODY)(Rapid)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 359,
        "name": "HEPATITIS C VIRUS (HCV ANTIBODY)CMIA",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 360,
        "name": "HEPATITIS E VIRUS -  IGM",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 361,
        "name": "HEPATITIS E VIRUS - IGG",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 362,
        "name": "Herpes Simplex Virus 1 & 2 DNA PCR - Qualitative",
        "price": 3800,
        "category": "General"
    },
    {
        "sno": 363,
        "name": "HERPES SIMPLEX VIRUS 2 - IgG",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 364,
        "name": "HERPES SIMPLEX VIRUS 2 - IgM",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 365,
        "name": "HERPES SIMPLEX VIRUS I & II - IgM",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 366,
        "name": "HIGH SENSITIVE CRP (hsCRP)",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 367,
        "name": "HIV - CMIA",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 368,
        "name": "HIV - ELISA",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 369,
        "name": "HIV AG / AB ( COMBO )",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 370,
        "name": "HIV I & II TRIDOT",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 371,
        "name": "HIV p-24 ANTIGEN",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 372,
        "name": "HIV PROVIRAL DNA PCR",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 373,
        "name": "HIV RNA PCR (Qualitative)",
        "price": 3600,
        "category": "General"
    },
    {
        "sno": 374,
        "name": "HIV WESTERN BLOT TEST",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 375,
        "name": "HIV-1-RNA Quantification (Viral load)",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 376,
        "name": "HLA B-27",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 377,
        "name": "HOMOCYSTEIN(EDTA)",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 378,
        "name": "HOMOCYSTEIN(Serum)",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 379,
        "name": "HOMOVANILIC ACID(HVA)",
        "price": 9200,
        "category": "General"
    },
    {
        "sno": 380,
        "name": "HSV 1 IgG",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 381,
        "name": "HSV 1 IgM",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 382,
        "name": "HTLV-1 Ab",
        "price": 3900,
        "category": "General"
    },
    {
        "sno": 383,
        "name": "IGF - BP 3",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 384,
        "name": "Immature platelet fraction( IPF )",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 385,
        "name": "IMMUNOFIXATION ELECTROPHORESIS",
        "price": 7800,
        "category": "General"
    },
    {
        "sno": 386,
        "name": "IMMUNOGLOBULIN - IgA",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 387,
        "name": "IMMUNOGLOBULIN - IgE",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 388,
        "name": "IMMUNOGLOBULIN - IgG",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 389,
        "name": "IMMUNOGLOBULIN - IgM",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 390,
        "name": "INDIAN INK PREPARATION ( CSF)",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 391,
        "name": "INDIAN INK PREPARATION ( CSF)",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 392,
        "name": "INFECTIOUS MONONUCLEOSIS",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 393,
        "name": "INFLUENZA H3N2",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 394,
        "name": "INSULIN",
        "price": 850,
        "category": "General"
    },
    {
        "sno": 395,
        "name": "INSULIN",
        "price": 650,
        "category": "General"
    },
    {
        "sno": 396,
        "name": "INSULIN",
        "price": 650,
        "category": "General"
    },
    {
        "sno": 397,
        "name": "INSULIN ANTIBODY",
        "price": 2550,
        "category": "General"
    },
    {
        "sno": 398,
        "name": "INSULIN LIKE GROWTH FACTOR (IGF-I)",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 399,
        "name": "INTACT PARATHYROID HORMONE (IPTH)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 400,
        "name": "INTACT PARATHYROID HORMONE (IPTH)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 401,
        "name": "INTERLEUKIN-IL6",
        "price": 2800,
        "category": "General"
    },
    {
        "sno": 402,
        "name": "INTRINSIC FACTOR ANTIBODY",
        "price": 2400,
        "category": "General"
    },
    {
        "sno": 403,
        "name": "IONIC CALCIUM",
        "price": 650,
        "category": "General"
    },
    {
        "sno": 404,
        "name": "IRON STUDIES",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 405,
        "name": "JAPANESE ENCEPHALITIS - Whole Blood",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 406,
        "name": "JAPANESE ENCEPHALITIS Virus S-RNA Detection by PCR (CSF)",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 407,
        "name": "KARYO TYPING / CHROMOSOMAL ANALYSIS(ALL PANEL)",
        "price": 10000,
        "category": "General"
    },
    {
        "sno": 408,
        "name": "KIDNEY FUNCTION TEST (URIC ACID, BUN, CREATININE)",
        "price": 590,
        "category": "General"
    },
    {
        "sno": 409,
        "name": "LACTATE",
        "price": 1400,
        "category": "General"
    },
    {
        "sno": 410,
        "name": "LACTATE - FLUID",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 411,
        "name": "LACTATE DEHYDROGENASE (LDH) - SERUM",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 412,
        "name": "LACTATE DEHYDROGENASE (LDH) - SERUM - Horiba",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 413,
        "name": "LACTATE DEHYDROGENASE (LDH) (FLUID)",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 414,
        "name": "LE CELLS",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 415,
        "name": "LEISHMANIA ANTIBODY (kala Azar) IgG",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 416,
        "name": "LEPTOSPIRA ANTIBODY - IgG",
        "price": 1300,
        "category": "General"
    },
    {
        "sno": 417,
        "name": "LEPTOSPIRA ANTIBODY - IgM",
        "price": 1300,
        "category": "General"
    },
    {
        "sno": 418,
        "name": "LIPASE",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 419,
        "name": "LIPASE - FLUID",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 420,
        "name": "LIPID PROFILE (LPD)",
        "price": 670,
        "category": "General"
    },
    {
        "sno": 421,
        "name": "LIPOPROTEIN A (LP-A)",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 422,
        "name": "LITHIUM (LI)",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 423,
        "name": "LIVER ABSCESS FLUID FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 424,
        "name": "LIVER FUNCTION TEST (LFT)",
        "price": 780,
        "category": "General"
    },
    {
        "sno": 425,
        "name": "Liver-Kidney Microsome - 1 Antibody (LKM 1)Serum",
        "price": 2100,
        "category": "General"
    },
    {
        "sno": 426,
        "name": "LUPUS ANTI COAGULANT ( LA )",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 427,
        "name": "LUTEINISING HORMONE (LH)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 428,
        "name": "LYME SEROLOGY",
        "price": 10000,
        "category": "General"
    },
    {
        "sno": 429,
        "name": "MAGNESIUM",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 430,
        "name": "MALARIAL ANTIGEN / R.M.T / PARAMAX-III",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 431,
        "name": "MANTOUX TEST",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 432,
        "name": "MEAN CORPUSCUAR HEMOGLIBIN (MCH)",
        "price": 110,
        "category": "General"
    },
    {
        "sno": 433,
        "name": "MEAN CORPUSCUAR HEMOGLIBIN CONCENTATION (MCHC)",
        "price": 110,
        "category": "General"
    },
    {
        "sno": 434,
        "name": "MEASLES IgG ANTIBODY",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 435,
        "name": "MEASLES IgM ANTIBODY",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 436,
        "name": "METABOLIC SCREEN 7 DISORDERS (BLOOD)",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 437,
        "name": "METANEPHRINE-FREE",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 438,
        "name": "METANEPHRINES (24 HOURS URINE)",
        "price": 2800,
        "category": "General"
    },
    {
        "sno": 439,
        "name": "METANEPHRINES (SPOT URINE)",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 440,
        "name": "METH-HAEMOGLOBIN",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 441,
        "name": "MICRO ALBUMIN ( 24 HOURS URINE )",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 442,
        "name": "MICRO ALBUMIN (SPOT URINE)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 443,
        "name": "MICROFILARIA ANTIGEN",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 444,
        "name": "MUMPS ANTIBODY - IgG",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 445,
        "name": "MUMPS ANTIBODY - IgM",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 446,
        "name": "MUSCLE BIOPSY",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 447,
        "name": "Mycobacterium Tuberculosis Complex (MTC) & MOTT PCR",
        "price": 4500,
        "category": "General"
    },
    {
        "sno": 448,
        "name": "MYCOPLASMA PNEUMONIAE - IgG",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 449,
        "name": "MYCOPLASMA PNEUMONIAE - IgM",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 450,
        "name": "MYOGLOBIN SERUM",
        "price": 2200,
        "category": "General"
    },
    {
        "sno": 451,
        "name": "Myoglobin Urine Spot",
        "price": 1230,
        "category": "General"
    },
    {
        "sno": 452,
        "name": "MYOGLOBINURIA",
        "price": 800,
        "category": "General"
    },
    {
        "sno": 453,
        "name": "NAIL CLIPPINGS FOR FUNGAL ELEMENTS",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 454,
        "name": "NAIL TIP FOR CULTURE",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 455,
        "name": "Neuromyelitis Optica (NMO)",
        "price": 7500,
        "category": "General"
    },
    {
        "sno": 456,
        "name": "NEUTROPHIL BURST OXIDASE(NBT)",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 457,
        "name": "NEW BORN SCREENING 7 CONDITIONS",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 458,
        "name": "NEW BORN SCREENING-57",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 459,
        "name": "Nor Metanephrines-Urine 24 hours",
        "price": 5500,
        "category": "General"
    },
    {
        "sno": 460,
        "name": "NT PRO BNP",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 461,
        "name": "NT PRO-BNP (FLUID)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 462,
        "name": "OCCULT BLOOD ( URINE )",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 463,
        "name": "OCCULT BLOOD (STOOL)",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 464,
        "name": "OSMOLALITY ( URINE )",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 465,
        "name": "OSMOTIC FRAGILITY TEST",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 466,
        "name": "OT STERILITY STUDY (MAJOR)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 467,
        "name": "OT STERILITY STUDY (MINOR)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 468,
        "name": "OVA & CYSTS",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 469,
        "name": "PACKED CELL VOLUME (PCV)",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 470,
        "name": "PAP - Liquid based Cytology (LBC)",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 471,
        "name": "PAP SMEAR FOR CYTOLOGY",
        "price": 800,
        "category": "General"
    },
    {
        "sno": 472,
        "name": "Parafine blocks and specimen",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 473,
        "name": "PARASITE - F",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 474,
        "name": "PARASITE - V",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 475,
        "name": "PARASITE - V & F",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 476,
        "name": "PARASITE - V & F",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 477,
        "name": "PARVO VIRUS IgM",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 478,
        "name": "PERICARDIAL FLUID FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 479,
        "name": "PERIPHERAL SMEAR EXAMINATION",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 480,
        "name": "PERITONEAL FLUID FOR BIO-CHEMICAL ANALYSIS",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 481,
        "name": "PERITONEAL FLUID FOR CELL COUNT",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 482,
        "name": "PERITONEAL FLUID FOR CELL TYPE",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 483,
        "name": "PERITONEAL FLUID FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 484,
        "name": "PERITONEAL FLUID FOR CYTOLOGY",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 485,
        "name": "PHENOBARBITAL (GARDINAL)",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 486,
        "name": "PHENYTOIN (EPTOIN)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 487,
        "name": "PHOSPHOROUS",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 488,
        "name": "Pivka2(Des-gamma carboxy prothrombine",
        "price": 8000,
        "category": "General"
    },
    {
        "sno": 489,
        "name": "PLATELET COUNT",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 490,
        "name": "PLEURAL FLUID FOR BIO-CHEMICAL ANALYSIS",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 491,
        "name": "PLEURAL FLUID FOR CELL COUNT",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 492,
        "name": "PLEURAL FLUID FOR CELL TYPE",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 493,
        "name": "PLEURAL FLUID FOR CHYLOMICRON",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 494,
        "name": "PLEURAL FLUID FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 495,
        "name": "PLEURAL FLUID FOR CYTOLOGY",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 496,
        "name": "PLEURAL FLUID FOR MALIGNANT CELLS",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 497,
        "name": "POST GLUCOSE INSULIN",
        "price": 650,
        "category": "General"
    },
    {
        "sno": 498,
        "name": "POST LUNCH BLOOD GLUCOSE (PLBS)",
        "price": 100,
        "category": "General"
    },
    {
        "sno": 499,
        "name": "POST LUNCH INSULIN",
        "price": 650,
        "category": "General"
    },
    {
        "sno": 500,
        "name": "POST PRANDIAL BLOOD GLUCOSE",
        "price": 100,
        "category": "General"
    },
    {
        "sno": 501,
        "name": "POTASSIUM SERUM",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 502,
        "name": "POTASSIUM URINE",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 503,
        "name": "PRE LUNCH BLOOD GLUCOSE",
        "price": 100,
        "category": "General"
    },
    {
        "sno": 504,
        "name": "PRE PRANDIAL BLOOD GLUCOSE",
        "price": 100,
        "category": "General"
    },
    {
        "sno": 505,
        "name": "PRE-ALBUMIN , SERUM",
        "price": 750,
        "category": "General"
    },
    {
        "sno": 506,
        "name": "PRO-CALCITONIN",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 507,
        "name": "PROGESTERONE",
        "price": 800,
        "category": "General"
    },
    {
        "sno": 508,
        "name": "PROLACTIN (PL)",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 509,
        "name": "PROSTATE SPECIFIC ANTIGEN (PSA)",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 510,
        "name": "PROTEIN C",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 511,
        "name": "PROTEIN ELECTROPHORESIS",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 512,
        "name": "PROTEIN S",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 513,
        "name": "PROTHROMBIN TIME (PT) with INR",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 514,
        "name": "PSEUDOCHOLINESTERASE",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 515,
        "name": "PUS FOR A.F.B",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 516,
        "name": "PUS FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 517,
        "name": "PUS SWAB FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 518,
        "name": "Pyrexia of Unknown Origin (PUO) Panel 1",
        "price": 18000,
        "category": "General"
    },
    {
        "sno": 519,
        "name": "PYRUVATE",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 520,
        "name": "QBC Maleria parasite",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 521,
        "name": "QUADRUPLE MARKER",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 522,
        "name": "RA FACTOR - FLUID",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 523,
        "name": "RAPID PLASMA REAGIN (RPR) TEST",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 524,
        "name": "RBC FOLATE",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 525,
        "name": "REDUCING SUBSTANCES ( STOOL )",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 526,
        "name": "REDUCING SUBSTANCES ( URINE )",
        "price": 120,
        "category": "General"
    },
    {
        "sno": 527,
        "name": "RENAL FUNCTION TEST (RFT)",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 528,
        "name": "RENAL FUNCTION TEST (RFT)",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 529,
        "name": "RESPIRATORY INFECTIONS - BACTERIAL PNEMONIA PANEL",
        "price": 10000,
        "category": "General"
    },
    {
        "sno": 530,
        "name": "RESPIRATORY INFECTIONS - CAP(PANEL-II)",
        "price": 7500,
        "category": "General"
    },
    {
        "sno": 531,
        "name": "RESPIRATORY INFECTIONS - VIRAL PNEMONIA PANEL - I",
        "price": 10000,
        "category": "General"
    },
    {
        "sno": 532,
        "name": "RETICULOCYTE COUNT",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 533,
        "name": "RETROVIRUS AG/ AB (COMBO)",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 534,
        "name": "RF IgG",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 535,
        "name": "RF IgM",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 536,
        "name": "RH ANTIBODY - TITRES",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 537,
        "name": "RHEUMATOID FACTOR ( RA FACTOR )",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 538,
        "name": "RUBELLA AVIDITY IGG",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 539,
        "name": "RUBELLA VIRUS - IgG",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 540,
        "name": "RUBELLA VIRUS - IgM",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 541,
        "name": "SALMONELLA IGM / TYPHI DOT IgG",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 542,
        "name": "SALMONELLA IGM / TYPHI DOT IgG",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 543,
        "name": "SALMONELLA IGM / TYPHI DOT IgM",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 544,
        "name": "SARS- COV-2 IgG",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 545,
        "name": "SARS- COV-2 IgM",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 546,
        "name": "SARS-COV-2 (COVID-19) RT PCR*",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 547,
        "name": "SCRAPING FOR A.F.B",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 548,
        "name": "SCRAPPINGS FOR FUNGAL ELEMENTS",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 549,
        "name": "Scrub Typhus IgM",
        "price": 2600,
        "category": "General"
    },
    {
        "sno": 550,
        "name": "SEMEN FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 551,
        "name": "SERUM CARNITINE",
        "price": 5500,
        "category": "General"
    },
    {
        "sno": 552,
        "name": "SERUM ECHO VIRUS",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 553,
        "name": "SERUM FOR ALCOHOL",
        "price": 2200,
        "category": "General"
    },
    {
        "sno": 554,
        "name": "SERUM IRON",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 555,
        "name": "SERUM OSMOLALITY",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 556,
        "name": "SERUM TRANSFERRIN",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 557,
        "name": "SEX HORMONE BINDING GLOUBIN (SHBG)",
        "price": 2100,
        "category": "General"
    },
    {
        "sno": 558,
        "name": "SHUNTS CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 559,
        "name": "SICKLING TEST",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 560,
        "name": "SKIN BIOPSY FOR HPE",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 561,
        "name": "SKIN FUNGAL CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 562,
        "name": "SKIN SCRAPPINGS FOR FUNGAL ELEMENTS",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 563,
        "name": "SLIDES / BLOCKS RETURN",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 564,
        "name": "SLIDES FOR SECOND OPINION",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 565,
        "name": "SLIT ( SKIN ) SMEAR FOR AFB",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 566,
        "name": "SMEAR FOR ABNORMAL CELLS",
        "price": 450,
        "category": "General"
    },
    {
        "sno": 567,
        "name": "SMEAR FOR CYTOLOGY - SLIDE",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 568,
        "name": "SMEAR FOR CYTOLOGY FLUID",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 569,
        "name": "SMEAR FOR GONO COCCI",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 570,
        "name": "SMEAR FOR MALARIAL PARASITE (SMP)",
        "price": 280,
        "category": "General"
    },
    {
        "sno": 571,
        "name": "SMEAR FOR MALIGNANT CELLS",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 572,
        "name": "SMEAR FOR MICRO FILARIA",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 573,
        "name": "SMEAR FOR MICROSCOPY",
        "price": 110,
        "category": "General"
    },
    {
        "sno": 574,
        "name": "SODIUM - CSF",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 575,
        "name": "SODIUM - URINE",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 576,
        "name": "SODIUM CSF",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 577,
        "name": "SODIUM SERUM",
        "price": 180,
        "category": "General"
    },
    {
        "sno": 578,
        "name": "SPECIAL STAIN",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 579,
        "name": "SPOT URINE FOR CALCIUM",
        "price": 160,
        "category": "General"
    },
    {
        "sno": 580,
        "name": "SPOT URINE FOR CALCIUM : CREATININE RATIO",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 581,
        "name": "SPOT URINE FOR COPPER",
        "price": 750,
        "category": "General"
    },
    {
        "sno": 582,
        "name": "SPOT URINE FOR CREATININE",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 583,
        "name": "SPOT URINE FOR MAGNESIUM",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 584,
        "name": "SPOT URINE FOR MICROALBUMIN CREATININE RATIO",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 585,
        "name": "SPOT URINE FOR PHOSPHORUS",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 586,
        "name": "SPOT URINE FOR PROTEIN",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 587,
        "name": "SPOT URINE FOR PROTEIN : CREATININE RATIO",
        "price": 360,
        "category": "General"
    },
    {
        "sno": 588,
        "name": "SPOT URINE FOR UREA",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 589,
        "name": "SPOT URINE FOR ZINC",
        "price": 1100,
        "category": "General"
    },
    {
        "sno": 590,
        "name": "SPUTUM FOR A.F.B",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 591,
        "name": "SPUTUM FOR A.F.B",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 592,
        "name": "SPUTUM FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 593,
        "name": "SPUTUM FOR CYTOLOGY",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 594,
        "name": "SPUTUM FOR MALIGNANT CELLS",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 595,
        "name": "STERILITY CHECK FOR CULTURE AND SENSITIVITY",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 596,
        "name": "STONE ANALYSIS",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 597,
        "name": "STOOL BILE SALTS & BILE PIGMENTS (BSBP)",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 598,
        "name": "STOOL C DIFFICILE TOXIN",
        "price": 4200,
        "category": "General"
    },
    {
        "sno": 599,
        "name": "Stool Fecal Elastase",
        "price": 9500,
        "category": "General"
    },
    {
        "sno": 600,
        "name": "STOOL FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 601,
        "name": "STOOL FOR FAT (QUALITATIVE)",
        "price": 350,
        "category": "General"
    },
    {
        "sno": 602,
        "name": "STOOL FOR FUNGAL ELEMENTS",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 603,
        "name": "STOOL FOR PH",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 604,
        "name": "STOOL ROTA VIRUS DETECTION",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 605,
        "name": "STS (STANDARD TEST FOR SYPHILIS )",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 606,
        "name": "SWAB FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 607,
        "name": "SYNOVIAL FLUID FOR BIO-CHEMICAL ANALYSIS",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 608,
        "name": "SYNOVIAL FLUID FOR CELL COUNT",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 609,
        "name": "SYNOVIAL FLUID FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 610,
        "name": "T3 (TOTAL)",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 611,
        "name": "T3, T4",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 612,
        "name": "T4(Total)",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 613,
        "name": "T4,TSH",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 614,
        "name": "TACROLIMUS LEVELS",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 615,
        "name": "TAP WATER FOR CULTUTE AND SENSIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 616,
        "name": "TB GOLD GAMMA INTERFERON",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 617,
        "name": "TESTOSTERONE-FREE",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 618,
        "name": "TESTOSTERONE-TOTAL",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 619,
        "name": "THROAT SWAB FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 620,
        "name": "THROMBIN TIME (TT)",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 621,
        "name": "THYROGLOBULIN",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 622,
        "name": "THYROID AB (ANTI TPO & ANTI TG)",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 623,
        "name": "THYROID PROFILE (T3,T4,TSH)",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 624,
        "name": "THYROID PROFILE (T3,T4,TSH)",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 625,
        "name": "THYROID PROFILE(FT3,FT4,TSH)(TFT2)",
        "price": 800,
        "category": "General"
    },
    {
        "sno": 626,
        "name": "THYROID STIMULATING HORMONE (TSH)",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 627,
        "name": "THYROXINE - FREE (FT4)",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 628,
        "name": "TIP FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 629,
        "name": "TISSUE FOR BIOCHEMICAL ANALYSIS",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 630,
        "name": "TISSUE FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 631,
        "name": "TISSUE TRANSGLUTAMINASE ANTIBODY -IgA",
        "price": 1200,
        "category": "General"
    },
    {
        "sno": 632,
        "name": "TISSUE TRANSGLUTAMINASE ANTIBODY -IgG",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 633,
        "name": "TISSUE TRANSGLUTAMINASE ANTIBODY -IgM",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 634,
        "name": "TORCH PANEL IgG ( 5 PARAMETERS )",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 635,
        "name": "TORCH PANEL IgM ( 5 PARAMETERS )",
        "price": 3000,
        "category": "General"
    },
    {
        "sno": 636,
        "name": "TORCH PROFILE ( 10 PARAMETERS )",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 637,
        "name": "TORCH PROFILE ( 10 PARAMETERS )",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 638,
        "name": "TOTAL IGE",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 639,
        "name": "TOTAL IRON BINDING (TIBC)",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 640,
        "name": "TOTAL LEUCOCYTE COUNT (TC)",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 641,
        "name": "TOTAL PROTEINS (ALB, GLO)",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 642,
        "name": "TOXOPLASMA GONDII - IgG",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 643,
        "name": "TOXOPLASMA GONDII - IgM",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 644,
        "name": "TRACHEAL SECRETION FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 645,
        "name": "TRANSFERRIN SATURATION",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 646,
        "name": "Treponema Pallidum Haemagglutination Assay - Serum",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 647,
        "name": "Treponema Pallidum Haemagglutination Assay - Serum",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 648,
        "name": "TRIGLYCERIDES",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 649,
        "name": "TRIODOTHYRONINE - FREE (FT3)",
        "price": 400,
        "category": "General"
    },
    {
        "sno": 650,
        "name": "TRIPLE SCREEN (AFP,BHCG,ESTRIOL)",
        "price": 2500,
        "category": "General"
    },
    {
        "sno": 651,
        "name": "TROPONIN - I",
        "price": 2200,
        "category": "General"
    },
    {
        "sno": 652,
        "name": "TROPONIN - T (QUANTITATIVE)",
        "price": 2200,
        "category": "General"
    },
    {
        "sno": 653,
        "name": "TSH Receptor Antibodies",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 654,
        "name": "UMBILICAL SWAB FOR CULTURE  AND SENSIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 655,
        "name": "URIC ACID - FLUID",
        "price": 140,
        "category": "General"
    },
    {
        "sno": 656,
        "name": "URIC ACID (UA)",
        "price": 200,
        "category": "General"
    },
    {
        "sno": 657,
        "name": "URINARY PROTIENS ( 24 HOURS )",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 658,
        "name": "URINE BICARBONATES",
        "price": 600,
        "category": "General"
    },
    {
        "sno": 659,
        "name": "URINE FOR ALBUMIN (QUALITATIVE)",
        "price": 100,
        "category": "General"
    },
    {
        "sno": 660,
        "name": "URINE FOR CMV PCR",
        "price": 5000,
        "category": "General"
    },
    {
        "sno": 661,
        "name": "URINE FOR CULTURE AND SENSIVITY",
        "price": 800,
        "category": "General"
    },
    {
        "sno": 662,
        "name": "URINE FOR DNPH",
        "price": 900,
        "category": "General"
    },
    {
        "sno": 663,
        "name": "Urine for Dysmorphic",
        "price": 850,
        "category": "General"
    },
    {
        "sno": 664,
        "name": "URINE FOR FERRIC CHLORIDE",
        "price": 1600,
        "category": "General"
    },
    {
        "sno": 665,
        "name": "URINE FOR FUNGAL ELEMENTS",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 666,
        "name": "Urine For Ketones",
        "price": 300,
        "category": "General"
    },
    {
        "sno": 667,
        "name": "URINE FOR MUCOPOLYSACCHARIDES(MPS)",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 668,
        "name": "URINE FOR ORGANIC ACID QUANTITATIVE",
        "price": 6000,
        "category": "General"
    },
    {
        "sno": 669,
        "name": "URINE FOR PORPHYRINES",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 670,
        "name": "URINE FOR POTASSIUM",
        "price": 360,
        "category": "General"
    },
    {
        "sno": 671,
        "name": "URINE FOR SPECIFIC GRAVITY",
        "price": 150,
        "category": "General"
    },
    {
        "sno": 672,
        "name": "Urine for Succinylacetone",
        "price": 7000,
        "category": "General"
    },
    {
        "sno": 673,
        "name": "URINE FOR SUGAR",
        "price": 100,
        "category": "General"
    },
    {
        "sno": 674,
        "name": "Urine for uric acid",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 675,
        "name": "UROBILINOGEN",
        "price": 120,
        "category": "General"
    },
    {
        "sno": 676,
        "name": "VAGINAL SWAB FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 677,
        "name": "VALPROIC ACID (SODIUM VALPROATE)",
        "price": 1500,
        "category": "General"
    },
    {
        "sno": 678,
        "name": "VALVES FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 679,
        "name": "VARICELLA - IgG",
        "price": 2600,
        "category": "General"
    },
    {
        "sno": 680,
        "name": "VARICELLA - IgM",
        "price": 2600,
        "category": "General"
    },
    {
        "sno": 681,
        "name": "VITAMIN - A",
        "price": 3400,
        "category": "General"
    },
    {
        "sno": 682,
        "name": "VITAMIN - B12",
        "price": 800,
        "category": "General"
    },
    {
        "sno": 683,
        "name": "Vitamin B1(Thiamine)",
        "price": 7000,
        "category": "General"
    },
    {
        "sno": 684,
        "name": "VITAMIN B2 RIBOFLAVIN",
        "price": 2900,
        "category": "General"
    },
    {
        "sno": 685,
        "name": "VITAMIN D TOTAL 25, OH",
        "price": 1400,
        "category": "General"
    },
    {
        "sno": 686,
        "name": "VITAMIN E (Tocopherol)",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 687,
        "name": "Vitamin-C",
        "price": 5000,
        "category": "General"
    },
    {
        "sno": 688,
        "name": "VITAMIN-D3 1,25 DIHYDROXY CHOLECALCIFEROL",
        "price": 3500,
        "category": "General"
    },
    {
        "sno": 689,
        "name": "VMA ( 24 HOURS URINE )",
        "price": 4000,
        "category": "General"
    },
    {
        "sno": 690,
        "name": "VMA ( SPOT URINE )",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 691,
        "name": "VON WILLEBRAND FACTOR ANTIGEN",
        "price": 9500,
        "category": "General"
    },
    {
        "sno": 692,
        "name": "WATER FOR BACTERIAL ANALYSIS",
        "price": 2000,
        "category": "General"
    },
    {
        "sno": 693,
        "name": "WEIL FELIX",
        "price": 700,
        "category": "General"
    },
    {
        "sno": 694,
        "name": "WIDAL TEST (SLIDE METHOD)",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 695,
        "name": "WIDAL TEST (TUBE METHOD)",
        "price": 250,
        "category": "General"
    },
    {
        "sno": 696,
        "name": "WOUND SWAB FOR CULTURE & SENSITIVITY",
        "price": 1000,
        "category": "General"
    },
    {
        "sno": 697,
        "name": "Z AND N STAIN",
        "price": 500,
        "category": "General"
    },
    {
        "sno": 698,
        "name": "ZINC",
        "price": 2200,
        "category": "General"
    }
];
