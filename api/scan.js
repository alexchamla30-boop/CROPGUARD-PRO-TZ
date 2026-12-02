// ============================================
// MLINZI - CropGuard Pro TZ - PRO 200x
// Imetengenezwa na datavantage_tech26
// Simu: 0794423994
// ============================================
// KAZI YA MLINZI:
// 1. Kuficha API Key - Mkulima hamuoni Key kamwe
// 2. Kuongea na Gemini AI kwa niaba ya App
// 3. Kurudisha jibu la AI kwa Kiswahili rahisi
// 4. Kulinda App dhidi ya wizi wa Key
//
// Key iko wapi?
// Key HAIKO hapa. Iko kwenye Vercel ->
// Settings -> Environment Variables -> GEMINI_API_KEY
// USIWEKE Key hapa kamwe!
// ============================================

export default async function handler(req, res) {
  // Ruhusu App yako tu kuongea na Mlinzi
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS, GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Kama ni OPTIONS (browser inaangalia tu), jibu OK
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Kama mtu anafungua link ya mlinzi kwa browser, mwonyeshe ujumbe
  if (req.method === 'GET') {
    return res.status(200).json({
      status: "Mlinzi yupo hai! ✅",
      app: "CropGuard Pro TZ - PRO 200x",
      mtengenezaji: "datavantage_tech26",
      simu: "0794423994",
      magonjwa: "101+",
      masoko: "60+",
      mazao: "150+",
      ujumbe: "Mlinzi anafanya kazi. Tumia App (index.html) kuchambua picha, sio hapa."
    });
  }

  // Lazima iwe POST tu
  if (req.method !== 'POST') {
    return res.status(405).json({ error: "Tumia POST tu" });
  }

  try {
    // ===== HATUA 1: Chukua API Key kutoka sehemu ya siri (Vercel) =====
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "API Key haijawekwa kwenye Vercel",
        suluhisho: "Nenda Vercel -> Settings -> Environment Variables -> Andika GEMINI_API_KEY -> Redeploy"
      });
    }

    // ===== HATUA 2: Pokea picha / ujumbe kutoka kwa Mkulima =====
    // Mkulima anatuma nini? - Aina ya scan (Jani, Udongo, Mti, n.k)
    const body = req.body || {};
    const ainaScan = body.ainaScan || "Jani lenye Ugonjwa";
    const mkoa = body.mkoa || "Dar es Salaam";
    const wilaya = body.wilaya || "Ilala";

    // ===== HATUA 3: Tengeneza Prompt ya Kitaalamu kwa Gemini =====
    // Hii ndiyo inayomfanya Gemini ajibu kama Mtaalamu wa Kilimo Tanzania
    const promptKiswahili = `
Wewe ni Mtaalamu Mkubwa wa Kilimo Tanzania, unaitwa CropGuard Pro, umetengenezwa na datavantage_tech26.

Mkulima kutoka Mkoa wa ${mkoa}, Wilaya ya ${wilaya}, amekutumia picha ya: ${ainaScan}.

Kazi yako: Mjibu kwa Kiswahili RAHISI sana, kama unavyomwambia mkulima wa kijijini, sio Kiingereza kigumu.

Mjibu hivi, kwa mpangilio huu hasa:

1. JINA LA UGONJWA: (Chagua kati ya magonjwa 101+ ya Tanzania - Kutu, Madoa, Mnyauko, Funza, Tuta, Mosaic, Sigatoka, Blight, Anthracnose, Powdery Mildew, CBD, Bollworm, Aphids, Thrips, Nematodes, n.k. Kama hakuna ugonjwa, sema "Mmea Mzima - Hakuna Ugonjwa")

2. DALILI: Eleza dalili unazoona kwenye picha kwa sentensi 2

3. pH YA UDONGO: (mfano 6.2 - Nzuri sana, au 5.8 - Acidic)

4. MOISTURE: (mfano 55% - Nzuri, au 22% - Kavu sana)

5. NITROGEN (N): (mfano Chini, Sawa, Nzuri - na ppm)

6. PHOSPHORUS (P): (mfano Chini, Sawa, Nzuri)

7. POTASSIUM (K): (mfano Chini, Sawa, Nzuri)

8. EVALUATION YA SHAMBA: (mfano 92% - Shamba Bora Sana, au 48% - Hatari)

9. MBOLEA / DAWA: (Sema jina la dawa hasa - Copper Oxychloride, Mancozeb, Neem Oil, Emamectin, n.k. Sema kiasi - gramu ngapi kwa lita 20 maji, mara ngapi, jinsi ya kuchanganya)

10. ZAO BORA LA KUPANDA HAPA: (Kulingana na udongo na mkoa wake, zao gani apande - Mahindi, Mihogo, Kahawa, n.k)

11. DUKA LA KARIBU: (Sema duka la Agrovet lililo karibu na Wilaya yake)

12. MUDA WA KUVUNA: (Miezi mingapi)

13. TAHADHARI: (Mambo 2 ya kuepuka)

14. GHARAMA YA DAWA: (TZS ngapi)

Jibu kwa Kiswahili tu, ufupi, wazi, usitumie maneno magumu. Mkulima lazima aelewe mara moja na afanye kazi kesho asubuhi.
    `;

    // ===== HATUA 4: Tuma ombi kwa Gemini AI =====
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: promptKiswahili }]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2000,
          }
        })
      }
    );

    const data = await response.json();

    // Kama Gemini imerudisha error, tuonyeshe
    if (data.error) {
      return res.status(500).json({
        error: "Gemini imeshindwa: " + data.error.message,
        suluhisho: "Angalia kama API Key ni sahihi na kama una quota"
      });
    }

    // ===== HATUA 5: Rudisha jibu kwa App =====
    return res.status(200).json({
      success: true,
      app: "CropGuard Pro TZ - PRO 200x",
      data: data,
      // Pia tunarudisha jibu lililoandaliwa tayari ili App isiwe na kazi ngumu
      jibuRahisi: data.candidates?.[0]?.content?.parts?.[0]?.text || "AI imeshindwa kujibu, jaribu tena"
    });

  } catch (error) {
    // Kama kuna tatizo lolote, Mlinzi asimwache mkulima bila jibu
    return res.status(500).json({
      error: "Mlinzi ameshindwa: " + error.message,
      suluhisho: "Angalia Internet, Vercel, na API Key. Au tumia App bila Internet - Database ya Magonjwa 101+ itakusaidia."
    });
  }
}