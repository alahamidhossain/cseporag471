import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Supplier from "@/models/Supplier";
import Product from "@/models/Product";

export async function GET() {
    try {
        await connectToDatabase();

        // Clear existing data (Optional, but good for a clean seed)
        await Supplier.deleteMany({});
        await Product.deleteMany({});

        // Create Suppliers
        const suppliers = await Supplier.insertMany([
            { name: "Acme Supplies", contactPerson: "John Doe", email: "john@example.com" },
            { name: "Global Tech", contactPerson: "Jane Smith", email: "jane@globaltech.com" },
        ]);

        // Create Products
        await Product.insertMany([
            {
                name: "Graphic T-Shirt",
                sku: "GRP-123",
                stockLevel: 50,
                supplier: suppliers[0]._id,
            },
            {
                name: "Wireless Earbuds",
                sku: "WRL-456",
                stockLevel: 3,
                supplier: suppliers[1]._id,
            },
            {
                name: "Mechanical Keyboard",
                sku: "KB-789",
                stockLevel: 15,
                supplier: suppliers[0]._id,
            },
        ]);

        return NextResponse.json({ message: "Database seeded successfully" });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
