export async function initializePaystackPayment(amount: number, email: string) {
  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: amount * 100,
      email,
      currency: "NGN",
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Paystack initialization failed");
  }

  return res.json();
}

export async function verifyPaystackPayment(reference: string) {
  const res = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
    },
  });

  if (!res.ok) {
    throw new Error("Paystack verification failed");
  }

  return res.json();
}
