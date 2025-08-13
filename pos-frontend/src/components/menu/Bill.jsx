import React, {useState} from 'react';
import {useSelector, useDispatch} from "react-redux";
import {getTotalPrice, clearCart} from "../../redux/slices/cartSlice.js";
import {enqueueSnackbar} from "notistack";
import {createOrderRazorpay, verifyPaymentRazorpay, createOrder} from "../../https/index.js";

function loadScript(src) {
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = () => {
            resolve(true);
        };
        script.onerror = () => {
            resolve(false);
        };
        document.body.appendChild(script);
    });
}

function Bill() {

    const cartData = useSelector((state) => state.cart);
    const total = useSelector(getTotalPrice);
    const taxRate = 5.25
    const tax = (total * taxRate) / 100;
    const totalPriceWithTax = total + tax;
    const customerData = useSelector((state) => state.customer);
    const dispatch = useDispatch();

    const [paymentMethod, setPaymentMethod] = useState();

    const createOrderInDatabase = async (paymentResponse = null) => {
        try {
            const orderData = {
                customerDetails: {
                    name: customerData.name || "Guest",
                    phone: customerData.phone || "",
                    guests: customerData.guests || 1
                },
                orderStatus: paymentMethod === "Cash" ? "Confirmed" : "Paid",
                bills: {
                    total: total,
                    tax: tax,
                    totalWithTax: totalPriceWithTax
                },
                items: cartData.map(item => ({
                    productId: item.id,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                paymentMethod: paymentMethod,
                paymentDetails: paymentResponse
            };

            const response = await createOrder(orderData);
            enqueueSnackbar("Order created successfully!", { variant: "success" });
            dispatch(clearCart());
            return response.data;
        } catch (error) {
            console.error("Error creating order:", error);
            enqueueSnackbar("Failed to create order", { variant: "error" });
        }
    };

    const handlePrintReceipt = () => {
        if (cartData.length === 0) {
            enqueueSnackbar("No items in cart to print", { variant: "warning" });
            return;
        }

        // Create a printable receipt
        const receiptContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Receipt</title>
                <style>
                    body { font-family: Arial, sans-serif; max-width: 300px; margin: 0 auto; }
                    .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; }
                    .item { display: flex; justify-content: space-between; margin: 5px 0; }
                    .total { border-top: 2px solid #000; padding-top: 10px; font-weight: bold; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h2>Restaurant POS System</h2>
                    <p>Receipt</p>
                    <p>Date: ${new Date().toLocaleDateString()}</p>
                    <p>Time: ${new Date().toLocaleTimeString()}</p>
                </div>
                <div class="items">
                    <h3>Items:</h3>
                    ${cartData.map(item => `
                        <div class="item">
                            <span>${item.name} x${item.quantity}</span>
                            <span>Rs.${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="total">
                    <div class="item">
                        <span>Subtotal:</span>
                        <span>Rs.${total.toFixed(2)}</span>
                    </div>
                    <div class="item">
                        <span>Tax (${taxRate}%):</span>
                        <span>Rs.${tax.toFixed(2)}</span>
                    </div>
                    <div class="item">
                        <span>Total:</span>
                        <span>Rs.${totalPriceWithTax.toFixed(2)}</span>
                    </div>
                </div>
                <div style="text-align: center; margin-top: 20px;">
                    <p>Thank you for your business!</p>
                </div>
            </body>
            </html>
        `;

        const printWindow = window.open('', '_blank');
        printWindow.document.write(receiptContent);
        printWindow.document.close();
        printWindow.print();
        printWindow.close();
    };

    const handlePlaceOrder = async () => {
        if (!paymentMethod) {
            enqueueSnackbar("Please select a payment method!", {variant: "warning"});
            return;
        }

        if (cartData.length === 0) {
            enqueueSnackbar("No items in cart!", {variant: "warning"});
            return;
        }

        // If Cash payment, create order directly
        if (paymentMethod === "Cash") {
            await createOrderInDatabase();
            return;
        }

        // For Online payment, proceed with Razorpay
        try {
            const res = await loadScript(
                "https://checkout.razorpay.com/v1/checkout.js"
            );

            if (!res) {
                enqueueSnackbar("Razorpay SDK failed to load. Are you online?", {
                    variant: "warning",
                });
                return;
            }

            const reqData = {
                amount: totalPriceWithTax * 100,
                currency: "LKR",
            };
            const { data } = await createOrderRazorpay(reqData);

            const options = {
                key: `${import.meta.env.VITE_RAZORPAY_KEY_ID}`,
                amount: data.order.amount,
                currency: data.order.currency,
                name: "Restaurant POS System",
                description: "Secure Payment for Your Meal",
                order_id: data.order.id,
                handler: async function (response) {
                    try {
                        // Verify payment
                        const verification = await verifyPaymentRazorpay({
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature
                        });
                        
                        if (verification.data.success) {
                            // Create order in database
                            await createOrderInDatabase(response);
                            enqueueSnackbar("Payment successful! Order placed.", { variant: "success" });
                        } else {
                            enqueueSnackbar("Payment verification failed", { variant: "error" });
                        }
                    } catch (error) {
                        console.error("Payment verification error:", error);
                        enqueueSnackbar("Payment verification failed", { variant: "error" });
                    }
                },
                prefill: {
                    name: customerData.name || "Guest",
                    email: "",
                    contact: customerData.phone || "",
                },
                theme: { color: "#025cca" },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();

        } catch (error) {
            console.log(error)
            enqueueSnackbar("Payment failed", {
                variant: "error",
            });
        }
    }

    return (
        <>
            <div className="flex items-center justify-between px-5 mt-2">
                <p className="text-xs text-[#ababab] font-medium mt-2">Items({cartData.length})</p>
                <h1 className="text-[#f5f5f5] text-md font-bold">Rs.{total.toFixed(2)}</h1>
            </div>
            <div className="flex items-center justify-between px-5 mt-2">
                <p className="text-xs text-[#ababab] font-medium mt-2">Tax({taxRate}%)</p>
                <h1 className="text-[#f5f5f5] text-md font-bold">Rs.{tax.toFixed(2)}</h1>
            </div>
            <div className="flex items-center justify-between px-5 mt-2">
                <p className="text-xs text-[#ababab] font-medium mt-2">Total with Tax</p>
                <h1 className="text-[#f5f5f5] text-md font-bold">Rs.{totalPriceWithTax.toFixed(2)}</h1>
            </div>
            <div className="flex items-center gap-3 px-5 mt-4">
                <button onClick={() => setPaymentMethod("Cash")} className={`bg-[#1f1f1f] cursor-pointer px-4 py-2 w-full rounded-lg text-[#ababab] font-semibold ${paymentMethod === "Cash" ? "bg-[#383737]" : ""}`}>Cash</button>
                <button onClick={() => setPaymentMethod("Online")} className={`bg-[#1f1f1f] cursor-pointer px-4 py-2 w-full rounded-lg text-[#ababab] font-semibold ${paymentMethod === "Online" ? "bg-[#383737]" : ""}`}>Online</button>
            </div>
            <div className="flex items-center gap-3 px-5 mt-4">
                <button onClick={handlePrintReceipt} className="bg-[#025cca] px-4 py-2 w-full rounded-lg text-[#f5f5f5] cursor-pointer font-semibold text-lg">Print Receipt</button>
                <button onClick={handlePlaceOrder} className="bg-[#f6b100] px-4 py-2 w-full cursor-pointer rounded-lg text-[#1f1f1f] font-semibold text-lg">Place Order</button>
            </div>
        </>
    );
}

export default Bill;