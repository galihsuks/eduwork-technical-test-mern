const mongoose = require("mongoose");
const { model, Schema } = mongoose;

const orderSchema = Schema(
    {
        or_id: {
            type: Schema.Types.ObjectId,
            default: () => new mongoose.Types.ObjectId(),
        },
        or_pd_id: {
            type: Schema.Types.ObjectId,
            ref: "Product",
        },
        or_amount: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: {
            createdAt: "or_created_at",
            updatedAt: "or_updated_at",
        },
    }
);

orderSchema.statics.findById = function (or_id) {
    return this.findOne({ or_id });
};

orderSchema.statics.findByIdAndUpdate = function (id, payload) {
    return this.findOneAndUpdate(
        { or_id: id },
        { $set: payload },
        {
            new: true,
            runValidators: true,
        }
    );
};

orderSchema.statics.findByIdAndDelete = function (or_id) {
    return this.findOneAndDelete({ or_id });
};

orderSchema.virtual("product", {
    ref: "Product",
    localField: "or_pd_id",
    foreignField: "pd_id",
    justOne: true,
});
orderSchema.set("toObject", { virtuals: true });
orderSchema.set("toJSON", { virtuals: true });

module.exports = model("Order", orderSchema);
