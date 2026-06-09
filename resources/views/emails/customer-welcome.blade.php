<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Account Created</title>
</head>
<body>

    <h2>Hello {{ $user->name }}</h2>

    <p>Your account has been created successfully.</p>

    <p>
        <strong>Email:</strong> {{ $user->email }}
    </p>

    <p>
        <strong>Password:</strong> {{ $password }}
    </p>

    <p>
        Please login and change your password after first login.
    </p>

</body>
</html>
