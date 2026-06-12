<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Thank You For Contacting Us</title>
</head>
<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:40px 20px;">
        <tr>
            <td align="center">

                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.08);">

                    <!-- Header -->
                    <tr>
                        <td style="background:linear-gradient(135deg,#06b6d4,#2563eb);padding:40px;text-align:center;">
                            <h1 style="margin:0;color:#ffffff;font-size:30px;">
                                Bulk SMS Shop
                            </h1>

                            <p style="margin-top:10px;color:#e0f2fe;font-size:15px;">
                                Thank You For Contacting Us
                            </p>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:40px;">
                        <h2 style="margin-top:0;color:#111827;font-size:24px;">
                            Hello {{ ucfirst($contact->name) }} 👋
                        </h2>

                        <p style="color:#4b5563;font-size:16px;line-height:28px;">
                            Thank you for contacting Bulk SMS Shop.
                            We have successfully received your inquiry and our team will get back to you shortly.
                        </p>

                        <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:20px;margin:30px 0;">

                            <h3 style="margin-top:0;color:#111827;">
                                Your Request
                            </h3>

                            <p style="margin:8px 0;color:#374151;">
                                <strong>Name:</strong> {{ $contact->name }}
                            </p>

                            <p style="margin:8px 0;color:#374151;">
                                <strong>Email:</strong> {{ $contact->email }}
                            </p>

                            @if(!empty($contact->product_interest))
                                <p style="margin:8px 0;color:#374151;">
                                    <strong>Interested In:</strong>
                                    {{ $contact->product_interest }}
                                </p>
                            @endif

                        </div>

                        <p style="color:#4b5563;font-size:16px;line-height:28px;">
                            Our team usually responds within 24 business hours.
                        </p>

                        <p style="color:#4b5563;font-size:16px;line-height:28px;">
                            Thank you for choosing Bulk SMS Shop.
                        </p>
                          
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background:#f9fafb;padding:25px;text-align:center;border-top:1px solid #e5e7eb;">

                            <p style="margin:0;color:#6b7280;font-size:14px;">
                                © {{ date('Y') }} Bulk SMS Shop. All Rights Reserved.
                            </p>

                            <p style="margin-top:10px;color:#6b7280;font-size:13px;">
                                A-19A, 3rd Floor, Mayapuri Industrial Area Phase-II,
                                New Delhi - 110064, India
                            </p>

                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>
</html>