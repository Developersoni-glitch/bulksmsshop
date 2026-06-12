<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
</head>
<body style="font-family: Arial, sans-serif; background:#f4f7fb; padding:30px;">

    <div style="max-width:700px;margin:auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.08);">

        <div style="background:linear-gradient(90deg,#06b6d4,#2563eb);padding:20px;color:#fff;">
            <h2 style="margin:0;">New Contact Form Inquiry</h2>
        </div>

        <div style="padding:30px;">

            <p>A new message has been submitted from your website.</p>

            <table style="width:100%;border-collapse:collapse;">

                <tr>
                    <td style="padding:10px;font-weight:bold;">Name</td>
                    <td style="padding:10px;">{{ $contact['name'] }}</td>
                </tr>

                <tr style="background:#f8fafc;">
                    <td style="padding:10px;font-weight:bold;">Phone</td>
                    <td style="padding:10px;">{{ $contact['mobile_no'] }}</td>
                </tr>

                <tr>
                    <td style="padding:10px;font-weight:bold;">Email</td>
                    <td style="padding:10px;">{{ $contact['email'] }}</td>
                </tr>

                <tr style="background:#f8fafc;">
                    <td style="padding:10px;font-weight:bold;">Designation</td>
                    <td style="padding:10px;">{{ $contact['designation'] ?? 'N/A' }}</td>
                </tr>

                <tr>
                    <td style="padding:10px;font-weight:bold;">Company Name</td>
                    <td style="padding:10px;">{{ $contact['company'] ?? 'N/A' }}</td>
                </tr>

                <tr style="background:#f8fafc;">
                    <td style="padding:10px;font-weight:bold;">Product Interest</td>
                    <td style="padding:10px;">{{ $contact['product_interest'] ?? 'N/A' }}</td>
                </tr>

            </table>

            <div style="margin-top:20px;padding:15px;background:#f8fafc;border-radius:8px;">
                <strong>Message:</strong><br><br>
                {{ $contact['message'] }}
            </div>

        </div>

    </div>

</body>
</html>