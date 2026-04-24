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

export async function GET(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const customer = await Customer.findById(id);

    if (!customer) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(serializeCustomer(customer), { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const { id } = await params;

    const payload = {};
    if (data.name !== undefined) {
      payload.name = normalizeText(data.name);
    }
    if (data.phone !== undefined) {
      payload.phone = normalizeText(data.phone);
    }
    if (data.email !== undefined) {
      payload.email = normalizeText(data.email) || null;
    }
    if (data.deliveryAddress !== undefined) {
      payload.deliveryAddress = normalizeText(data.deliveryAddress);
    }

    if (
      payload.name === "" ||
      payload.phone === "" ||
      payload.deliveryAddress === ""
    ) {
      return NextResponse.json(
        { error: "name, phone, and deliveryAddress cannot be empty." },
        { status: 400 }
      );
    }

    const customer = await Customer.findByIdAndUpdate(id, payload, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!customer) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(serializeCustomer(customer), { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const customer = await Customer.findByIdAndDelete(id);

    if (!customer) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Customer deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
