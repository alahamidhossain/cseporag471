import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { getGoogleMapEmbedUrl } from "@/lib/maps";
import Order from "@/models/Order";

function makeOrderCode() {
  const randomPart = Math.floor(10000 + Math.random() * 90000);
  return `ORD-${randomPart}`;
}

function serializeOrder(orderDoc) {
  const order = orderDoc.toObject();
  return {
    ...order,
    mapEmbedUrl: getGoogleMapEmbedUrl(order.deliveryAddress),
  };
}

export async function GET() {
  try {
    await connectToDatabase();
    const orders = await Order.find({}).sort({ createdAt: -1 });
    return NextResponse.json(orders.map(serializeOrder), { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const data = await request.json();

    const payload = {
      orderId: data.orderId || makeOrderCode(),
      customerName: data.customerName,
      email: data.email,
      itemName: data.itemName,
      deliveryAddress: data.deliveryAddress || null,
      status: data.status || "Pending",
    };

    const order = await Order.create(payload);
    return NextResponse.json(serializeOrder(order), { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
