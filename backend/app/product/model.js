const mongoose = require("mongoose");
const { model, Schema } = mongoose;

const productSchema = Schema(
    {
        pd_id: {
            type: Schema.Types.ObjectId,
            default: () => new mongoose.Types.ObjectId(),
        },
        pd_code: {
            type: String,
        },
        pd_ct_id: {
            type: Schema.Types.ObjectId,
        },
        pd_name: {
            type: String,
            minlength: [3, "Panjang nama produk minimal 3 karakter"],
            required: [true, "Nama produk harus diisi"],
        },
        pd_price: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: {
            createdAt: "pd_created_at",
            updatedAt: "pd_updated_at",
        },
    }
);

productSchema.statics.findById = function (pd_id) {
    return this.findOne({ pd_id });
};

productSchema.statics.findByIdAndUpdate = function (id, payload) {
    return this.findOneAndUpdate(
        { pd_id: id },
        { $set: payload },
        {
            new: true,
            runValidators: true,
        }
    );
};

productSchema.statics.findByIdAndDelete = function (pd_id) {
    return this.findOneAndDelete({ pd_id });
};

productSchema.virtual("category", {
    ref: "Category",
    localField: "pd_ct_id", // di Product
    foreignField: "ct_id", // di Category
    justOne: true,
});
productSchema.set("toObject", { virtuals: true });
productSchema.set("toJSON", { virtuals: true });

module.exports = model("Product", productSchema);
