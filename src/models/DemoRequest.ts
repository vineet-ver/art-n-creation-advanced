import mongoose, { Schema, Document } from 'mongoose';

export interface IDemoRequest extends Document {
    name: string;
    phone: string;
    age: number;
    interest: string;
    status: 'pending' | 'contacted' | 'enrolled' | 'cancelled';
    createdAt: Date;
}

const DemoRequestSchema: Schema = new Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    age: { type: Number },
    interest: { type: String, required: true },
    status: { type: String, enum: ['pending', 'contacted', 'enrolled', 'cancelled'], default: 'pending' },
}, {
    timestamps: true,
});

export const DemoRequest = mongoose.models.DemoRequest || mongoose.model<IDemoRequest>('DemoRequest', DemoRequestSchema);
