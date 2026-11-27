import { NextResponse } from "next/server";
import { calculateAge } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const { dateOfBirth } = await request.json();

    if (!dateOfBirth) {
      return NextResponse.json(
        { error: "Date of birth is required." },
        { status: 400 }
      );
    }

    const birthDate = new Date(dateOfBirth);
    if (isNaN(birthDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid date format provided." },
        { status: 400 }
      );
    }

    const age = calculateAge(birthDate);

    if (age < 18) {
      return NextResponse.json(
        { 
          eligible: false, 
          age,
          error: "You must be at least 18 years old to join Mingle." 
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      eligible: true,
      age
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to validate age." },
      { status: 500 }
    );
  }
}
