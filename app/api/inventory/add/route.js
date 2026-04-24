import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";

export async function POST(request) {
    try {
        await connectToDatabase();
        const { sku, name, amount, supplierId } = await request.json();

        if (!sku || amount === undefined) {
            return NextResponse.json(
                { error: "SKU and amount are required" },
                { status: 400 }
            );
        }

        let product = await Product.findOne({ sku });

        if (product) {
            product.stockLevel += Number(amount);
            await product.save();
        } else {
            if (!name) {
                return NextResponse.json(
                    { error: "Product name is required for new products" },
                    { status: 400 }
                );
            }
            product = await Product.create({
                sku,
                name,
                stockLevel: Number(amount),
                supplier: supplierId || null,
            });
        }

        return NextResponse.json(product);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
