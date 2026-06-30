<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Account Created</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial;">

    <div style="max-width:600px;margin:30px auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 5px 20px rgba(0,0,0,0.1);">

        <!-- Header -->
        <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:20px;text-align:center;color:white;">
            <h2>🎉 Welcome to Our System</h2>
        </div>

        <!-- Body -->
        <div style="padding:30px;color:#333;">
            <p>Hi <b><?php echo e($user->name); ?></b>,</p>

            <p>Your account has been successfully created. Here are your login details:</p>

            <div style="background:#f9fafb;padding:15px;border-radius:8px;margin:20px 0;">
                <p><b>Email:</b> <?php echo e($user->email); ?></p>
                <p><b>Password:</b> <?php echo e($password); ?></p>
            </div>

            <p style="color:red;">
                ⚠️ Please change your password after first login for security.
            </p>

          
        </div>

        <!-- Footer -->
        <div style="text-align:center;padding:15px;font-size:12px;color:#999;">
            © <?php echo e(date('Y')); ?> Your Company. All rights reserved.
        </div>

    </div>

</body>
</html><?php /**PATH /home/bulksmsshop/bulksmsshop/resources/views/emails/account-created.blade.php ENDPATH**/ ?>