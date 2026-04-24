import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { getGoogleMapEmbedUrl } from "@/lib/maps";
import Order from "@/models/Order";

function serializeOrder(orderDoc) {
  const order = orderDoc.toObject();
  return {
    ...order,
    mapEmbedUrl: getGoogleMapEmbedUrl(order.deliveryAddress),
  };
}

export async function GET(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const order = await Order.findById(id);

    if (!order) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(serializeOrder(order), { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const { id } = await params;
    const order = await Order.findByIdAndUpdate(id, data, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!order) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(serializeOrder(order), { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const order = await Order.findByIdAndDelete(id);

    if (!order) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Deleted successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
