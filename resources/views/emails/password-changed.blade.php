<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Changed</title>
</head>

<body style="margin:0; padding:0; background:#f3f4f6; font-family:Arial, sans-serif;">

    <div
        style="max-width:600px; margin:40px auto; background:#ffffff; border-radius:14px; overflow:hidden; box-shadow:0 10px 25px rgba(0,0,0,0.08);">

        <!-- Header -->
        <div style="background:linear-gradient(135deg,#4f46e5,#06b6d4); padding:32px; text-align:center; color:#fff;">
            <h1 style="margin:0; font-size:20px; letter-spacing:0.5px;">
                Security Alert
            </h1>
            <p style="margin:6px 0 0; font-size:13px; opacity:0.9;">
                Password update notification
            </p>
        </div>

        <!-- Body -->
        <div style="padding:32px; color:#111827;">

            <h2 style="margin:0 0 15px; font-size:18px;">
                Hello {{ $user->name }},
            </h2>

            <p style="font-size:14px; line-height:1.7; color:#4b5563;">
                We’re letting you know that your account password was successfully changed.
            </p>

            <!-- Info Box -->
            <div
                style="background:#f9fafb; border-left:4px solid #4f46e5; padding:14px 16px; margin:22px 0; border-radius:8px;">
                <p style="margin:0; font-size:13px; color:#374151;">
                    If this was you, no further action is required.
                </p>
            </div>

            <!-- Warning -->
            <p style="font-size:14px; line-height:1.7; color:#b91c1c; margin-top:20px;">
                If you did not make this change, secure your account immediately by resetting your password.
            </p>

            <!-- Divider -->
            <hr style="border:none; border-top:1px solid #e5e7eb; margin:25px 0;">

            <p style="font-size:13px; color:#6b7280;">
                Stay safe,<br>
                <strong style="color:#111827;">Security Team</strong>
            </p>

        </div>

        <!-- Footer -->
        <div style="background:#f9fafb; padding:14px; text-align:center; font-size:12px; color:#9ca3af;">
            © {{ date('Y') }} {{ config('app.name') }}. All rights reserved.
        </div>

    </div>

</body>

</html>
