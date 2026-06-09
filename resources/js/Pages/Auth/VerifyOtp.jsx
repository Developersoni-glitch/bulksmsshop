import { useState } from "react";
import axios from "axios";

export default function VerifyOtp() {

    const [otp, setOtp] = useState("");

    const verify = async () => {
        await axios.post('/verify-otp', { otp });
        window.location.href = '/dashboard';
    };

    return (
        <div className="flex items-center justify-center h-screen">
            <div className="bg-white p-6 rounded-xl shadow w-96">

                <h2 className="text-xl font-bold text-center">
                    Verify OTP
                </h2>

                <input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    className="border w-full mt-4 p-3 rounded-lg"
                />

                <button
                    onClick={verify}
                    className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg"
                >
                    Verify
                </button>

            </div>
        </div>
    );
}