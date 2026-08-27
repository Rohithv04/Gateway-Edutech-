import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    // Honeypot anti-spam check
    const honeypot = formData.get('partner_security_trap');
    if (honeypot) {
      return NextResponse.json({ success: true, message: 'Enquiry received.' }, { status: 200 });
    }

    const contactName = formData.get('contactName') as string;
    const organisationName = formData.get('organisationName') as string;
    const country = formData.get('country') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const organisationType = formData.get('organisationType') as string;
    const website = (formData.get('website') as string) || '';
    const marketsServed = (formData.get('marketsServed') as string) || '';
    const studentVolume = (formData.get('studentVolume') as string) || '';
    const destinationsOfInterest = (formData.get('destinationsOfInterest') as string) || '';
    const enquiryMessage = formData.get('enquiryMessage') as string;
    const consent = formData.get('consent');

    if (!contactName || !organisationName || !country || !email || !phone || !organisationType || !enquiryMessage) {
      return NextResponse.json(
        { success: false, error: 'Please complete all required fields.' },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { success: false, error: 'Please confirm agreement to the partnership communication terms.' },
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

    // Optional document upload validation
    const file = formData.get('document') as File | null;
    let fileName = null;
    if (file && file.size > 0) {
      // 5MB limit
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, error: 'Attached document exceeds maximum size of 5MB.' },
          { status: 400 }
        );
      }
      fileName = file.name;
    }

    /*
     * PRODUCTION INTEGRATION POINT:
     * Forward to admin mailbox (admin@gatewayedutechsea.com) or institutional CRM
     */
    console.log('[Partner Enquiry Received]:', {
      contactName,
      organisationName,
      country,
      website,
      email,
      phone,
      organisationType,
      marketsServed,
      studentVolume,
      destinationsOfInterest,
      enquiryMessage,
      attachedFileName: fileName,
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for contacting Gateway Edutech SEA. Our team will review your organisation and partnership enquiry and respond using the contact details provided.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing partner enquiry:', error);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred. Please try again or email admin@gatewayedutechsea.com directly.' },
      { status: 500 }
    );
  }
}
