<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $greeting ?? 'Reset Password' }}</title>
</head>

<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial, Helvetica, sans-serif;">

    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f4f6;padding:40px 0;">
        <tr>
            <td align="center">

                <!-- Container -->
                <table role="presentation" width="600" cellspacing="0" cellpadding="0"
                    style="background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.08);">

                    <!-- Header -->
                    <tr>
                        <td
                            style="background:linear-gradient(135deg,#4f46e5,#2563eb);padding:28px;text-align:center;color:#fff;">
                            <h1 style="margin:0;font-size:20px;letter-spacing:0.5px; color:#fff;">
                                {{ config('app.name') }}
                            </h1>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:40px 35px;color:#111827;">

                            <h2 style="margin:0 0 15px;font-size:22px;color:#111827;">
                                Reset your password
                            </h2>

                            <p style="font-size:14px;line-height:1.7;color:#4b5563;margin:0 0 25px;">
                                We received a request to reset your password.
                                Click the button below to choose a new one.
                            </p>

                            <!-- Button -->
                            <div style="text-align:center;margin:35px 0;">
                                <a href="{{ $actionUrl }}"
                                    style="background:#2563eb;color:#ffffff;
                                          padding:12px 26px;
                                          text-decoration:none;
                                          border-radius:8px;
                                          font-weight:600;
                                          display:inline-block;
                                          font-size:14px;">
                                    Reset Password
                                </a>
                            </div>

                            <p style="font-size:13px;color:#6b7280;line-height:1.6;margin-top:30px;">
                                If you did not request this, you can safely ignore this email.
                                Your account will remain secure.
                            </p>

                            <hr style="border:none;border-top:1px solid #e5e7eb;margin:30px 0;">

                            <p style="font-size:12px;color:#9ca3af;line-height:1.6;">
                                This link will expire for security reasons.
                            </p>

                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background:#f9fafb;text-align:center;padding:18px;font-size:12px;color:#9ca3af;">
                            © {{ date('Y') }} {{ config('app.name') }}. All rights reserved.
                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>

</html>
