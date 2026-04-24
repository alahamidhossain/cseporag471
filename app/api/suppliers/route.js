import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Supplier from "@/models/Supplier";

export async function GET() {
    try {
        await connectToDatabase();
        const suppliers = await Supplier.find({}).sort({ createdAt: -1 });
        return NextResponse.json(suppliers);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        await connectToDatabase();
        const body = await request.json();
        const { name, contactPerson, email } = body;

        if (!name || !contactPerson || !email) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const supplier = await Supplier.create({ name, contactPerson, email });
        return NextResponse.json(supplier, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
