"use client";

import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import useCartStore from "../stores/cartStore";

import { PaymentFormInputs, PaymentFormSchema } from "@/types";

const PaymentForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { clearCart } = useCartStore();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PaymentFormInputs>({
    resolver: zodResolver(PaymentFormSchema),
    defaultValues: {
      paymentMethod: "cod",
    },
  });

  const selectedMethod = watch("paymentMethod");

  const handlePaymentForm: SubmitHandler<PaymentFormInputs> = (data) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      clearCart();
      toast.success("Order Placed Successfully!");
      alert(`Order Placed! Payment Method: ${data.paymentMethod.toUpperCase()}`);
      router.push("/");
    }, 1500);
  };

  return (
    <form
      onSubmit={handleSubmit(handlePaymentForm)}
      className="flex flex-col gap-6"
    >
      {/* HEADER */}
      <div>
        <h2 className="text-2xl font-semibold text-primary-green font-[family-name:var(--font-heading)]">Payment Method</h2>

        <p className="text-sm text-gray-500 mt-1 font-light">
          Choose your preferred payment option.
        </p>
      </div>

      {/* PAYMENT METHODS */}
      <div className="flex flex-col gap-4">
        {/* UPI */}
        <label
          className={`border rounded-2xl p-4 cursor-pointer transition ${
            selectedMethod === "upi"
              ? "border-primary-green bg-primary-green/5"
              : "border-gray-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <input type="radio" value="upi" {...register("paymentMethod")} />

            <div>
              <p className="font-semibold text-gray-900">UPI Payment</p>

              <p className="text-xs text-gray-500 font-light">
                Google Pay, PhonePe, Paytm, BHIM
              </p>
            </div>
          </div>
        </label>

        {/* CARD */}
        <label
          className={`border rounded-2xl p-4 cursor-pointer transition ${
            selectedMethod === "card"
              ? "border-primary-green bg-primary-green/5"
              : "border-gray-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <input type="radio" value="card" {...register("paymentMethod")} />

            <div>
              <p className="font-semibold text-gray-900">Credit / Debit Card</p>

              <p className="text-xs text-gray-500 font-light">Visa, Mastercard, RuPay</p>
            </div>
          </div>
        </label>

        {/* COD */}
        <label
          className={`border rounded-2xl p-4 cursor-pointer transition ${
            selectedMethod === "cod"
              ? "border-primary-green bg-primary-green/5"
              : "border-gray-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <input type="radio" value="cod" {...register("paymentMethod")} />

            <div>
              <p className="font-semibold text-gray-900">Cash On Delivery</p>

              <p className="text-xs text-gray-500 font-light">
                Pay when your order arrives
              </p>
            </div>
          </div>
        </label>
      </div>

      {errors.paymentMethod && (
        <p className="text-red-500 text-sm">{errors.paymentMethod.message}</p>
      )}

      {/* CARD DETAILS */}
      {selectedMethod === "card" && (
        <div className="grid md:grid-cols-2 gap-4 border border-[#c89b3c]/25 rounded-2xl p-6 bg-white/50">
          <div className="md:col-span-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Card Holder Name</label>

            <input
              {...register("cardHolderName")}
              placeholder="John Doe"
              className="w-full mt-1 border border-gray-300 rounded-xl p-3 outline-none focus:border-primary-green text-sm bg-white"
            />

            {errors.cardHolderName && (
              <p className="text-red-500 text-xs mt-1">
                {errors.cardHolderName.message}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Card Number</label>

            <input
              {...register("cardNumber")}
              placeholder="1234567812345678"
              className="w-full mt-1 border border-gray-300 rounded-xl p-3 outline-none focus:border-primary-green text-sm bg-white"
            />

            {errors.cardNumber && (
              <p className="text-red-500 text-xs mt-1">
                {errors.cardNumber.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Expiry Month</label>

            <input
              {...register("expiryMonth")}
              placeholder="MM"
              className="w-full mt-1 border border-gray-300 rounded-xl p-3 outline-none focus:border-primary-green text-sm bg-white"
            />

            {errors.expiryMonth && (
              <p className="text-red-500 text-xs mt-1">
                {errors.expiryMonth.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Expiry Year</label>

            <input
              {...register("expiryYear")}
              placeholder="YYYY"
              className="w-full mt-1 border border-gray-300 rounded-xl p-3 outline-none focus:border-primary-green text-sm bg-white"
            />

            {errors.expiryYear && (
              <p className="text-red-500 text-xs mt-1">
                {errors.expiryYear.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">CVV</label>

            <input
              type="password"
              {...register("cvv")}
              placeholder="***"
              className="w-full mt-1 border border-gray-300 rounded-xl p-3 outline-none focus:border-primary-green text-sm bg-white"
            />

            {errors.cvv && (
              <p className="text-red-500 text-xs mt-1">{errors.cvv.message}</p>
            )}
          </div>
        </div>
      )}

      {/* SUBMIT */}
      <button
        type="submit"
        disabled={isLoading}
        className="bg-primary-green hover:bg-primary-green-hover disabled:bg-gray-400 text-white py-3.5 rounded-xl font-semibold transition uppercase tracking-wider text-xs cursor-pointer shadow-xs hover:shadow-md mt-2"
      >
        {isLoading ? "Processing..." : "Complete Payment & Place Order"}
      </button>
    </form>
  );
};

export default PaymentForm;
