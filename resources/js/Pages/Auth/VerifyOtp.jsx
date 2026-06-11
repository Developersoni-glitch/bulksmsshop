import { useState, useRef } from "react";
import axios from "axios";




export default function VerifyOtp() {
    const [loading, setLoading] = useState(false);

    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const inputsRef = useRef([]);

    const handleChange = (value, index) => {
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // auto move next
        if (value && index < 5) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    const verify = async () => {
   try {
           const finalOtp = otp.join("").trim();

        if (finalOtp.length !== 6) {
            alert("Please enter complete OTP");
            return;
        }
        
          setLoading(true);

        await axios.post('/verify-otp', { otp: finalOtp });

        window.location.href = '/dashboard';
         } catch (error) {
        console.log(error.response?.data);
    } finally {
        setLoading(false);
    }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-purple-100">

            <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl bg-white/70 backdrop-blur-md border border-gray-200">

                {/* Title */}
                <h2 className="text-2xl font-bold text-center text-gray-800">
                    Verify OTP
                </h2>

                <p className="text-center text-gray-500 text-sm mt-1">
                    Enter the 6-digit code sent to your email
                </p>

                {/* OTP Boxes */}
                <div className="flex justify-center gap-3 mt-6">
                    {otp.map((value, index) => (
                        <input
                            key={index}
                            ref={(el) => (inputsRef.current[index] = el)}
                            value={value}
                            onChange={(e) => handleChange(e.target.value, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            maxLength={1}
                            className="w-12 h-14 text-center text-xl font-bold border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                        />
                    ))}
                </div>

               
               {/* Button */}
            <button
                onClick={verify}
                disabled={loading}
                className="mt-6 w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-md hover:opacity-90 transition flex items-center justify-center"
            >
                {loading ? (
                    <div className="flex items-center gap-2">
                        <svg
                            className="animate-spin h-5 w-5 text-white"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="none"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"
                            />
                        </svg>
                        Verifying...
                    </div>
                ) : (
                    "Verify OTP"
                )}
            </button>

                {/* Footer */}
                <p className="text-center text-xs text-gray-400 mt-4">
                    Didn’t receive code? Check spam or resend
                </p>

            </div>
        </div>
    );
}