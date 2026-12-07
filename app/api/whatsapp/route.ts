import { NextResponse } from 'next/server';
import { db } from '@/db';
import { orders } from '@/db/schema';
import { eq } from 'drizzle-orm';

/**
 * 1. دالة إرسال رسالة التوكيد التفاعلية عبر الواتساب عند تسجيل طلب جديد
 */
export async function sendWhatsAppConfirmation(orderData: {
  id: number | string;
  customerName: string;
  phone: string;
  wilaya: string;
  commune: string;
  totalPrice: number;
  itemsSummary: string;
}) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    console.warn("⚠️ متغيّرات بيئة الواتساب غير معرفة في ملف .env.local");
    return { success: false, message: "Missing Meta WhatsApp API credentials" };
  }

  // تنظيف وتنسيق رقم الهاتف بالصيغة الدولية الجزائرية (+213)
  let cleanPhone = orderData.phone.replace(/[^0-9]/g, '');
  if (cleanPhone.startsWith('0')) {
    cleanPhone = '213' + cleanPhone.substring(1);
  }

  // تجهيز هيكل الرسالة التفاعلية (Interactive Button Message)
  const payload = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: cleanPhone,
    type: "interactive",
    interactive: {
      type: "button",
      header: {
        type: "text",
        text: "🌿 متجر الشفاء الأخضر"
      },
      body: {
        text: `مرحباً بك يا ${orderData.customerName}! 👋\n\nشكرًا لطلبك من متجر الشفاء الأخضر للعلامات والمنتجات الطبيعية.\n\n📦 *تفاصيل طلبك:* ${orderData.itemsSummary}\n📍 *العنوان:* ${orderData.commune}، ولاية ${orderData.wilaya}\n💰 *المبلغ الإجمالي مع الشحن:* ${orderData.totalPrice.toLocaleString('ar-DZ')} دج\n\nيرجى اختيار أحد الأزرار أدناه لتأكيد طلبك للبدء في التغليف والشحن الفوري:`
      },
      footer: {
        text: "الشفاء الأخضر — أصالة العطارة ونقاء الطبيعة 🇩🇿"
      },
      action: {
        buttons: [
          {
            type: "reply",
            reply: {
              id: `confirm_${orderData.id}`,
              title: "✅ تأكيد الطلب"
            }
          },
          {
            type: "reply",
            reply: {
              id: `cancel_${orderData.id}`,
              title: "❌ إلغاء الطلب"
            }
          }
        ]
      }
    }
  };

  try {
    const res = await fetch(
      `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await res.json();
    return { success: res.ok, data };
  } catch (error) {
    console.error("❌ خطأ أثناء إرسال رسالة الواتساب:", error);
    return { success: false, error };
  }
}

/**
 * 2. توثيق الـ Webhook الخاص بشركة Meta عند الضبط لأول مرة (GET)
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN || 'green_shifa_verify_secret';

  if (mode === 'subscribe' && token === verifyToken) {
    console.log("✅ تم توثيق الـ Webhook الخاص بالواتساب بنجاح!");
    return new Response(challenge, { status: 200 });
  }

  return new Response('Forbidden', { status: 403 });
}

/**
 * 3. استقبال وتلقي رد الزبون عند ضغط زري [تأكيد الطلب] أو [إلغاء الطلب] (POST)
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const message = value?.messages?.[0];

    // إذا كانت الرسالة القادمة عبارة عن ضغطة زر تفاعلي
    if (message && message.type === 'interactive') {
      const buttonId = message.interactive.button_reply?.id; // مثال: confirm_102 أو cancel_102

      if (buttonId?.startsWith('confirm_')) {
        const orderId = Number(buttonId.replace('confirm_', ''));

        // تحديث حالة الطلب تلقائياً في قاعدة البيانات إلى "مؤكد"
        await db.update(orders)
          .set({ status: 'confirmed' })
          .where(eq(orders.id, orderId));

        console.log(`✅ تم تأكيد الطلب رقم #${orderId} آلياً عبر الواتساب!`);

      } else if (buttonId?.startsWith('cancel_')) {
        const orderId = Number(buttonId.replace('cancel_', ''));

        // تحديث حالة الطلب تلقائياً في قاعدة البيانات إلى "ملغى"
        await db.update(orders)
          .set({ status: 'cancelled' })
          .where(eq(orders.id, orderId));

        console.log(`❌ تم إلغاء الطلب رقم #${orderId} بواسطة الزبون عبر الواتساب.`);
      }
    }

    return NextResponse.json({ status: 'success' }, { status: 200 });
  } catch (error) {
    console.error("❌ خطأ أثناء معالجة رد الواتساب:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}