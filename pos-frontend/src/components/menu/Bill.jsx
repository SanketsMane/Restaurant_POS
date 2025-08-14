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
    const [showPrintOptions, setShowPrintOptions] = useState(false);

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

    const handlePrintReceiptInline = () => {
        if (cartData.length === 0) {
            enqueueSnackbar("No items in cart to print", { variant: "warning" });
            return;
        }

        // Create inline receipt for current page printing
        const originalContent = document.body.innerHTML;
        const printContent = `
            <div style="font-family: 'Courier New', monospace; max-width: 300px; margin: 0 auto; padding: 20px;">
                <div style="text-align: center; border-bottom: 2px solid #000; padding-bottom: 15px; margin-bottom: 15px;">
                    <h2 style="margin: 0 0 10px 0;">Smart Dine POS</h2>
                    <p style="margin: 5px 0;"><strong>Receipt</strong></p>
                    <p style="margin: 5px 0;">Date: ${new Date().toLocaleDateString('en-IN')}</p>
                    <p style="margin: 5px 0;">Time: ${new Date().toLocaleTimeString('en-IN')}</p>
                    ${customerData.name ? `<p style="margin: 5px 0;">Customer: ${customerData.name}</p>` : ''}
                </div>
                
                <div>
                    <h3 style="margin: 15px 0 10px 0;">Order Details:</h3>
                    ${cartData.map(item => `
                        <div style="display: flex; justify-content: space-between; margin: 8px 0;">
                            <span>${item.name} x${item.quantity}</span>
                            <span>Rs.${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div style="border-top: 2px solid #000; padding-top: 10px; margin-top: 15px;">
                    <div style="display: flex; justify-content: space-between; margin: 5px 0;">
                        <span>Subtotal:</span>
                        <span>Rs.${total.toFixed(2)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin: 5px 0;">
                        <span>Tax (${taxRate}%):</span>
                        <span>Rs.${tax.toFixed(2)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin: 10px 0; font-weight: bold; font-size: 16px;">
                        <span>TOTAL:</span>
                        <span>Rs.${totalPriceWithTax.toFixed(2)}</span>
                    </div>
                </div>
                
                <div style="text-align: center; margin-top: 20px; border-top: 1px solid #000; padding-top: 15px;">
                    <p>Thank you for dining with us!</p>
                    <p style="font-size: 12px;">Receipt ID: ${Date.now()}</p>
                </div>
            </div>
        `;

        // Replace page content temporarily
        document.body.innerHTML = printContent;
        
        // Print
        window.print();
        
        // Restore original content
        document.body.innerHTML = originalContent;
        
        // Re-bind React components (this is a workaround, but functional)
        window.location.reload();
    };

    const handlePrintReceipt = () => {
        if (cartData.length === 0) {
            enqueueSnackbar("No items in cart to print", { variant: "warning" });
            return;
        }

        try {
            // Create a printable receipt with better styling
            const receiptContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <title>Receipt - Restaurant POS</title>
                    <style>
                        @media print {
                            body { margin: 0; }
                            .no-print { display: none !important; }
                        }
                        body { 
                            font-family: 'Courier New', monospace; 
                            max-width: 300px; 
                            margin: 20px auto; 
                            padding: 20px;
                            background: white;
                            color: black;
                        }
                        .header { 
                            text-align: center; 
                            border-bottom: 2px solid #000; 
                            padding-bottom: 15px; 
                            margin-bottom: 15px;
                        }
                        .header h2 { margin: 0 0 10px 0; font-size: 18px; }
                        .header p { margin: 5px 0; font-size: 12px; }
                        .item { 
                            display: flex; 
                            justify-content: space-between; 
                            margin: 8px 0; 
                            font-size: 12px;
                            line-height: 1.4;
                        }
                        .item-name { flex: 1; }
                        .item-price { font-weight: bold; }
                        .items h3 { margin: 15px 0 10px 0; font-size: 14px; }
                        .separator { 
                            border-top: 1px dashed #000; 
                            margin: 10px 0; 
                        }
                        .total { 
                            border-top: 2px solid #000; 
                            padding-top: 10px; 
                            font-weight: bold; 
                            margin-top: 15px;
                        }
                        .footer { 
                            text-align: center; 
                            margin-top: 20px; 
                            padding-top: 15px;
                            border-top: 1px solid #000;
                            font-size: 12px;
                        }
                        .print-button {
                            margin: 20px auto;
                            display: block;
                            padding: 10px 20px;
                            background: #025cca;
                            color: white;
                            border: none;
                            border-radius: 5px;
                            cursor: pointer;
                            font-size: 14px;
                        }
                    </style>
                </head>
                <body>
                    <button class="print-button no-print" onclick="window.print()">Print Receipt</button>
                    
                    <div class="header">
                        <h2>Smart Dine POS</h2>
                        <p><strong>Receipt</strong></p>
                        <p>Date: ${new Date().toLocaleDateString('en-IN')}</p>
                        <p>Time: ${new Date().toLocaleTimeString('en-IN')}</p>
                        ${customerData.name ? `<p>Customer: ${customerData.name}</p>` : ''}
                        ${customerData.guests ? `<p>Guests: ${customerData.guests}</p>` : ''}
                    </div>
                    
                    <div class="items">
                        <h3>Order Details:</h3>
                        ${cartData.map(item => `
                            <div class="item">
                                <span class="item-name">${item.name} x${item.quantity}</span>
                                <span class="item-price">Rs.${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="separator"></div>
                    
                    <div class="total">
                        <div class="item">
                            <span>Subtotal:</span>
                            <span>Rs.${total.toFixed(2)}</span>
                        </div>
                        <div class="item">
                            <span>Tax (${taxRate}%):</span>
                            <span>Rs.${tax.toFixed(2)}</span>
                        </div>
                        <div class="separator"></div>
                        <div class="item" style="font-size: 14px;">
                            <span><strong>TOTAL:</strong></span>
                            <span><strong>Rs.${totalPriceWithTax.toFixed(2)}</strong></span>
                        </div>
                    </div>
                    
                    <div class="footer">
                        <p>Thank you for dining with us!</p>
                        <p>Visit us again soon!</p>
                        <p style="margin-top: 10px; font-size: 10px;">Receipt ID: ${Date.now()}</p>
                    </div>
                    
                    <script>
                        // Auto-focus and prepare for printing
                        window.onload = function() {
                            window.focus();
                        };
                        
                        // Alternative print method for better browser compatibility
                        function printReceipt() {
                            try {
                                window.print();
                            } catch (e) {
                                alert('Print failed. Please use Ctrl+P (Windows) or Cmd+P (Mac) to print manually.');
                            }
                        }
                    </script>
                </body>
                </html>
            `;

            // Try different methods for better compatibility
            const printWindow = window.open('', '_blank', 'width=400,height=600,scrollbars=yes,resizable=yes');
            
            if (!printWindow) {
                // Fallback if popup is blocked
                enqueueSnackbar("Popup blocked! Please allow popups for printing or use Ctrl+P to print this page.", { 
                    variant: "warning",
                    autoHideDuration: 5000
                });
                
                // Alternative: Create a new tab with the receipt
                const blob = new Blob([receiptContent], { type: 'text/html' });
                const url = URL.createObjectURL(blob);
                const newTab = window.open(url, '_blank');
                
                if (newTab) {
                    newTab.onload = () => {
                        setTimeout(() => {
                            newTab.print();
                            URL.revokeObjectURL(url);
                        }, 500);
                    };
                } else {
                    throw new Error("Unable to open print window");
                }
                return;
            }

            printWindow.document.open();
            printWindow.document.write(receiptContent);
            printWindow.document.close();

            // Wait for the content to load before printing
            printWindow.onload = () => {
                setTimeout(() => {
                    try {
                        printWindow.focus();
                        printWindow.print();
                        
                        // Close window after printing (optional)
                        setTimeout(() => {
                            printWindow.close();
                        }, 1000);
                        
                    } catch (error) {
                        console.error("Print error:", error);
                        enqueueSnackbar("Print function not available. Please use browser's print option.", { 
                            variant: "info" 
                        });
                    }
                }, 500);
            };

            enqueueSnackbar("Receipt opened in new window. Click print if it doesn't print automatically.", { 
                variant: "info" 
            });

        } catch (error) {
            console.error("Receipt generation error:", error);
            enqueueSnackbar("Failed to generate receipt. Please try again.", { variant: "error" });
        }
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
            
            {/* Print Options */}
            <div className="px-5 mt-4">
                <div className="relative">
                    <button 
                        onClick={() => setShowPrintOptions(!showPrintOptions)} 
                        className="bg-[#025cca] px-4 py-2 w-full rounded-lg text-[#f5f5f5] cursor-pointer font-semibold text-lg mb-2"
                    >
                        Print Receipt {showPrintOptions ? '▲' : '▼'}
                    </button>
                    
                    {showPrintOptions && (
                        <div className="bg-[#2a2a2a] rounded-lg p-3 mb-2 border border-[#383838]">
                            <div className="flex flex-col gap-2">
                                <button 
                                    onClick={() => { handlePrintReceipt(); setShowPrintOptions(false); }} 
                                    className="bg-[#1f1f1f] hover:bg-[#383737] px-3 py-2 rounded text-[#f5f5f5] text-sm"
                                >
                                    🖨️ Print in New Window
                                </button>
                                <button 
                                    onClick={() => { handlePrintReceiptInline(); setShowPrintOptions(false); }} 
                                    className="bg-[#1f1f1f] hover:bg-[#383737] px-3 py-2 rounded text-[#f5f5f5] text-sm"
                                >
                                    📄 Print Current Page
                                </button>
                                <button 
                                    onClick={() => { navigator.clipboard.writeText(`Receipt: ${cartData.map(item => item.name + ' x' + item.quantity).join(', ')} | Total: Rs.${totalPriceWithTax.toFixed(2)}`); enqueueSnackbar("Receipt copied to clipboard!", { variant: "success" }); setShowPrintOptions(false); }} 
                                    className="bg-[#1f1f1f] hover:bg-[#383737] px-3 py-2 rounded text-[#f5f5f5] text-sm"
                                >
                                    📋 Copy to Clipboard
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                
                <button onClick={handlePlaceOrder} className="bg-[#f6b100] px-4 py-2 w-full cursor-pointer rounded-lg text-[#1f1f1f] font-semibold text-lg">Place Order</button>
            </div>
        </>
    );
}

export default Bill;