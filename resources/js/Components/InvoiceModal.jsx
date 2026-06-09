import { X, CheckCircle2, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

export default function InvoiceModal({
    isOpen,
    onClose,
    customer,
    plan,
    // paymentId,
     orderNumber,
}) {
    if (!isOpen) return null;

// const downloadInvoice = async () => {
//     try {
//         const invoice = document.getElementById("invoice-content");

//         if (!invoice) {
//             console.error("Invoice not found");
//             return;
//         }

//         const canvas = await html2canvas(invoice, {
//             scale: 2,
//             useCORS: true,
//             backgroundColor: "#ffffff",
//         });

//         const imgData = canvas.toDataURL("image/png");

//         const pdf = new jsPDF("p", "mm", "a4");

//         const pdfWidth = pdf.internal.pageSize.getWidth();

//         const imgProps = pdf.getImageProperties(imgData);

//         const pdfHeight =
//             (imgProps.height * pdfWidth) / imgProps.width;

//         pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

//         pdf.save(`Invoice-${paymentId}.pdf`);

//     } catch (error) {
//         console.error("PDF Error:", error);
//     }
// };
    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="relative bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-white">

                        <button
                            onClick={onClose}
                            className="absolute right-4 top-4 w-10 h-10 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <img
                            src={window.location.origin + "/assets/img/logo.png"}
                            alt="Logo"
                            className="h-12 mx-auto mb-4"
                        />


                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.4 }}
                            className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center mx-auto shadow-lg"
                        >
                            <motion.svg
                                width="50"
                                height="50"
                                viewBox="0 0 52 52"
                            >
                                <motion.path
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M14 27 L22 35 L38 18"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: 0.2,
                                    }}
                                />
                            </motion.svg>
                        </motion.div>

                        <h2 className="text-3xl font-bold text-center mt-4">
                            Payment Successful
                        </h2>

                        <p className="text-center text-green-100 mt-2">
                            Thank you for your purchase
                        </p>
                    </div>

                    {/* Invoice Body */}
                    <div className="p-8">
                    <div id="invoice-content">
                        <div className="flex items-center justify-between border-b pb-4 mb-6">


                        </div>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">
                                Invoice
                            </h3>

                            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                                PAID
                            </span>
                        </div>

                       <div className="grid md:grid-cols-2 gap-4">

                        {/* CUSTOMER DETAILS */}
                        <div className="space-y-3">
                            <h4 className="font-semibold text-gray-500 uppercase text-sm">
                                Customer Details
                            </h4>

                            <p>
                                <strong>Name:</strong> {customer?.name}
                            </p>

                            <p>
                                <strong>Email:</strong> {customer?.email}
                            </p>

                            <p>
                                <strong>Mobile:</strong> {customer?.mobile}
                            </p>

                            {/* COMPANY (optional) */}
                            {customer?.company_name && (
                                <p>
                                    <strong>Company:</strong> {customer.company_name}
                                </p>
                            )}

                            {/* GST (ONLY IF EXISTS) */}
                            {customer?.gst_number && customer.gst_number.trim() !== "" && (
                                <p>
                                    <strong>GST:</strong> {customer.gst_number}
                                </p>
                            )}

                            {/* ADDRESS (ONLY IF EXISTS) */}
                            {customer?.address && customer.address.trim() !== "" && (
                                <p>
                                    <strong>Address:</strong> {customer.address}
                                </p>
                            )}
                        </div>

                        {/* PAYMENT DETAILS */}
                        <div className="space-y-3">
                            <h4 className="font-semibold text-gray-500 uppercase text-sm">
                                Payment Details
                            </h4>

                            <p>
                                <strong>Plan:</strong> {plan?.title}
                            </p>

                            <p>
                                <strong>Price:</strong> <strong className="text-green-600 pl-1">
                                    {plan?.total}
                                </strong>
                            </p>

                      <div className="flex items-center gap-2">
                    <strong className="text-gray-700">Order No(#):</strong>

                    <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                        {orderNumber}
                    </span>
                </div>

                            <p>
                                <strong>Date:</strong> {new Date().toLocaleString()}
                            </p>
                        </div>

                    </div>

                         </div>

                          </div>


                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
