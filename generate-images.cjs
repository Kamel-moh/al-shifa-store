const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// دالة لإنشاء ملفات صور حقيقية بتدرجات ألوان جذابة لمتجر الشفاء الأخضر
function createGradientPng(width, height, r, g, b) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type);
    const crcBuf = Buffer.alloc(4);
    const crc = zlib.crc32(Buffer.concat([typeBuf, data]));
    crcBuf.writeUInt32BE(crc >>> 0, 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }

  const lineSize = 1 + width * 3;
  const rawData = Buffer.alloc(height * lineSize);

  for (let y = 0; y < height; y++) {
    const offset = y * lineSize;
    rawData[offset] = 0;
    const factor = 0.7 + 0.6 * (y / height);
    const pr = Math.min(255, Math.floor(r * factor));
    const pg = Math.min(255, Math.floor(g * factor));
    const pb = Math.min(255, Math.floor(b * factor));

    for (let x = 0; x < width; x++) {
      const pxOffset = offset + 1 + x * 3;
      rawData[pxOffset] = pr;
      rawData[pxOffset + 1] = pg;
      rawData[pxOffset + 2] = pb;
    }
  }

  const idatData = zlib.deflateSync(rawData);
  return Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idatData),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

// ألوان مخصصة لكل قسم ومنتج تطابق الهوية البصرية لمتجر الشفاء الأخضر
const images = {
  'hero.jpg': [20, 83, 45],               // أخضر زمردي داكن للواجهة الرئيسية
  'cat-herbs.jpg': [34, 112, 62],          // أخضر أعشاب طبيعي
  'cat-oils.jpg': [180, 120, 30],          // ذهبي زيتوني
  'cat-vinegar.jpg': [210, 140, 20],       // عسلي دافئ
  'cat-attar.jpg': [120, 40, 90],          // أرجواني عود فاخر
  'product-chamomile.jpg': [70, 130, 80],  // زهرة البابونج
  'product-argan.jpg': [190, 130, 40],      // زيت الأركان الذهبي
  'product-saffron.jpg': [200, 70, 30],     // زعفران أحمر برتقالي
  'product-sidr.jpg': [180, 110, 20],      // عسل سدر فاخر
  'product-vinegar-apple.jpg': [160, 60, 40] // خل تفاح طبيعي
};

const dir = path.join(process.cwd(), 'public', 'images');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

console.log('جاري إنشاء جميع الصور الافتراضية محلياً بحسب الهوية البصرية لمتجر الشفاء الأخضر...\n');

for (const [filename, rgb] of Object.entries(images)) {
  const isHero = filename === 'hero.jpg';
  const w = isHero ? 1200 : 600;
  const h = isHero ? 500 : 400;
  const buf = createGradientPng(w, h, rgb[0], rgb[1], rgb[2]);
  fs.writeFileSync(path.join(dir, filename), buf);
  console.log(`✓ تم إنشاء الصورة: public/images/${filename}`);
}

console.log('\n🎉 اكتمل إنشاء جميع الصور الـ 10 الافتراضية بنجاح داخل مجلد public/images!');