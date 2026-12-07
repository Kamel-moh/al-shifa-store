import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders, orderItems, products } from "@/db/schema";
import { inArray } from "drizzle-orm";
import { findWilaya } from "@/data/algeria";
import type { OrderPayload } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderPayload;

    if (!body.fullName?.trim() || body.fullName.trim().length < 3) {
      return NextResponse.json(
        { error: "يرجى إدخال الاسم الكامل" },
        { status: 400 }
      );
    }

    const phoneDigits = (body.phone || "").replace(/\s+/g, "");
    if (!/^0[5-7][0-9]{8}$/.test(phoneDigits)) {
      return NextResponse.json(
        { error: "يرجى إدخال رقم هاتف جزائري صحيح (مثال: 0551234567)" },
        { status: 400 }
      );
    }

    const wilaya = findWilaya(body.wilayaCode);
    if (!wilaya) {
      return NextResponse.json({ error: "يرجى اختيار الولاية" }, { status: 400 });
    }

    if (!body.commune?.trim()) {
      return NextResponse.json({ error: "يرجى إدخال البلدية" }, { status: 400 });
    }

    if (!body.items || body.items.length === 0) {
      return NextResponse.json({ error: "السلة فارغة" }, { status: 400 });
    }

    if (body.deliveryMethod !== "home" && body.deliveryMethod !== "desk") {
      return NextResponse.json(
        { error: "يرجى اختيار طريقة التوصيل" },
        { status: 400 }
      );
    }

    const productIds = body.items.map((i) => i.productId);
    const dbProducts = await db
      .select()
      .from(products)
      .where(inArray(products.id, productIds));

    if (dbProducts.length === 0) {
      return NextResponse.json(
        { error: "المنتجات غير موجودة" },
        { status: 400 }
      );
    }

    let subtotal = 0;
    const itemsToInsert = body.items.map((item) => {
      const product = dbProducts.find((p) => p.id === item.productId);
      if (!product) {
        throw new Error("Product not found: " + item.productId);
      }
      const unitPrice = Number(product.price);
      const quantity = Math.max(1, Math.floor(item.quantity));
      const lineTotal = unitPrice * quantity;
      subtotal += lineTotal;
      return {
        productId: product.id,
        productName: product.name,
        unitPrice: unitPrice.toFixed(2),
        quantity,
        lineTotal: lineTotal.toFixed(2),
      };
    });

    const shippingCost =
      body.deliveryMethod === "home" ? wilaya.homePrice : wilaya.deskPrice;
    const total = subtotal + shippingCost;

    const [order] = await db
      .insert(orders)
      .values({
        fullName: body.fullName.trim(),
        phone: phoneDigits,
        wilayaCode: wilaya.code,
        wilayaName: wilaya.name,
        commune: body.commune.trim(),
        address: body.address?.trim() || null,
        deliveryMethod: body.deliveryMethod,
        paymentMethod: body.paymentMethod === "cib" ? "cib" : "cod",
        subtotal: subtotal.toFixed(2),
        shippingCost: shippingCost.toFixed(2),
        total: total.toFixed(2),
        notes: body.notes?.trim() || null,
      })
      .returning();

    await db.insert(orderItems).values(
      itemsToInsert.map((item) => ({
        orderId: order.id,
        ...item,
      }))
    );

    return NextResponse.json({
      id: order.id,
      subtotal,
      shippingCost,
      total,
    });
  } catch (error) {
    console.error("Order creation failed:", error);
    return NextResponse.json(
      { error: "حدث خطأ أثناء إنشاء الطلب، يرجى المحاولة مرة أخرى" },
      { status: 500 }
    );
  }
}
