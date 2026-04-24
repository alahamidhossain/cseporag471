import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";

export async function POST(request) {
    try {
        await connectToDatabase();
        const { sku, amount } = await request.json();

        if (!sku || amount === undefined) {
            return NextResponse.json(
                { error: "SKU and amount are required" },
                { status: 400 }
            );
        }

        const product = await Product.findOne({ sku });

        if (!product) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        product.stockLevel = Math.max(0, product.stockLevel - Number(amount));
        await product.save();

        return NextResponse.json(product);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
