import mongoose from "mongoose";

const SupplierSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        contactPerson: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true },
    },
    { timestamps: true }
);

export default mongoose.models.Supplier ||
    mongoose.model("Supplier", SupplierSchema);
