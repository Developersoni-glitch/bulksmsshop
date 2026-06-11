<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <title>Password Changed</title>
</head>

<body style="margin:0; padding:0; background:#f4f6fb; font-family:Arial, sans-serif;">

    <div
        style="max-width:600px; margin:40px auto; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 25px rgba(0,0,0,0.08);">

        <!-- Header -->
        <div style="background:linear-gradient(135deg,#4f46e5,#06b6d4); padding:30px; color:#fff; text-align:center;">
            <h1 style="margin:0; font-size:22px;">Security Alert</h1>
            <p style="margin:5px 0 0; font-size:14px; opacity:0.9;">Your account password was changed</p>
        </div>

        <!-- Body -->
        <div style="padding:30px; color:#333;">

            <h2 style="margin-top:0;">Hello {{ $user->name }},</h2>

            <p style="font-size:15px; line-height:1.6;">
                We wanted to let you know that your account password has been successfully updated.
            </p>

            <div
                style="background:#f9fafb; border-left:4px solid #4f46e5; padding:15px; margin:20px 0; border-radius:8px;">
                <p style="margin:0; font-size:14px;">
                    If this was you, you can safely ignore this email.
                </p>
            </div>

            <p style="font-size:15px; line-height:1.6; color:#b91c1c;">
                If you did NOT make this change, please reset your password immediately or contact support.
            </p>



            <p style="font-size:14px; color:#666;">
                Thanks,<br>
                <strong>Security Team</strong>
            </p>

        </div>



    </div>

</body>

</html>
