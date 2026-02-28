import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, default: "" },
    status: { type: String, enum: ["active", "on hold", "shipped"], default: "active" },
    dueDate: { type: String, default: "" },
    ownerId: { type: String, required: true },
    teamMembers: { type: [String], default: [] },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    isOpenToInvestment: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
}, {
    toJSON: {
        virtuals: true,
        transform: function (doc, ret) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
        }
    }
});

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
