import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET() {
    try {
        await connectToDatabase();
        const products = await Product.find({}).populate("supplier").sort({ name: 1 });
        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        await connectToDatabase();
        const body = await request.json();
        const { name, sku, stockLevel, supplier } = body;

        if (!name || !sku || !supplier) {
            return NextResponse.json(
                { error: "Missing required fields (name, sku, supplier)" },
                { status: 400 }
            );
        }

        // Check if SKU already exists
        const existingProduct = await Product.findOne({ sku });
        if (existingProduct) {
            return NextResponse.json(
                { error: "Product with this SKU already exists" },
                { status: 400 }
            );
        }

        const product = await Product.create({ name, sku, stockLevel, supplier });
        const populatedProduct = await Product.findById(product._id).populate("supplier");
        
        return NextResponse.json(populatedProduct, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
