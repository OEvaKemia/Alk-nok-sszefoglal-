/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mission } from '../types/game';

export const MISSIONS_DATA: Mission[] = [
  {
    id: 1,
    title: '1. küldetés – Szerkezet, homológsor és nómenklatúra',
    subtitle: 'Általános képlet, összetétel-meghatározás és szabályos elnevezések',
    caseDescription: 'A szerves kémiai kutatóintézet analitikai laboratóriumában egy ismeretlen szénhidrogén-minta azonosítását végzed. A vizsgálat első szakaszában az alkánok homológsorának törvényszerűségeit, a szénatomszám meghatározását és a pontos IUPAC nómenklatúrát kell alkalmaznod.',
    evidenceName: '1. BIZONYÍTÉK: Molekulatömeg és összegképlet',
    evidenceSummary: 'Az elemanalízis és a gőzsűrűség alapján a minta összegképlete C₅H₁₂ (M = 72,15 g/mol).',
    evidenceDetail: 'Az elemanalízis (w(C) = 83,24%, w(H) = 16,76%) és a nitrogéngázra vonatkoztatott relatív gőzsűrűség (d(N₂) = 2,57) igazolta: a telített aciklusos szénhidrogén moláris tömege 72,15 g/mol, összegképlete C₅H₁₂ (pentán izomercsalád).',
    evidenceBadge: 'C₅H₁₂',
    tasks: [
      {
        id: 'm1_t1',
        missionId: 1,
        taskNumber: 1,
        title: '1. Feladat: Alkilcsoportok és szénatomok rendűsége',
        type: 'matching',
        prompt: 'Párosítsd a szerves kémiában alapvető alkilcsoportok nevét a helyes szerkezeti képletükkel és a szabad vegyértékű szénatomjuk rendűségével!',
        caseNote: 'Az elágazó láncú alkánok szerkezetvizsgálatához elengedhetetlen a gyökök egzakt ismerete.',
        data: {
          pairs: [
            { id: 'p_iso', leftText: 'Izopropilcsoport', leftSub: 'Szekunder (2°) szénatomon a kötés', rightText: '–CH(CH₃)₂', rightSub: '1-metiletilcsoport' },
            { id: 'p_sec', leftText: 'szek-Butilcsoport', leftSub: 'Szekunder (2°) szénatomon a kötés', rightText: '–CH(CH₃)CH₂CH₃', rightSub: '1-metilpropilcsoport' },
            { id: 'p_tert', leftText: 'terc-Butilcsoport', leftSub: 'Tercier (3°) szénatomon a kötés', rightText: '–C(CH₃)₃', rightSub: '1,1-dimetiletilcsoport' },
            { id: 'p_isobut', leftText: 'Izobutilcsoport', leftSub: 'Primer (1°) szénatomon a kötés', rightText: '–CH₂CH(CH₃)₂', rightSub: '2-metilpropilcsoport' },
          ]
        },
        hintFirstTry: 'Figyeld meg a kötést létesítő szénatom rendűségét: a terc-butilcsoportban a kötő szén 3 másik szénhez kapcsolódik, míg az izobutilban a kötő szén primer, és a szomszédos szénen van az elágazás!',
        explanation: 'Az alkilgyökök pontos ismerete a nómenklatúra alapja. A terc-butilcsoportban (–C(CH₃)₃) a szabad vegyértékű szén tercier; az izopropilban (–CH(CH₃)₂) és a szek-butilban (–CH(CH₃)CH₂CH₃) szekunder; az izobutilcsoportban (–CH₂CH(CH₃)₂) pedig primer szénatom kapcsolódik a főlánchoz.'
      },
      {
        id: 'm1_t2',
        missionId: 1,
        taskNumber: 2,
        title: '2. Feladat: Összegképlet meghatározása gőzsűrűségből',
        type: 'fill_blank',
        prompt: 'Egy nyílt láncú telített szénhidrogén oxigéngázra (O₂) vonatkoztatott relatív sűrűsége d(O₂) = 2,25. Határozd meg a vegyület moláris tömegét, szénatomszámát és szabályos összegképletét!',
        caseNote: 'Laboratóriumi analitikai mérés: a gőzfázisú sűrűségmérés alapján M = d(O₂) · M(O₂), ahol M(O₂) = 32 g/mol.',
        data: {
          question: 'Melyik összegképlet tartozik a d(O₂) = 2,25 relatív sűrűségű alkánhoz?',
          options: [
            { id: 'opt_calc_a', text: 'C₅H₁₂ (M = 72 g/mol)', subtext: 'M = 2,25 · 32 = 72 g/mol → 14n + 2 = 72 → 14n = 70 → n = 5', isCorrect: true, explanationFeedback: 'Kiváló számítás! M = 2,25 · 32 = 72 g/mol; 14n + 2 = 72 egyenletből pontosan n = 5 adódik, ami a pentán.' },
            { id: 'opt_calc_b', text: 'C₄H₁₀ (M = 58 g/mol)', subtext: 'M = 58 g/mol → d(O₂) = 1,81', isCorrect: false, explanationFeedback: 'A bután (C₄H₁₀) moláris tömege 58 g/mol, sűrűsége oxigénre 58/32 = 1,81 lenne.' },
            { id: 'opt_calc_c', text: 'C₆H₁₄ (M = 86 g/mol)', subtext: 'M = 86 g/mol → d(O₂) = 2,69', isCorrect: false, explanationFeedback: 'A hexán (C₆H₁₄) moláris tömege 86 g/mol, oxigénre vonatkoztatott sűrűsége 86/32 = 2,69.' },
            { id: 'opt_calc_d', text: 'C₅H₁₀ (M = 70 g/mol)', subtext: 'Cikloalkán vagy alkén (nem aciklusos alkán)', isCorrect: false, explanationFeedback: 'A C₅H₁₀ képlet telítetlen vagy gyűrűs vegyület, általános képlete CₙH₂ₙ, nem nyílt láncú alkán!' }
          ]
        },
        hintFirstTry: 'Számold ki az alkán moláris tömegét: M = 2,25 · 32 = 72 g/mol. Mivel az alkánok általános képlete CₙH₂ₙ₊₂, a moláris tömeg 12n + 1(2n + 2) = 14n + 2!',
        explanation: 'A relatív gőzsűrűség képlete: d = M(alkán) / M(O₂). Ebből M(alkán) = 2,25 · 32 g/mol = 72 g/mol. Az aciklusos alkánok moláris tömege: M = 14n + 2. Tehát 14n + 2 = 72 → 14n = 70 → n = 5. A keresett összegképlet C₅H₁₂ (pentán izomercsalád).'
      },
      {
        id: 'm1_t3',
        missionId: 1,
        taskNumber: 3,
        title: '3. Feladat: Sztöchiometrikus oxigénigény szerinti rendezés',
        type: 'reorder',
        prompt: 'Rendezd a következő szénhidrogéneket 1 moljuk tökéletes elégetéséhez szükséges oxigén (O₂) mólszáma szerint NÖVEKVŐ sorrendbe!',
        caseNote: 'Az alkánok égési egyenlete: CₙH₂ₙ₊₂ + [(3n+1)/2] O₂ → n CO₂ + (n+1) H₂O.',
        data: {
          orderInstruction: 'Rendezd növekvő O₂-igény szerint [(3n+1)/2 mol O₂]:',
          reorderItems: [
            { id: 'r_ibut', name: '2-Metilpropán (C₄H₁₀)', formula: 'n = 4', subValue: '4 szénatomos elágazó alkán', correctIndex: 2 },
            { id: 'r_eth', name: 'Etán (C₂H₆)', formula: 'n = 2', subValue: '2 szénatomos telített alkán', correctIndex: 0 },
            { id: 'r_oct', name: '2,2,4-Trimetilpentán (C₈H₁₈)', formula: 'n = 8', subValue: '8 szénatomos izooktán', correctIndex: 4 },
            { id: 'r_prop', name: 'Propán (C₃H₈)', formula: 'n = 3', subValue: '3 szénatomos nyílt láncú alkán', correctIndex: 1 },
            { id: 'r_pent', name: '2-Metilbután (C₅H₁₂)', formula: 'n = 5', subValue: '5 szénatomos izopentán', correctIndex: 3 },
          ]
        },
        hintFirstTry: 'Az alkánok 1 móljának égésekor szükséges O₂ együtthatója (3n+1)/2. Minél nagyobb a szénatomszám (n), annál több oxigén szükséges az oxidációhoz!',
        explanation: 'Az alkánok égésének sztöchiometriája: (3n+1)/2 mol O₂ molekulánként. Sorrendben: Etán (n=2 → 3,5 mol O₂) < Propán (n=3 → 5 mol O₂) < 2-Metilpropán (n=4 → 6,5 mol O₂) < 2-Metilbután (n=5 → 8 mol O₂) < 2,2,4-Trimetilpentán (n=8 → 12,5 mol O₂).'
      },
      {
        id: 'm1_t4',
        missionId: 1,
        taskNumber: 4,
        title: '4. Feladat: IUPAC nómenklatúra és leghosszabb szénlánc',
        type: 'fix_error',
        prompt: 'Egy vegyület szerkezeti képlete: CH₃–CH(C₂H₅)–CH(CH₃)–CH₂–CH₂–CH₃. A laboráns a „2-etil-3-metil-hexán” nevet javasolta. Mi a vegyület szabályos, hibátlan IUPAC elnevezése?',
        caseNote: 'Klasszikus elnevezési hiba a szerves kémiában: a 2-es pozícióban lévő etilcsoport (–C₂H₅) kibontva meghosszabbítja az alapláncot!',
        data: {
          question: 'Mi a szabályos IUPAC név és a javítás indoklása?',
          options: [
            {
              id: 'iupac_corr_a',
              text: '3,4-dimetilheptán (a 2-es szénatomhoz kötődő etilcsoport a főlánc részévé válik: 7 szénatomos lánc, nem 6!)',
              subtext: 'A leghosszabb összefüggő szénlánc 7 szénatomos (heptán), a 3. és 4. helyzetben metilcsoportokkal',
              isCorrect: true,
              explanationFeedback: 'Tökéletes kémiai látásmód! Ha a 2-es szénatomhoz kapcsolódó etilcsoportot kibontjuk (–CH₂–CH₃), látható, hogy a leghosszabb főlánc 7 szénatomos (heptán), rajta a 3-as és 4-es helyzetben metilcsoportok találhatók: 3,4-dimetilheptán.'
            },
            {
              id: 'iupac_corr_b',
              text: '3-etil-2-metilhexán (csak az ábécésorrend és a számozás iránya volt hibás)',
              subtext: 'Hibás: a lánchossz nem 6; a 2-es pozícióban az etilcsoport főlánc-hosszabbodást jelent',
              isCorrect: false,
              explanationFeedback: 'Nem csupán számozási vagy ábécérendi hiba van: a 6 szénatomos hexán lánc nem a leghosszabb! Az etilcsoporttal együtt 7 szénatomos lánc (heptán) képezhető.'
            },
            {
              id: 'iupac_corr_c',
              text: '2,3-dietilpentán',
              subtext: 'Helytelen alaplánc és helyzetszámok',
              isCorrect: false,
              explanationFeedback: 'A pentán főlánc csupán 5 szénatomos, holott a molekulában 7 szénatomos összefüggő lánc is kiválasztható.'
            },
            {
              id: 'iupac_corr_d',
              text: '4-etil-5-metilhexán',
              subtext: 'Helytelen számozási irány és alaplánc',
              isCorrect: false,
              explanationFeedback: 'Ez az elnevezés sem a leghosszabb láncot veszi alapul, és a számozás is a magasabb helyzetszámok felől indulna.'
            }
          ]
        },
        hintFirstTry: 'Írd fel a képletet kiterítve: CH₃–CH(CH₂–CH₃)–CH(CH₃)–CH₂–CH₂–CH₃. A 2-es szénatomhoz kapcsolódó etilcsoport miatt a leghosszabb összefüggő szénlánc nem hexán (6), hanem heptán (7 szénatom)!',
        explanation: 'Az IUPAC nómenklatúra 1. alapszabálya szerint mindig a leghosszabb összefüggő szénláncot kell alapláncként választani. A 2-es szénatomhoz kapcsolódó etilcsoportot (–CH₂–CH₃) kibontva a leghosszabb lánc 7 tagú (heptán): CH₃–CH₂–CH(CH₃)–CH(CH₃)–CH₂–CH₂–CH₃. A számozást a bal oldalról kezdve a legkisebb helyzetszámok adódnak (3,4-dimetilheptán: 3+4=7). A „2-etil-3-metil-hexán” név alapvető hibája, hogy a 2-es pozícióban lévő etilcsoport automatikusan meghosszabbítja az alapláncot egy szénatommal.'
      }
    ]
  },
  {
    id: 2,
    title: '2. küldetés – Konstitúciós izoméria és szénváz-analízis',
    subtitle: 'Láncizoméria, szénatomok rendűsége és térbeli szimmetria',
    caseDescription: 'A C₅H₁₂ összegképlethez három konstitúciós izomer tartozik. A fizikai és szerkezeti adatok alapján szét kell választanunk a pentán, a 2-metilbután és a 2,2-dimetilpropán molekuláit, és igazolnunk kell a minta belső szerkezetét.',
    evidenceName: '2. BIZONYÍTÉK: Kvaterner szénatom és Td szimmetria',
    evidenceSummary: 'A mintában kizárólag primer és kvaterner szénatomok találhatók, szekunder vagy tercier szénatom nincs.',
    evidenceDetail: 'A szerkezeti analízis kimutatta: a molekula egyetlen központi kvaterner szénatomot és négy szimmetrikus primer metilcsoportot tartalmaz (szekunder vagy tercier szénatom nincs): ez a 2,2-dimetilpropán (neopentán) kézjegye.',
    evidenceBadge: 'C(CH₃)₄',
    tasks: [
      {
        id: 'm2_t1',
        missionId: 2,
        taskNumber: 1,
        title: '1. Feladat: C₆H₁₄ izomerek száma és rendűsége',
        type: 'visual_identify',
        prompt: 'A hexánnak (C₆H₁₄) öt konstitúciós izomerje létezik. Melyik izomer az, amelynek szénváza KIZÁRÓLAG primer (1°) és tercier (3°) szénatomokból épül fel, és nem tartalmaz sem szekunder, sem kvaterner szénatomot?',
        caseNote: 'Az izomerek rendűségi elemzése a szerkezetkutatás alapvető módszere.',
        data: {
          visualType: 'pentane_isomers',
          question: 'Melyik C₆H₁₄ alkán tartalmaz csak primer és tercier szénatomokat?',
          options: [
            {
              id: 'hex_iso_a',
              text: '2,3-dimetilbután: (CH₃)₂CH–CH(CH₃)₂',
              subtext: '4 db primer (–CH₃) és 2 db tercier (>CH–) szénatom',
              isCorrect: true,
              explanationFeedback: 'Pontos szerkezeti analízis! A 2,3-dimetilbutánban 4 metilcsoport (primer) és 2 metincsoport (tercier) található, szekunder –CH₂– csoport nincs a molekulában.'
            },
            {
              id: 'hex_iso_b',
              text: '2,2-dimetilbután: CH₃–C(CH₃)₂–CH₂–CH₃',
              subtext: 'Tartalmaz kvaterner és szekunder szénatomot is',
              isCorrect: false,
              explanationFeedback: 'A 2,2-dimetilbután tartalmaz egy kvaterner szénatomot (–C(CH₃)₂–) és egy szekunder szénatomot (–CH₂–), nem felel meg a feltételnek.'
            },
            {
              id: 'hex_iso_c',
              text: '2-metilpentán: (CH₃)₂CH–CH₂–CH₂–CH₃',
              subtext: 'Tartalmaz szekunder szénatomokat',
              isCorrect: false,
              explanationFeedback: 'A 2-metilpentánban 2 darab szekunder szénatom (–CH₂–CH₂–) is található.'
            },
            {
              id: 'hex_iso_d',
              text: 'n-Hexán: CH₃–(CH₂)₄–CH₃',
              subtext: 'Csak primer és szekunder szénatomokból áll',
              isCorrect: false,
              explanationFeedback: 'Az n-hexánban csak 2 primer és 4 szekunder szénatom van, tercier szénatom egyáltalán nincs benne.'
            }
          ]
        },
        hintFirstTry: 'Rajzold fel a 2,3-dimetilbutánt: CH₃–CH(CH₃)–CH(CH₃)–CH₃. Hány szénatomhoz kapcsolódnak a szénatomok?',
        explanation: 'A 2,3-dimetilbután szerkezete: a főlánc két középső szénatomja 3-3 másik szénhez kapcsolódik (tehát 2 db tercier szénatom), míg a 4 db perifériás metilcsoport mindegyike 1 másik szénhez kötődik (tehát 4 db primer szénatom). Szekunder (2°) és kvaterner (4°) szénatomot nem tartalmaz.'
      },
      {
        id: 'm2_t2',
        missionId: 2,
        taskNumber: 2,
        title: '2. Feladat: C₅H₁₂ izomerek és szénatom-rendűségek',
        type: 'matching',
        prompt: 'Párosítsd a C₅H₁₂ összegképletű alkánok izomerjeit a szénatomjaik pontos rendűségi összetételével!',
        caseNote: 'A három pentán-izomer eltérő szénváz-topológiája meghatározza az egész reakciókészséget.',
        data: {
          pairs: [
            { id: 'p_pent_rend', leftText: 'n-Pentán', leftSub: 'Normál egyenes szénlánc', rightText: '2 db primer (1°) és 3 db szekunder (2°) C', rightSub: 'CH₃–CH₂–CH₂–CH₂–CH₃' },
            { id: 'p_iso_rend', leftText: '2-Metilbután (izopentán)', leftSub: 'Egyszeresen elágazó lánc', rightText: '3 db primer (1°), 1 db szekunder (2°) és 1 db tercier (3°) C', rightSub: 'CH₃–CH(CH₃)–CH₂–CH₃' },
            { id: 'p_neo_rend', leftText: '2,2-Dimetilpropán (neopentán)', leftSub: 'Kétszeresen elágazó gömbszerű váz', rightText: '4 db primer (1°) és 1 db kvaterner (4°) C', rightSub: 'C(CH₃)₄' },
            { id: 'p_ib_rend', leftText: '2-Metilpropán (izobután)', leftSub: 'C₄H₁₀ elágazó izomer', rightText: '3 db primer (1°) és 1 db tercier (3°) C', rightSub: 'CH(CH₃)₃' }
          ]
        },
        hintFirstTry: 'A neopentánban a központi szénatomhoz 4 metilcsoport kötődik, így az kvaterner (4°), hidrogént nem tartalmaz!',
        explanation: 'A szénatomok rendűsége a C₅H₁₂ izomerekben:\n• n-pentán: 2 primer (–CH₃) és 3 szekunder (–CH₂–)\n• 2-metilbután: 3 primer (–CH₃), 1 szekunder (–CH₂–) és 1 tercier (>CH–)\n• 2,2-dimetilpropán: 4 primer (–CH₃) és 1 kvaterner (>C<).'
      },
      {
        id: 'm2_t3',
        missionId: 2,
        taskNumber: 3,
        title: '3. Feladat: Az oktán (C₈H₁₈) konstitúciós izomerjei és szénatom-rendűsége',
        type: 'fix_error',
        prompt: 'Az oktánnak (C₈H₁₈) összesen 18 konstitúciós izomerje létezik. A laboráns azt állította: „Bármelyik oktán-izomert választjuk, a szénvázban nem létezhet egyszerre kvaterner és tercier szénatom is.” Melyik elágazó C₈H₁₈ izomer cáfolja meg ezt az állítást úgy, hogy a szénváza 1 kvaterner, 1 tercier, 1 szekunder és 5 primer szénatomot tartalmaz (egyben a 100-as oktánszám-etalon)?',
        caseNote: 'A C₈H₁₈ összegképletű alkánok 18 konstitúciós izomerje különböző mértékben elágazó szénvázakat képez.',
        data: {
          question: 'Melyik oktán-izomer szénvázában található egyszerre kvaterner (4°), tercier (3°), szekunder (2°) és primer (1°) szénatom is?',
          options: [
            {
              id: 'oct_iso_a',
              text: '2,2,4-Trimetilpentán („izooktán”): szénvázában 1 kvaterner, 1 tercier, 1 szekunder és 5 primer szénatom található!',
              subtext: 'CH₃–C(CH₃)₂–CH₂–CH(CH₃)–CH₃ (C2 kvaterner, C4 tercier, C3 szekunder, 5 metilcsoport primer)',
              isCorrect: true,
              explanationFeedback: 'Tökéletes szerkezeti analízis! A 2,2,4-trimetilpentánban (izooktán) a 2-es szénatom kvaterner (4 másik C-hez kötődik), a 4-es szénatom tercier (3 C-hez), a 3-as szénatom szekunder (2 C-hez), az öt metilcsoport szénatomja pedig mind primer (1°). Összesen: 1 + 1 + 1 + 5 = 8 szénatom.'
            },
            {
              id: 'oct_iso_b',
              text: 'n-Oktán: CH₃–(CH₂)₆–CH₃',
              subtext: 'Normál egyenes lánc: csak 2 primer és 6 szekunder szénatomot tartalmaz',
              isCorrect: false,
              explanationFeedback: 'Az n-oktán egyenes láncú molekula, kizárólag 2 db primer és 6 db szekunder szénatom építi fel, kvaterner vagy tercier szénatom egyáltalán nincs benne.'
            },
            {
              id: 'oct_iso_c',
              text: '2,2,3,3-Tetrametilbután: (CH₃)₃C–C(CH₃)₃',
              subtext: 'Két szomszédos kvaterner szénatom és 6 primer metilcsoport, szekunder és tercier szén nélkül',
              isCorrect: false,
              explanationFeedback: 'A 2,2,3,3-tetrametilbután a leginkább elágazó oktán-izomer, de csak 2 kvaterner és 6 primer szénatomot tartalmaz, tercier és szekunder szénatom nincs a vázában.'
            },
            {
              id: 'oct_iso_d',
              text: '2,5-Dimetilhexán: (CH₃)₂CH–CH₂–CH₂–CH(CH₃)₂',
              subtext: 'Kétszeresen elágazó lánc: 4 primer, 2 szekunder és 2 tercier szénatommal',
              isCorrect: false,
              explanationFeedback: 'A 2,5-dimetilhexánban 2 db tercier szénatom van, de kvaterner szénatomot nem tartalmaz.'
            }
          ]
        },
        hintFirstTry: 'Rajzold fel a 2,2,4-trimetilpentánt: a pentán főlánc 2-es szénatomjához 2 metilcsoport kapcsolódik (kvaterner szén), a 4-es szénatomjához pedig 1 metilcsoport (tercier szén)!',
        explanation: 'Az oktánnak (C₈H₁₈) 18 konstitúciós izomerje létezik. A 2,2,4-trimetilpentán („izooktán”, a motorhajtóanyagok 100-as kompressziótűrési etalonja) különleges szénvázzal rendelkezik:\n• 1 db kvaterner szénatom (a 2-es szén: >C<)\n• 1 db tercier szénatom (a 4-es szén: >CH–)\n• 1 db szekunder szénatom (a 3-as szén: –CH₂–)\n• 5 db primer szénatom (az öt darab –CH₃ metilcsoport)\nÍgy mind a négyféle rendűségű szénatom megtalálható egyetlen molekulában!'
      },
      {
        id: 'm2_t4',
        missionId: 2,
        taskNumber: 4,
        title: '4. Feladat: Tetraéderes szén és vegyértékszögek',
        type: 'visual_identify',
        prompt: 'Az alkánok szénatomjai sp³ hibridállapotúak. Milyen térbeli elrendeződés és vegyértékszög jellemzi a 2,2-dimetilpropán kvaterner szénatomját a hozzá kapcsolódó négy metilcsoporttal?',
        caseNote: 'A szénatom vegyértékhéj-elektronpár taszítási (VSEPR) modellje.',
        data: {
          visualType: 'quaternary_carbon',
          question: 'Milyen geometria alakul ki a kvaterner szénatom körül?',
          options: [
            {
              id: 'tetr_a',
              text: 'Szabályos tetraéderes geometria, 109° 28\' (109,5°) vegyértékszögekkel',
              subtext: '4 ekvivalens sp³ hibridpálya minimális elektron-taszítással',
              isCorrect: true,
              explanationFeedback: 'Tökéletes elméleti tudás! A 4 kötő elektronpár szabályos tetraéder csúcsai felé mutat, a szög 109° 28\'.'
            },
            {
              id: 'tetr_b',
              text: 'Síknégyzetes geometria, 90°-os vegyértékszögekkel',
              subtext: 'A síknégyzetes alak átmenetifém-komplexekre jellemző',
              isCorrect: false,
              explanationFeedback: 'A szénatom sosem képez síknégyzetes geometriát sp³ hibridizáció mellett, a 90°-os szögben az elektronpárok taszítása túl nagy lenne.'
            },
            {
              id: 'tetr_c',
              text: 'Trigonális bipiramisos geometria, 120° és 90°-os szögekkel',
              subtext: '5 elektronpár esetén fordul elő (pl. PCl₅)',
              isCorrect: false,
              explanationFeedback: 'A trigonális bipiramis 5 elektronpárt feltételez (sp³d hibridizáció), a szén vegyértékhéján csak 4 pálya van.'
            },
            {
              id: 'tetr_d',
              text: 'Lineáris elrendeződés, 180°-os kötésszöggel',
              subtext: 'sp hibridizációra jellemző (alkinek, pl. acetilén)',
              isCorrect: false,
              explanationFeedback: 'A 180°-os szög sp hibridizációra (alkinek) jellemző, nem telített alkánokra.'
            }
          ]
        },
        hintFirstTry: 'A szénatom 4 szigma-kötést létesít, nemkötő elektronpárja nincs. A VSEPR elmélet szerint 4 egyenértékű kötőpár szabályos tetraédert alkot.',
        explanation: 'Az alkánokban minden szénatom sp³ hibridállapotú. Négy egyenértékű szigma-kötés terjed ki a térben, amelyek egymástól a lehető legtávolabb, egy szabályos tetraéder csúcsai felé mutatnak. A kötésszög a szabályos tetraéderes szög: 109° 28\' (~109,5°).'
      }
    ]
  },
  {
    id: 3,
    title: '3. küldetés – Forráspont, rácsszerkezet és diszperziós erők',
    subtitle: 'London-féle kölcsönhatások, molekuláris érintkezési felület és kristályrács-energia',
    caseDescription: 'A laboratóriumi analitika egyik legfontosabb fizikai paramétere a fázisátalakulási hőmérséklet. A pentán izomerei azonos moláris tömegük (72,15 g/mol) ellenére meglepő termodinamikai tulajdonságokat mutatnak mind forráspontjukban, mind olvadáspontjukban.',
    evidenceName: '3. BIZONYÍTÉK: Termodinamikai fázisállandók',
    evidenceSummary: 'Forráspont: +9,5 °C; Olvadáspont: -16,6 °C (szobahőmérsékleten gáz, de könnyen kristályosodó rács).',
    evidenceDetail: 'A minta forráspontja (+9,5 °C) kizárja az n-pentánt (+36,1 °C) és a 2-metilbutánt (+27,8 °C). Továbbá a neopentán olvadáspontja rendkívül magas (-16,6 °C az n-pentán -129,7 °C-ával szemben), ami a gömbszimmetrikus molekulák szilárd rácsba illeszkedésének közvetlen bizonyítéka.',
    evidenceBadge: '+9,5 °C / -16,6 °C',
    tasks: [
      {
        id: 'm3_t1',
        missionId: 3,
        taskNumber: 1,
        title: '1. Feladat: Oldékonyság és sűrűség törvényszerűségei',
        type: 'matching',
        prompt: 'Párosítsd az alkánok alapvető fizikai és fázistulajdonságait a mögöttük álló fizikai-kémiai törvényszerűségekkel!',
        caseNote: 'Az apoláris szerves oldószerek és a víz kölcsönhatása alapvető a laboratóriumi extrakcióban.',
        data: {
          pairs: [
            { id: 'p_dens', leftText: 'Sűrűség (ρ = 0,62–0,79 g/cm³)', leftSub: 'Kisebb, mint a vízé', rightText: 'Mindig a vízfázis tetején úsznak', rightSub: 'Nem elegyedő fázisok elválása felül' },
            { id: 'p_sol_w', leftText: 'Vízoldékonyság', leftSub: 'Gyakorlatilag oldhatatlanok', rightText: 'Nem képesek hidrogénkötést létesíteni', rightSub: 'Apoláris C–C és kis polaritású C–H kötések' },
            { id: 'p_sol_org', leftText: 'Szerves oldékonyság', leftSub: 'Kitűnően oldódnak apoláris fázisban', rightText: '„Hasonló a hasonlót oldja” elv (Similia similibus solvuntur)', rightSub: 'Éterben, benzolban, kloroformban korlátlanul elegyednek' },
            { id: 'p_inter', leftText: 'Molekulák közötti kohézió', leftSub: 'Apoláris molekulák vonzása', rightText: 'London-féle diszperziós kölcsönhatások', rightSub: 'Pillanatnyi és indukált dipólusok vonzása' }
          ]
        },
        hintFirstTry: 'Az alkánok apoláris vegyületek, sűrűségük nem haladja meg a 0,8 g/cm³-t, ezért a víz felszínén réteget képeznek, és nem tudnak a víz hidrogénkötés-rendszerébe integrálódni.',
        explanation: 'Az alkánok tiszta apoláris szénhidrogének. Mivel sűrűségük lényegesen kisebb a vízénél (~0,65–0,78 g/cm³), vízzel összerázva a felső fázist alkotják. A víz erős hidrogénkötéseit nem tudják megbontani, ezért vízben oldhatatlanok, de apoláris szerves közegekben kiválóan oldódnak.'
      },
      {
        id: 'm3_t2',
        missionId: 3,
        taskNumber: 2,
        title: '2. Feladat: A pentán izomerek forráspont-sorrendje',
        type: 'reorder',
        prompt: 'Rendezd a három C₅H₁₂ izomert forráspontjuk szerint NÖVEKVŐ sorrendbe (a legalacsonyabb forráspontútól a legmagasabbig)!',
        caseNote: 'A laboratóriumi desztilláció során az elágazások száma határozza meg a párlat távozási sorrendjét.',
        data: {
          orderInstruction: 'Rendezd a pentán izomereket NÖVEKVŐ forráspont szerint (legalacsonyabb forráspontú legfelül):',
          reorderItems: [
            { id: 'boil_neo', name: '2,2-Dimetilpropán (neopentán)', formula: 'C(CH₃)₄', subValue: 'Kétszeresen elágazó gömbszerű váz, minimális felület, leggyengébb London erők', correctIndex: 0 },
            { id: 'boil_iso', name: '2-Metilbután (izopentán)', formula: 'CH₃CH(CH₃)CH₂CH₃', subValue: 'Egyszeresen elágazó aszimmetrikus lánc, közepes diszperziós kölcsönhatás', correctIndex: 1 },
            { id: 'boil_np', name: 'n-Pentán', formula: 'CH₃(CH₂)₃CH₃', subValue: 'Kiterjedt normál egyenes lánc, maximális molekuláris felület, legerősebb vonzóerők', correctIndex: 2 }
          ]
        },
        hintFirstTry: 'A leginkább elágazó gömbszerű neopentán külső felülete a legkisebb, így forráspontja a legalacsonyabb; a kiterjedt láncú n-pentáné a legmagasabb!',
        explanation: 'A forráspontok sorrendje: 2,2-dimetilpropán (+9,5 °C) < 2-metilbután (+27,8 °C) < n-pentán (+36,1 °C). Azonos moláris tömeg mellett a lánc elágazódása csökkenti a molekula külső érintkezési felületét, gyengíti a diszperziós vonzóerőket, így a forráspont csökken.'
      },
      {
        id: 'm3_t3',
        missionId: 3,
        taskNumber: 3,
        title: '3. Feladat: A neopentán meglepően magas olvadáspontjának oka',
        type: 'reasoning',
        prompt: 'Míg a neopentán forráspontja (+9,5 °C) lényegesen alacsonyabb az n-pentánénál (+36,1 °C), addig olvadáspontja (-16,6 °C) rendkívül magas az n-pentánhoz (-129,7 °C) képest! Mi a pontos termodinamikai és szerkezeti magyarázata ennek a jelenségnek?',
        caseNote: 'Az olvadáspont a szilárd kristályrács stabilitását, a forráspont a folyadékfázis kohézióját tükrözi.',
        data: {
          question: 'Miért olvad a neopentán több mint 110 °C-kal magasabb hőmérsékleten, mint az n-pentán?',
          options: [
            {
              id: 'cryst_a',
              text: 'A neopentán gömbszerű, tetraéderes szimmetriája révén rendkívül szorosan és mereven tud illeszkedni a szilárd kristályrácsba (magas rácsenergia), így a kristályrács megbontásához jóval magasabb hőmérséklet szükséges!',
              subtext: 'Nagyfokú molekulaszimmetria → kompakt kristályrács → magas olvadáspont',
              isCorrect: true,
              explanationFeedback: 'Zseniális fizikai-kémiai következtetés! A gömbszimmetrikus molekulák kiválóan kristályosodnak (magas rácsenergia), ezért a neopentán már -16,6 °C-on szilárdul meg, míg az n-pentán flexibilis zig-zag lánca csak -129,7 °C-on tud kristályrácsba fagyni.'
            },
            {
              id: 'cryst_b',
              text: 'A neopentánban kovalens kötések tartják össze a kristályrácsot, míg az n-pentánban nincsenek kötések.',
              subtext: 'Tévhit: mindkettő molekularácsos anyag',
              isCorrect: false,
              explanationFeedback: 'Mindkét vegyület molekularácsos szilárd testet alkot, nem atomrácsosak.'
            },
            {
              id: 'cryst_c',
              text: 'A neopentán szilárd állapotban ionos kötéssé alakul át a kvaterner szénatom polarizációja miatt.',
              subtext: 'Alkánokban nincs ionos kötés',
              isCorrect: false,
              explanationFeedback: 'Az alkánok tisztán kovalens kötésű vegyületek, sosem képeznek ionos rácsot.'
            },
            {
              id: 'cryst_d',
              text: 'Az n-pentán sokkal gyorsabban forr el, ezért nem tud megfagyni.',
              subtext: 'A forráspont és olvadáspont független fázishatárok',
              isCorrect: false,
              explanationFeedback: 'A forrás és a fagyás két különböző halmazállapot-változás, az olvadáspont kizárólag a szilárd kristályrács és a folyadékfázis közötti egyensúlyt jelenti.'
            }
          ]
        },
        hintFirstTry: 'Gondolj a gömbök szoros illeszkedésére egy dobozban a kusza kötelekhez képest! A gömbszerű neopentán molekulák könnyedén, szabályos és stabil kristályrácsba rendeződnek.',
        explanation: 'Ez a szerves kémia egyik klasszikus tanulsága: az olvadáspont a kristályrács szimmetriájától és rendezettségétől függ. A neopentán kompakt, gömbszerű tetraédere szilárd állapotban rendkívül szorosan és mereven épül be a kristályrácsba, így rácsenergiája nagy (op: -16,6 °C). Az n-pentán ezzel szemben flexibilis lánc, amely nehezen rendeződik rácsba (op: -129,7 °C). Folyadékállapotban viszont már nincs kristályrács, ott csak a felületi érintkezés számít, ezért a neopentán forráspontja alacsonyabb.'
      },
      {
        id: 'm3_t4',
        missionId: 3,
        taskNumber: 4,
        title: '4. Feladat: Halmazállapot 20 °C-on és az illékonyság dedukciója',
        type: 'visual_identify',
        prompt: 'A laboratórium 20 °C-os szobahőmérsékletén a zárt nyomásálló ampullából kiengedett C₅H₁₂ izomerminta normál légköri nyomásra (1 atm) kerülve azonnal színtelen gázzá alakul. Melyik konstitúciós izomerről van szó, és mi a jelenség molekuláris oka?',
        caseNote: 'Feltétel: a forráspontnak alacsonyabbnak kell lennie a 20 °C-os szobahőmérsékletnél a molekulaszerkezet alapján.',
        data: {
          visualType: 'pentane_isomers',
          question: 'A szerkezet és a diszperziós vonzóerők alapján melyik C₅H₁₂ izomer forráspontja esik a 20 °C-os szobahőmérséklet alá (szobahőmérsékleten gáz)?',
          options: [
            {
              id: 'det_neo',
              text: '2,2-Dimetilpropán (neopentán)',
              subtext: 'A gömbszimmetrikus forma miatt minimális a külső érintkezési felülete, a leggyengébbek a diszperziós erők, ezért forráspontja (+9,5 °C) szobahőmérséklet alatt van',
              isCorrect: true,
              explanationFeedback: 'Kiváló elméleti dedukció! A neopentán forráspontja +9,5 °C, ezért normál szobahőmérsékleten azonnal gázzá válik, míg az izopentán (+27,8 °C) és az n-pentán (+36,1 °C) folyadékok.'
            },
            {
              id: 'det_iso',
              text: '2-Metilbután (izopentán)',
              subtext: 'Kevésbé elágazó, közepes felületi kohéziója révén szobahőmérsékleten stabil folyadék',
              isCorrect: false,
              explanationFeedback: 'Az izopentán forráspontja 27,8 °C, 20 °C-on még folyékony halmazállapotú.'
            },
            {
              id: 'det_np',
              text: 'n-Pentán',
              subtext: 'A leghosszabb normál szénlánc miatt legerősebb a molekulák közötti kohézió, magasabb forráspontú folyadék',
              isCorrect: false,
              explanationFeedback: 'Az n-pentán forráspontja 36,1 °C, 20 °C-on stabil folyadék.'
            }
          ]
        },
        hintFirstTry: 'Gondolj a molekulák alakjára: a gömbszerű forma csökkenti a felületet, gyengíti a diszperziós vonzóerőket, ezért a forráspont a legalacsonyabb lesz!',
        explanation: 'Az egyetlen pentán izomer, amelynek forráspontja a normál szobahőmérséklet (20 °C) alatt van (+9,5 °C), a 2,2-dimetilpropán. Erősen elágazó, gömbszerű tetraéderes alkata miatt a molekulák közötti London-féle diszperziós erők gyengék, így 20 °C-on gáz halmazállapotú.'
      }
    ]
  },
  {
    id: 4,
    title: '4. küldetés – Az alkánok kémiai reakciói és az égés sztöchiometriája',
    subtitle: 'Szubsztitúció, izomerizáció, krakkolás, dehidrogénezés és oxidáció',
    caseDescription: 'Az alkánok reakciói magas aktiválási energiát igényelnek: halogénezési szubsztitúció, izomerizáció, termikus hasítás (krakkolás és dehidrogénezés), valamint exoterm égés. A reakciótermékek közvetlenül tükrözik a szénváz felépítését.',
    evidenceName: '4. BIZONYÍTÉK: Szelektív monoklórozási profil',
    evidenceSummary: 'Fotokémiai monoklórozásakor a mintából KIZÁRÓLAG EGYETLEN monoklór-származék képződik.',
    evidenceDetail: 'A fotokémiai monoklórozási kísérlet kimutatta: a minta UV-fénnyel végzett monoklórozásakor 100%-ban 1-klór-2,2-dimetilpropán (neopentil-klorid) képződik: CH₃–C(CH₃)₂–CH₃ + Cl₂ → CH₃–C(CH₃)₂–CH₂Cl + HCl. Izomer termékek hiánya bizonyítja, hogy a kiindulási molekula mind a 4 metilcsoportja teljesen egyenértékű primer szénatomokhoz tartozik.',
    evidenceBadge: '1 monoklór-termék',
    tasks: [
      {
        id: 'm4_t1',
        missionId: 4,
        taskNumber: 1,
        title: '1. Feladat: Égési egyenlet sztöchiometrikus rendezése',
        type: 'equation_balance',
        prompt: 'Állítsd be a legkisebb egész együtthatókat a propán (C₃H₈) tökéletes égésének egyenletében!',
        caseNote: 'Sztöchiometriai mérleg: a bal és jobb oldali atomok száma pontosan meg kell egyezzen.',
        data: {
          equation: {
            reactants: [
              { formula: 'C₃H₈', correctCoeff: 1, name: 'Propán' },
              { formula: 'O₂', correctCoeff: 5, name: 'Oxigén' }
            ],
            products: [
              { formula: 'CO₂', correctCoeff: 3, name: 'Szén-dioxid' },
              { formula: 'H₂O', correctCoeff: 4, name: 'Víz' }
            ]
          }
        },
        hintFirstTry: 'A propán 3 szénatomjából 3 CO₂ képződik, 8 hidrogénjéből 4 H₂O. A termékoldalon összesen (3·2 + 4·1) = 10 oxigénatom van, amihez 5 O₂ molekula szükséges!',
        explanation: 'Az alkánok tökéletes égésének sztöchiometriája: 1 C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O + Q. A szénatomok (3 = 3), hidrogénatomok (8 = 4·2) és oxigénatomok (5·2 = 3·2 + 4·1 = 10) mérlege hibátlanul zárt.'
      },
      {
        id: 'm4_t2',
        missionId: 4,
        taskNumber: 2,
        title: '2. Feladat: Az alkánok jellegzetes reakcióegyenletei',
        type: 'matching',
        prompt: 'Párosítsd az alkánok legfontosabb kémiai reakciótípusait a megfelelő szerves kémiai reakcióegyenlettel!',
        caseNote: 'Az alkánok négy alapvető reakciótípusa a középiskolai tantervben: szubsztitúció (halogénezés), izomerizáció, krakkolás (C–C hasadás) és dehidrogénezés (C–H hasadás).',
        data: {
          pairs: [
            { id: 'rx_sub', leftText: 'Halogénezési szubsztitúció', leftSub: 'Metán klórozása fény (hν) hatására', rightText: 'CH₄ + Cl₂ → CH₃Cl + HCl', rightSub: 'Klórmetán és hidrogén-klorid képződése' },
            { id: 'rx_isom', leftText: 'Izomerizáció', leftSub: 'n-Bután átalakulása izobutánná (AlCl₃ katalizátor, 50–100 °C)', rightText: 'CH₃–CH₂–CH₂–CH₃ → CH₃–CH(CH₃)–CH₃', rightSub: 'Normál szénláncból elágazó izoalkán keletkezik' },
            { id: 'rx_crack', leftText: 'Krakkolás (termikus hasítás)', leftSub: 'Bután hőbontása C–C kötéshasadással', rightText: 'C₄H₁₀ → CH₄ + C₃H₆', rightSub: 'Rövidebb szénláncú alkán (metán) és alkén (propén) keletkezik' },
            { id: 'rx_dehyd', leftText: 'Dehidrogénezés', leftSub: 'Bután hidrogénvesztése C–H kötéshasadással (hő és katalizátor)', rightText: 'C₄H₁₀ → C₄H₈ + H₂', rightSub: 'Telítetlen alkén (butén) és hidrogéngáz keletkezik' }
          ]
        },
        hintFirstTry: 'A szubsztitúciónál H-t cserélünk halogénre (CH₄ → CH₃Cl). Az izomerizációban az összegképlet nem változik, csak a lánc ágazik el. A krakkolásnál C–C kötés hasad (alkán + alkén képződik), a dehidrogénezésnél hidrogéngáz (H₂) válik le!',
        explanation: 'Az alkánok négy alapvető reakciótípusa a 10. osztályos tanterv szerint:\n• Szubsztitúció (halogénezés): CH₄ + Cl₂ → CH₃Cl + HCl (egy H atomot klóratom helyettesít)\n• Izomerizáció: n-bután → izobután (AlCl₃ katalizátor jelenlétében)\n• Krakkolás: C₄H₁₀ → CH₄ + C₃H₆ (C–C kötések felszakadása révén kisebb alkán és alkén képződik)\n• Dehidrogénezés: C₄H₁₀ → C₄H₈ + H₂ (C–H kötések hasadásával H₂ távozik és alkén keletkezik).'
      },
      {
        id: 'm4_t3',
        missionId: 4,
        taskNumber: 3,
        title: '3. Feladat: Érettségi számítási feladat – Égési levegőigény és terméktömeg',
        type: 'fill_blank',
        prompt: '5,80 g normál butánt (C₄H₁₀, M = 58,0 g/mol) tökéletesen elégetünk. Számítsd ki a reakcióhoz szükséges normálállapotú levegő (20 térfogatszázalék O₂) minimális térfogatát és a keletkező víz tömegét! (Adatok: M(H₂O) = 18,0 g/mol, Vₘ = 22,4 L/mol)',
        caseNote: 'Romániai érettségi (Bacalaureat) típuspélda: C₄H₁₀ + 6,5 O₂ → 4 CO₂ + 5 H₂O.',
        data: {
          question: 'Mekkora a szükséges levegő normálállapotú térfogata és a keletkező víz tömege?',
          options: [
            {
              id: 'calc_but_a',
              text: '72,8 liter levegő és 9,00 gramm H₂O',
              subtext: '0,10 mol bután → 0,65 mol O₂ → 14,56 L O₂ → 72,8 L levegő; 0,50 mol H₂O → 9,00 g',
              isCorrect: true,
              explanationFeedback: 'Hibátlan, precíz számítás! n(bután) = 5,80 g / 58,0 g/mol = 0,10 mol. Az egyenlet alapján n(O₂) = 0,10 · 6,5 = 0,65 mol → V(O₂) = 0,65 · 22,4 = 14,56 L. Mivel a levegő 20%-a oxigén: V(levegő) = 14,56 / 0,20 = 72,8 L! A vízből n(H₂O) = 0,10 · 5 = 0,50 mol keletkezik → m(H₂O) = 0,50 · 18,0 = 9,00 g.'
            },
            {
              id: 'calc_but_b',
              text: '14,56 liter levegő és 4,50 gramm H₂O',
              subtext: 'Tévedés: a 14,56 L a tiszta oxigén térfogata, nem a levegőé (ami ötszöröse)',
              isCorrect: false,
              explanationFeedback: 'Vigyázat: a 14,56 liter a szükséges tiszta O₂ térfogata. Mivel a levegőnek csak 20%-a oxigén, levegőből ötször annyi, azaz 72,8 liter kell!'
            },
            {
              id: 'calc_but_c',
              text: '36,4 liter levegő és 18,0 gramm H₂O',
              subtext: 'Hibás sztöchiometriai együtthatókkal számolt érték',
              isCorrect: false,
              explanationFeedback: 'A bután égési egyenletében az O₂ együtthatója 6,5 (nem 3,25), és 0,1 mol butánból 0,5 mol H₂O (9,0 g) keletkezik.'
            },
            {
              id: 'calc_but_d',
              text: '145,6 liter levegő és 5,00 gramm H₂O',
              subtext: 'Túlbecsült levegőigény és téves móltömeg',
              isCorrect: false,
              explanationFeedback: 'A levegő térfogata nem 10%-os, hanem 20%-os oxigéntartalommal számítandó: 14,56 L / 0,20 = 72,8 L.'
            }
          ]
        },
        hintFirstTry: 'Lépések: 1. n(bután) = 5,8 / 58 = 0,1 mol. 2. n(O₂) = 0,1 · 6,5 = 0,65 mol → V(O₂) = 0,65 · 22,4 = 14,56 L. 3. V(levegő) = 14,56 / 0,20! 4. m(H₂O) = 0,1 · 5 · 18 g!',
        explanation: 'A számítás menete:\n1. Bután mólszáma: n = m / M = 5,80 g / 58,0 g/mol = 0,10 mol.\n2. Égési egyenlet: C₄H₁₀ + 6,5 O₂ → 4 CO₂ + 5 H₂O.\n3. Szükséges tiszta O₂: n(O₂) = 0,10 · 6,5 = 0,65 mol → V(O₂) = 0,65 mol · 22,4 L/mol = 14,56 L.\n4. Mivel a levegő 20 tf% O₂-t tartalmaz: V(levegő) = 14,56 L / 0,20 = 72,8 L levegő.\n5. Keletkező víz: n(H₂O) = 0,10 · 5 = 0,50 mol → m(H₂O) = 0,50 mol · 18,0 g/mol = 9,00 g.'
      },
      {
        id: 'm4_t4',
        missionId: 4,
        taskNumber: 4,
        title: '4. Feladat: C₅H₁₂ izomerek monoklórozási termékeinek száma',
        type: 'fix_error',
        prompt: 'Hány konstitúciós izomer monoklór-származék (C₅H₁₁Cl) keletkezhet az n-pentán, a 2-metilbután és a 2,2-dimetilpropán fotokémiai monoklórozása során?',
        caseNote: 'A képződő monoklór-izomerek száma a molekulában lévő nem-ekvivalens hidrogéntípusok számával egyezik meg.',
        data: {
          question: 'Melyik számsor adja meg helyesen a monoklór-származékok számát az [n-pentán, 2-metilbután, 2,2-dimetilpropán] sorrendben?',
          options: [
            {
              id: 'mono_num_a',
              text: '3 izomer (n-pentán), 4 izomer (2-metilbután), KIZÁRÓLAG 1 termék (2,2-dimetilpropán)',
              subtext: 'n-pentán: 1-, 2-, 3-klórpentán; neopentán: csak 1-klór-2,2-dimetilpropán',
              isCorrect: true,
              explanationFeedback: 'Hibátlan levezetés! Az n-pentánból 3 izomer (1-klór-, 2-klór-, 3-klórpentán), az izopentánból 4 izomer képződik, a neopentán viszont mind a 12 ekvivalens hidrogénje miatt EGYETLEN terméket ad (1-klór-2,2-dimetilpropán).'
            },
            {
              id: 'mono_num_b',
              text: '1 izomer (n-pentán), 2 izomer (2-metilbután), 3 izomer (2,2-dimetilpropán)',
              subtext: 'Fordított és téves eloszlás',
              isCorrect: false,
              explanationFeedback: 'Az n-pentánban 3 különböző típusú hidrogén van, nem 1; a neopentán pedig mind a 4 metilcsoportjában azonos hidrogéneket tartalmaz, így nem adhat 3 izomert.'
            },
            {
              id: 'mono_num_c',
              text: 'Mindegyikből 5 izomer keletkezik, mert 5 szénatomosak',
              subtext: 'Tévhit: nem minden szénatom klórozása ad új konstitúciós izomert',
              isCorrect: false,
              explanationFeedback: 'A molekulaszimmetria csökkenti a képződő izomerek számát. A neopentán kvaterner szénatomján például nincs is hidrogén, így ott nem történhet szubsztitúció!'
            },
            {
              id: 'mono_num_d',
              text: '2 izomer (n-pentán), 3 izomer (2-metilbután), 2 izomer (2,2-dimetilpropán)',
              subtext: 'Pontatlan számítás',
              isCorrect: false,
              explanationFeedback: 'Az n-pentánból a C1, C2 és C3 pozíciókban is történhet klórozás (3 izomer), a neopentánból pedig csak 1.'
            }
          ]
        },
        hintFirstTry: 'Rajzold le a neopentánt: C(CH₃)₄. A központi szénhez nem kapcsolódik H. Bármelyik külső metilcsoport bármelyik H-ját cseréled klórra, a név mindig 1-klór-2,2-dimetilpropán lesz!',
        explanation: 'A konstitúciós monoklór-izomerek száma:\n• n-pentán: 3 izomer (1-klórpentán, 2-klórpentán, 3-klórpentán)\n• 2-metilbután: 4 izomer (1-klór-2-metilbután, 2-klór-2-metilbután, 2-klór-3-metilbután, 1-klór-3-metilbután)\n• 2,2-dimetilpropán: KIZÁRÓLAG 1 termék (1-klór-2,2-dimetilpropán / neopentil-klorid), mivel mind a 12 hidrogénatom szimmetrikusan és szerkezetileg azonos.'
      }
    ]
  },
  {
    id: 5,
    title: '5. küldetés – Ipari alkalmazások és a végső azonosítás',
    subtitle: 'Kőolaj-feldolgozás, oktánszám, szintézisgáz és az ismeretlen minta dedukciója',
    caseDescription: 'A laboratóriumi analitikai akták teljessé váltak. Az alkánok gazdasági és technológiai jelentőségének összefoglalása után az 5 küldetés összes törvényszéki és kémiai bizonyítékának összegzésével meg kell határoznod az ismeretlen mintát.',
    evidenceName: '5. BIZONYÍTÉK: Az ismeretlen szénhidrogén lezárt aktája',
    evidenceSummary: 'Az ismeretlen minta a 2,2-dimetilpropán (neopentán, C₅H₁₂).',
    evidenceDetail: 'Az összes laboratóriumi analitikai lelet (C₅H₁₂ összegképlet, kvaterner szénatom, kizárólag 12 primer hidrogén, +9,5 °C forráspont, -16,6 °C olvadáspont, egyetlen monoklór-származék) egyetlen vegyületre mutat: 2,2-dimetilpropán.',
    evidenceBadge: '2,2-dimetilpropán',
    tasks: [
      {
        id: 'm5_t1',
        missionId: 5,
        taskNumber: 1,
        title: '1. Feladat: Technológiai szintézisek és oktánszám-etalonok',
        type: 'matching',
        prompt: 'Párosítsd a szénhidrogéneket és eljárásaikat a helyes vegyipari és energetikai szerepükkel!',
        caseNote: 'A modern kőolajfinomítás és petrolkémia kulcsvegyületei.',
        data: {
          pairs: [
            { id: 'm5_syn', leftText: 'Szintézisgáz (CO + 3 H₂)', leftSub: 'CH₄ + H₂O katalitikus konverziója (Ni, 800 °C)', rightText: 'Metanol- és ammóniaszintézis alapanyaga', rightSub: 'Fischer-Tropsch műbenzin gyártás' },
            { id: 'm5_iso', leftText: '2,2,4-Trimetilpentán („Izooktán”)', leftSub: 'Erősen elágazó C₈H₁₈ izomer', rightText: 'Oktánszám 100-as skálaetalonja', rightSub: 'Kiváló kompressziótűrés robbanómotorokban' },
            { id: 'm5_hep', leftText: 'n-Heptán (CH₃–(CH₂)₅–CH₃)', leftSub: 'Egyenes láncú C₇H₁₆ alkán', rightText: 'Oktánszám 0-s skálaetalonja', rightSub: 'Könnyen öngyulladó, kopogást okozó üzemanyag' },
            { id: 'm5_lpg', leftText: 'PB-gáz (LPG)', leftSub: 'Propán és bután cseppfolyósított keveréke', rightText: 'Gépjármű-hajtóanyag és palackos fűtőgáz', rightSub: 'Kis nyomáson (6–8 bar) cseppfolyósítható' }
          ]
        },
        hintFirstTry: 'Az oktánszám skálát két szénhidrogén definiálja: a kompressziótűrő 2,2,4-trimetilpentán (100) és a motorban könnyen kopogó n-heptán (0).',
        explanation: 'Az üzemanyagok minőségét az oktánszám jelzi: 100-as etalon a 2,2,4-trimetilpentán („izooktán”), 0-s etalon az n-heptán. A szintézisgáz (CO + H₂) a metán vízgőzös reformálásával készül, a PB-gáz pedig propán és bután nyomás alatt cseppfolyósított keveréke.'
      },
      {
        id: 'm5_t2',
        missionId: 5,
        taskNumber: 2,
        title: '2. Feladat: Metán robbanási határai és éghajlati hatása',
        type: 'reasoning',
        prompt: 'A metán levegővel keveredve robbanóelegyet alkot. Miért szükséges a hálózati földgázba merkaptánt keverni, és miért tekintik a metánt a szén-dioxidnál sokkal agresszívabb üvegházhatású gáznak?',
        caseNote: 'Bányászati és hálózati biztonsági határértékek: alsó (ARH) és felső robbanási határ (FRH).',
        data: {
          question: 'Mi a metán robbanási koncentráció-tartománya és felmelegedési potenciálja?',
          options: [
            {
              id: 'saf_a',
              text: 'Robbanási tartománya levegőben kb. 5–15 térfogatszázalék (szagtalan, így a merkaptán már 0,1%-nál riaszt); 100 éves távon pedig ~28-szor, 20 éves távon ~84-szer erősebb üvegházhatású, mint a CO₂!',
              subtext: 'Alsó robbanási határ (5 tf%) alatti riasztás + kiemelkedő sugárzási kényszer',
              isCorrect: true,
              explanationFeedback: 'Tökéletes összefoglalás! A merkaptán záptojás-szaga már a robbanási határ (5%) töredékénél észlelhető, a metán pedig a légkörben rendkívül erős infravörös elnyelő képességgel bír.'
            },
            {
              id: 'saf_b',
              text: 'A metán bármilyen arányban robban (0–100%), és nem üvegházhatású gáz.',
              subtext: 'Téves: a robbanáshoz oxigén is szükséges bizonyos arányban',
              isCorrect: false,
              explanationFeedback: '5% alatt az elegy túl szegény az égéshez, 15% felett túl kevés az oxigén a lángterjedéshez. A metán ráadásul az egyik legjelentősebb üvegházgáz.'
            },
            {
              id: 'saf_c',
              text: 'A metán kizárólag szikra nélkül, magától gyullad meg szobahőmérsékleten.',
              subtext: 'Az alkánok öngyulladási hőmérséklete magas (>500 °C)',
              isCorrect: false,
              explanationFeedback: 'A metán öngyulladási hőmérséklete magas (~580 °C), szobahőmérsékleten gyújtóforrás (szikra, nyílt láng) nélkül nem gyullad meg.'
            }
          ]
        },
        hintFirstTry: 'A metán alsó robbanási határa kb. 5%, felső határa kb. 15%. A szagosítás célja, hogy már a veszélyes 5% elérése előtt megérezzük a szivárgást!',
        explanation: 'A metán levegőben mért robbanási tartománya 5–15 tf%. A szivárgások korai észlelésére kéntartalmú merkaptánokat (pl. terc-butil-merkaptánt) adagolnak hozzá. Globális környezeti szempontból a légkörbe jutó elégetlen metán felmelegedési potenciálja (GWP) 20 éves távon mintegy 84-szerese, 100 éves távon 28-szorosa a szén-dioxidénak.'
      },
      {
        id: 'm5_t3',
        missionId: 5,
        taskNumber: 3,
        title: '3. Feladat: Kőolaj frakcionált desztillációja a forráspont-tartomány szerint',
        type: 'reorder',
        prompt: 'Rendezd a kőolaj-finomító frakcionáló tornyából távozó párlatokat a torony tetejétől lefelé haladva, NÖVEKVŐ forráspont-tartomány és szénatomszám szerint!',
        caseNote: 'A frakcionálás fizikai szétválasztás a komponensek eltérő forráspontja alapján.',
        data: {
          orderInstruction: 'Rendezd a torony tetejétől (legalacsonyabb forráspont) a torony aljáig (legmagasabb forráspont):',
          reorderItems: [
            { id: 'f_gas', name: 'Finomítói gázok (C₁–C₄)', formula: 'Metán, etán, propán, bután', subValue: 'Forráspont: < 20 °C (a torony tetején távozik)', correctIndex: 0 },
            { id: 'f_benzin', name: 'Könnyű- és nehézbenzin (C₅–C₁₀)', formula: 'Motorbenzin alapanyag', subValue: 'Forráspont-tartomány: 30–180 °C', correctIndex: 1 },
            { id: 'f_kero', name: 'Petróleum / Kerozin (C₁₀–C₁₆)', formula: 'Repülőgép sugárhajtómű-üzemanyag', subValue: 'Forráspont-tartomány: 180–250 °C', correctIndex: 2 },
            { id: 'f_dizel', name: 'Gázolaj / Dízelolaj (C₁₄–C₂₀)', formula: 'Dízelmotorok és fűtőolaj', subValue: 'Forráspont-tartomány: 250–350 °C', correctIndex: 3 },
            { id: 'f_bitum', name: 'Vákuummaradék / Pakura / Bitumen (C₂₀+)', formula: 'Nehézolajok, kenőanyagok, aszfalt', subValue: 'Forráspont: > 350 °C (a torony alján marad)', correctIndex: 4 }
          ]
        },
        hintFirstTry: 'A legkisebb molekulák illékonyak, így a gázok szállnak a legmagasabbra; a nehéz, szilárd paraffinokat tartalmazó maradék a torony fenekén marad!',
        explanation: 'A kőolaj frakcionált kondenzációja során a hőmérséklet a torony magasságával csökken. Sorrend fentről lefelé: Finomítói gázok (<20 °C, C₁–C₄) → Benzinpárlat (30–180 °C, C₅–C₁₀) → Kerozin (180–250 °C, C₁₀–C₁₆) → Gázolaj (250–350 °C, C₁₄–C₂₀) → Atmoszférikus maradék / bitumen (>350 °C, C₂₀+).'
      },
      {
        id: 'm5_t4',
        missionId: 5,
        taskNumber: 4,
        title: '4. Feladat: A VÉGSŐ DEDUKCIÓ – Az ismeretlen minta azonosítása',
        type: 'final_deduction',
        prompt: 'Használd fel az 5 küldetés során feltárt összes törvényszéki és kémiai bizonyítékot, és határozd meg az ismeretlen laboratóriumi szénhidrogén pontos nevét!',
        caseNote: 'Analitikai bizonyítékok összegzése: összegképlet C₅H₁₂, kvaterner szénatom, Td szimmetria, fp: +9,5 °C, op: -16,6 °C, kizárólag 1 monoklór-termék.',
        data: {
          clues: [
            '1. Bizonyíték: Összegképlet C₅H₁₂ (M = 72,15 g/mol, w(C) = 83,24%, w(H) = 16,76%)',
            '2. Bizonyíték: A molekula egy KVATERNER szénatomot és négy primer szénatomot tartalmaz [C(CH₃)₄]',
            '3. Bizonyíték: Forráspontja +9,5 °C (szobahőmérsékleten gáz), olvadáspontja rendkívül magas (-16,6 °C)',
            '4. Bizonyíték: Fotokémiai monoklórozásakor KIZÁRÓLAG 1-klór-2,2-dimetilpropán keletkezik (100%)',
            '5. Bizonyíték: A molekula szénváza 4 egyenértékű primer metilcsoportot tartalmaz egyetlen központi kvaterner szénatom körül'
          ],
          candidateMolecules: [
            {
              id: 'cand_neopentane',
              name: '2,2-dimetilpropán',
              iupacName: '2,2-dimetilpropán (neopentán)',
              formula: 'C(CH₃)₄ / C₅H₁₂',
              boilingPoint: '+9,5 °C',
              chlorineProductsCount: 1,
              hasQuaternaryCarbon: true,
              description: 'Gömbszimmetrikus molekula központi kvaterner szénatommal és 4 egyenértékű primer metilcsoporttal.',
              isTheTarget: true
            },
            {
              id: 'cand_pentane',
              name: 'n-Pentán',
              iupacName: 'Pentán',
              formula: 'CH₃(CH₂)₃CH₃ / C₅H₁₂',
              boilingPoint: '+36,1 °C',
              chlorineProductsCount: 3,
              hasQuaternaryCarbon: false,
              description: 'Egyenes láncú folyadék, nincs kvaterner szénatomja, 3 különböző monoklór-izomert ad.',
              isTheTarget: false
            },
            {
              id: 'cand_isopentane',
              name: '2-metilbután',
              iupacName: '2-metilbután (izopentán)',
              formula: 'CH₃CH(CH₃)CH₂CH₃ / C₅H₁₂',
              boilingPoint: '+27,8 °C',
              chlorineProductsCount: 4,
              hasQuaternaryCarbon: false,
              description: 'Elágazó lánc tercier szénatommal, 4 különböző monoklór-izomert képez.',
              isTheTarget: false
            },
            {
              id: 'cand_isobutane',
              name: '2-metilpropán',
              iupacName: '2-metilpropán (izobután)',
              formula: 'CH(CH₃)₃ / C₄H₁₀',
              boilingPoint: '-11,7 °C',
              chlorineProductsCount: 2,
              hasQuaternaryCarbon: false,
              description: 'Csupán 4 szénatomos alkán (M = 58 g/mol), nem felel meg a C₅H₁₂ összegképletnek.',
              isTheTarget: false
            }
          ]
        },
        hintFirstTry: 'A 2. és 4. bizonyíték a perdöntő: melyik C₅H₁₂ izomer rendelkezik kvaterner szénatommal és ad egyetlen monoklór-származékot?',
        explanation: 'HIBA- ÉS KÉTELKEDÉSMENTES DEDUKCIÓ! Az ismeretlen szénhidrogén a 2,2-DIMETILPROPÁN (neopentán). Minden szerkezeti és termodinamikai adat egybevág: az 5 szénatomos molekula központi szénatomja 4 metilcsoporthoz kapcsolódik (kvaterner szén), szimmetriája miatt mind a 12 hidrogénje azonos primer környezetű (kizárólag 1 monoklór-származékot ad), kisméretű külső érintkezési felülete miatt forráspontja +9,5 °C, szoros kristályrácsa miatt olvadáspontja -16,6 °C.'
      }
    ]
  }
];
