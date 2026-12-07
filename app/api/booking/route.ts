import { NextResponse } from "next/server";

// Old clients must complete the full questionnaire; never create a booked viewing.
export async function POST() {
  return NextResponse.json({
    success: false,
    error: "Automatic bookings are unavailable. Please complete the property enquiry form. No booking has been made.",
    enquiryUrl: "/eligibility",
  }, { status: 410 });
}
