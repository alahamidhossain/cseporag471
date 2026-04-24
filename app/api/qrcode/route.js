import { NextResponse } from "next/server";
import QRCode from "qrcode";

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const sku = searchParams.get("sku");

        if (!sku) {
            return NextResponse.json({ error: "SKU is required" }, { status: 400 });
        }

        // Generate QR code as a Data URL (base64)
        const qrDataUrl = await QRCode.toDataURL(sku);

        // Return the data URL as JSON
        return NextResponse.json({ sku, qrCode: qrDataUrl });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
