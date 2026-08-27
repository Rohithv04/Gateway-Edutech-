import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot anti-spam check
    if (body.website_trap) {
      return NextResponse.json({ success: true, message: 'Enquiry received.' }, { status: 200 });
    }

    // Required fields validation
    const {
      fullName,
      email,
      phone,
      nationality,
      currentCountry,
      highestQualification,
      yearCompleted,
      enquiryType,
      consent,
    } = body;

    if (!fullName || !email || !phone || !nationality || !currentCountry || !highestQualification || !yearCompleted || !enquiryType) {
      return NextResponse.json(
        { success: false, error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { success: false, error: 'Please agree to the privacy and communication consent.' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    /*
     * PRODUCTION INTEGRATION POINT:
     * Connect to email service (e.g. Resend, SendGrid, Postmark) or CRM (e.g. HubSpot, Salesforce)
     * e.g.,
     * await resend.emails.send({
     *   from: 'enquiries@gatewayedutechsea.com',
     *   to: 'contact@gatewayedutechsea.com',
     *   subject: `New Student Enquiry from ${fullName}`,
     *   text: JSON.stringify(body, null, 2),
     * });
     */
    console.log('[Student Enquiry Received]:', {
      fullName,
      email,
      phone,
      nationality,
      currentCountry,
      highestQualification,
      yearCompleted,
      enquiryType,
      preferredCourse: body.preferredCourse || 'Not specified',
      preferredDestinations: body.preferredDestinations || 'Not specified',
      preferredIntake: body.preferredIntake || 'Not specified',
      budget: body.budget || 'Not specified',
      englishStatus: body.englishStatus || 'Not specified',
      ageOrGrade: body.ageOrGrade || 'Not applicable',
      enquiryScale: body.enquiryScale || 'Individual',
      message: body.message || '',
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you. Your enquiry has been received. Our team will review the information and contact you using the details provided.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing student enquiry:', error);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred. Please try again or email us directly at contact@gatewayedutechsea.com.' },
      { status: 500 }
    );
  }
}
