import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { getGoogleMapEmbedUrl } from "@/lib/maps";
import Customer from "@/models/Customer";

function serializeCustomer(customerDoc) {
  const customer = customerDoc.toObject();
  return {
    ...customer,
    mapEmbedUrl: getGoogleMapEmbedUrl(customer.deliveryAddress),
  };
}

function normalizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function GET(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const q = normalizeText(searchParams.get("q"));
    const query = q
      ? {
          $or: [
            { name: { $regex: q, $options: "i" } },
            { phone: { $regex: q, $options: "i" } },
            { email: { $regex: q, $options: "i" } },
            { deliveryAddress: { $regex: q, $options: "i" } },
          ],
        }
      : {};

    const customers = await Customer.find(query).sort({ createdAt: -1 });
    return NextResponse.json(customers.map(serializeCustomer), { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const data = await request.json();

    const payload = {
      name: normalizeText(data.name),
      phone: normalizeText(data.phone),
      email: normalizeText(data.email) || null,
      deliveryAddress: normalizeText(data.deliveryAddress),
    };

    if (!payload.name || !payload.phone || !payload.deliveryAddress) {
      return NextResponse.json(
        { error: "name, phone, and deliveryAddress are required." },
        { status: 400 }
      );
    }

    const customer = await Customer.create(payload);
    return NextResponse.json(serializeCustomer(customer), { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
