import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { DemoRequest } from '@/models/DemoRequest';
import { z } from 'zod';

const demoSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    phone: z.string().min(10, "Phone number is too short"),
    age: z.string().optional(),
    interest: z.string().min(1, "Please select an interest"),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Validate input using Zod
        const validatedData = demoSchema.parse(body);

        // Connect to database
        await connectDB();

        // Convert age to number if provided
        const ageNum = validatedData.age ? parseInt(validatedData.age) : undefined;

        // Save to database
        const newRequest = await DemoRequest.create({
            name: validatedData.name,
            phone: validatedData.phone,
            age: ageNum,
            interest: validatedData.interest,
        });

        return NextResponse.json(
            { success: true, message: "Demo request submitted successfully!", data: newRequest },
            { status: 201 }
        );

    } catch (error) {
        console.error("Demo request error:", error);
        if (error instanceof z.ZodError) {
            return NextResponse.json({ success: false, message: error.issues[0].message }, { status: 400 });
        }
        return NextResponse.json(
            { success: false, message: "Failed to submit demo request" },
            { status: 500 }
        );
    }
}
