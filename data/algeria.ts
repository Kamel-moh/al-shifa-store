export type Wilaya = {
  code: string;
  name: string;
  homePrice: number;
  deskPrice: number;
};

// 58 wilayas of Algeria with approximate COD shipping prices (DZD)
// home = توصيل للمنزل, desk = توصيل لمكتب الشحن (Stop Desk)
export const ALGERIA_WILAYAS: Wilaya[] = [
  { code: "01", name: "أدرار", homePrice: 1200, deskPrice: 900 },
  { code: "02", name: "الشلف", homePrice: 700, deskPrice: 500 },
  { code: "03", name: "الأغواط", homePrice: 800, deskPrice: 600 },
  { code: "04", name: "أم البواقي", homePrice: 750, deskPrice: 550 },
  { code: "05", name: "باتنة", homePrice: 750, deskPrice: 550 },
  { code: "06", name: "بجاية", homePrice: 650, deskPrice: 450 },
  { code: "07", name: "بسكرة", homePrice: 800, deskPrice: 600 },
  { code: "08", name: "بشار", homePrice: 1100, deskPrice: 850 },
  { code: "09", name: "البليدة", homePrice: 500, deskPrice: 350 },
  { code: "10", name: "البويرة", homePrice: 600, deskPrice: 400 },
  { code: "11", name: "تمنراست", homePrice: 1400, deskPrice: 1100 },
  { code: "12", name: "تبسة", homePrice: 800, deskPrice: 600 },
  { code: "13", name: "تلمسان", homePrice: 750, deskPrice: 550 },
  { code: "14", name: "تيارت", homePrice: 700, deskPrice: 500 },
  { code: "15", name: "تيزي وزو", homePrice: 600, deskPrice: 400 },
  { code: "16", name: "الجزائر", homePrice: 400, deskPrice: 300 },
  { code: "17", name: "الجلفة", homePrice: 800, deskPrice: 600 },
  { code: "18", name: "جيجل", homePrice: 700, deskPrice: 500 },
  { code: "19", name: "سطيف", homePrice: 700, deskPrice: 500 },
  { code: "20", name: "سعيدة", homePrice: 800, deskPrice: 600 },
  { code: "21", name: "سكيكدة", homePrice: 700, deskPrice: 500 },
  { code: "22", name: "سيدي بلعباس", homePrice: 750, deskPrice: 550 },
  { code: "23", name: "عنابة", homePrice: 750, deskPrice: 550 },
  { code: "24", name: "قالمة", homePrice: 750, deskPrice: 550 },
  { code: "25", name: "قسنطينة", homePrice: 700, deskPrice: 500 },
  { code: "26", name: "المدية", homePrice: 600, deskPrice: 400 },
  { code: "27", name: "مستغانم", homePrice: 700, deskPrice: 500 },
  { code: "28", name: "المسيلة", homePrice: 750, deskPrice: 550 },
  { code: "29", name: "معسكر", homePrice: 750, deskPrice: 550 },
  { code: "30", name: "ورقلة", homePrice: 950, deskPrice: 700 },
  { code: "31", name: "وهران", homePrice: 650, deskPrice: 450 },
  { code: "32", name: "البيض", homePrice: 950, deskPrice: 700 },
  { code: "33", name: "إليزي", homePrice: 1400, deskPrice: 1100 },
  { code: "34", name: "برج بوعريريج", homePrice: 650, deskPrice: 450 },
  { code: "35", name: "بومرداس", homePrice: 500, deskPrice: 350 },
  { code: "36", name: "الطارف", homePrice: 800, deskPrice: 600 },
  { code: "37", name: "تندوف", homePrice: 1400, deskPrice: 1100 },
  { code: "38", name: "تيسمسيلت", homePrice: 700, deskPrice: 500 },
  { code: "39", name: "الوادي", homePrice: 950, deskPrice: 700 },
  { code: "40", name: "خنشلة", homePrice: 800, deskPrice: 600 },
  { code: "41", name: "سوق أهراس", homePrice: 800, deskPrice: 600 },
  { code: "42", name: "تيبازة", homePrice: 500, deskPrice: 350 },
  { code: "43", name: "ميلة", homePrice: 700, deskPrice: 500 },
  { code: "44", name: "عين الدفلى", homePrice: 650, deskPrice: 450 },
  { code: "45", name: "النعامة", homePrice: 1000, deskPrice: 750 },
  { code: "46", name: "عين تموشنت", homePrice: 750, deskPrice: 550 },
  { code: "47", name: "غرداية", homePrice: 950, deskPrice: 700 },
  { code: "48", name: "غليزان", homePrice: 700, deskPrice: 500 },
  { code: "49", name: "تيميمون", homePrice: 1300, deskPrice: 1000 },
  { code: "50", name: "برج باجي مختار", homePrice: 1400, deskPrice: 1100 },
  { code: "51", name: "أولاد جلال", homePrice: 850, deskPrice: 650 },
  { code: "52", name: "بني عباس", homePrice: 1300, deskPrice: 1000 },
  { code: "53", name: "عين صالح", homePrice: 1400, deskPrice: 1100 },
  { code: "54", name: "عين قزام", homePrice: 1500, deskPrice: 1200 },
  { code: "55", name: "تقرت", homePrice: 900, deskPrice: 700 },
  { code: "56", name: "جانت", homePrice: 1500, deskPrice: 1200 },
  { code: "57", name: "المغير", homePrice: 900, deskPrice: 700 },
  { code: "58", name: "المنيعة", homePrice: 1000, deskPrice: 750 },
];

export function findWilaya(code: string): Wilaya | undefined {
  return ALGERIA_WILAYAS.find((w) => w.code === code);
}
