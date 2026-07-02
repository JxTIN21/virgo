import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true, // one cart per user
        },
        items: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required:true,
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1,
                    default: 1,
                },
                priceAtAdd: {
                    type: Number, // snapshot price when added - important for price change handling
                    required: true,
                },
            },
        ],
        coupon: {
            code: String,
            descountPercent: Number,
        },
    },
    { timestamps: true }
);

export default mongoose.models.Cart || mongoose.model("Cart", cartSchema);