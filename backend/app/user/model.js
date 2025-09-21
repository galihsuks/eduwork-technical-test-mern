const mongoose = require("mongoose");
const { model, Schema } = mongoose;
const bcrypt = require("bcrypt");

const userSchema = Schema(
    {
        us_id: {
            type: Schema.Types.ObjectId,
            default: () => new mongoose.Types.ObjectId(),
        },
        us_name: {
            type: String,
            required: [true, "Nama harus diisi"],
            minlength: [3, "Panjang nama minimal 3 karakter"],
            maxlength: [255, "Panjang nama maksimal 255 karakter"],
        },
        us_password: {
            type: String,
            required: [true, "Password harus diisi"],
            maxlength: [255, "Panjang password maksimal 255 karakter"],
        },
        us_email: {
            type: String,
            required: [true, "Email harus diisi"],
            maxlength: [255, "Panjang email maksimal 255 karakter"],
        },
        us_phone_number: {
            type: String,
            required: [true, "NoHP harus diisi"],
            maxlength: [13, "Panjang nohp maksimal 13 karakter"],
        },
        us_address: {
            type: String,
            required: [true, "Alamat harus diisi"],
            maxlength: [255, "Panjang alamat maksimal 255 karakter"],
        },
    },
    {
        timestamps: {
            createdAt: "us_created_at",
            updatedAt: "us_updated_at",
        },
    }
);

userSchema.statics.findById = function (us_id) {
    return this.findOne({ us_id });
};

userSchema.statics.findByIdAndUpdate = function (id, payload) {
    return this.findOneAndUpdate(
        { us_id: id },
        { $set: payload },
        {
            new: true,
            runValidators: true,
        }
    );
};

userSchema.statics.findByIdAndDelete = function (us_id) {
    return this.findOneAndDelete({ us_id });
};

userSchema.path("us_email").validate(
    function (value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    },
    (attr) => `${attr.value} harus email yang valid!`
);

userSchema.path("us_email").validate(
    async function (value) {
        try {
            let excludeId;

            // kalau context-nya document (create/save)
            if (this._id) {
                excludeId = this._id;
            }

            // kalau context-nya query (findOneAndUpdate / findByIdAndUpdate)
            if (this.getQuery) {
                excludeId = this.getQuery().us_id;
            }

            const count = await mongoose.models.User.countDocuments({
                us_email: value,
                us_id: { $ne: excludeId }, // exclude dirinya sendiri
            });

            return !count;
        } catch (err) {
            throw err;
        }
    },
    (attr) => `${attr.value} sudah terdaftar!`
);

const HASH_ROUND = 10;
userSchema.pre("save", function (next) {
    this.us_password = bcrypt.hashSync(this.us_password, HASH_ROUND);
    next();
});
userSchema.pre("findOneAndUpdate", function (next) {
    const update = this.getUpdate();
    if (update.$set && update.$set.us_password) {
        update.$set.us_password = bcrypt.hashSync(
            update.$set.us_password,
            HASH_ROUND
        );
    }
    next();
});

module.exports = model("User", userSchema);
