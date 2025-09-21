const mongoose = require("mongoose");
const { model, Schema } = mongoose;

const categorySchema = Schema(
    {
        ct_id: {
            type: Schema.Types.ObjectId,
            default: () => new mongoose.Types.ObjectId(),
            unique: true,
        },
        ct_code: {
            type: String,
        },
        ct_name: {
            type: String,
            minlength: [3, "Panjang nama minimal 3 karakter"],
            maxlength: [20, "Panjang nama maksimal 29 karakter"],
            required: [true, "Nama kategori harus diisi"],
        },
    },
    {
        timestamps: {
            createdAt: "ct_created_at",
            updatedAt: "ct_updated_at",
        },
    }
);

categorySchema.statics.findById = function (ct_id) {
    return this.findOne({ ct_id });
};

categorySchema.statics.findByIdAndUpdate = function (id, payload) {
    return this.findOneAndUpdate(
        { ct_id: id },
        { $set: payload },
        {
            new: true,
            runValidators: true,
        }
    );
};

categorySchema.statics.findByIdAndDelete = function (ct_id) {
    return this.findOneAndDelete({ ct_id });
};

categorySchema.pre("save", async function (next) {
    // biar cuma jalan saat create
    if (this.isNew) {
        const lastCategory = await this.model("Category")
            .findOne()
            .sort({ ct_code: -1 });
        const lastCode = lastCategory ? Number(lastCategory.ct_code) : 0;
        this.ct_code = String(lastCode + 1).padStart(3, "0");
    }
    next();
});

module.exports = model("Category", categorySchema);
