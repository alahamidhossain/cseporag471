import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { getGoogleMapEmbedUrl } from "@/lib/maps";
import Order from "@/models/Order";

export async function POST(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const order = await Order.findById(id);

    if (!order) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    order.status = "Dispatched";
    order.dispatchedAt = new Date();
    await order.save();

    const emailReceipt = {
      to: order.email,
      subject: `Your Order #${order.orderId} has been Delivered!`,
      body: `Hi ${order.customerName}, your recent order for ${order.itemName} has been delivered successfully.`,
    };

    return NextResponse.json(
      {
        message: "Dispatch confirmed",
        order: {
          ...order.toObject(),
          mapEmbedUrl: getGoogleMapEmbedUrl(order.deliveryAddress),
        },
        emailReceipt,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
