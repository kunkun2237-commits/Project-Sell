// Components/PaymentMethods.jsx (CREATE THIS NEW FILE)
import React from "react";
import { FaQrcode, FaCreditCard, FaMoneyBillWave } from "react-icons/fa";

const PaymentMethods = ({ selectedMethod, onMethodChange }) => {
    const paymentMethods = [
        {
            id: "aba_qr",
            name: "ABA Pay",
            icon: <FaQrcode className="text-blue-600" />,
            description: "Scan QR with ABA Mobile"
        },
        {
            id: "acleda_qr",
            name: "Acleda QR",
            icon: <FaQrcode className="text-green-600" />,
            description: "Scan QR with Acleda Mobile"
        },
        {
            id: "credit_card",
            name: "Credit Card",
            icon: <FaCreditCard className="text-purple-600" />,
            description: "Pay with Visa/MasterCard"
        },
        {
            id: "cash",
            name: "Cash on Delivery",
            icon: <FaMoneyBillWave className="text-green-600" />,
            description: "Pay when you receive items"
        }
    ];

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Payment Method</h3>
            {paymentMethods.map((method) => (
                <label
                    key={method.id}
                    className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${selectedMethod === method.id
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                >
                    <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={selectedMethod === method.id}
                        onChange={() => onMethodChange(method.id)}
                        className="text-green-500 focus:ring-green-500"
                    />
                    <div className="ml-4 flex items-center gap-4">
                        <div className="text-2xl">
                            {method.icon}
                        </div>
                        <div>
                            <div className="font-semibold text-gray-900">{method.name}</div>
                            <div className="text-sm text-gray-600">{method.description}</div>
                        </div>
                    </div>
                </label>
            ))}
        </div>
    );
};

export default PaymentMethods;