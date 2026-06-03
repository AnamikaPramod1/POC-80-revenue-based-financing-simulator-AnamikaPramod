"use client";

export default function WhyThisMatters() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Why This Matters
      </h2>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <p className="text-sm text-gray-700 leading-relaxed">
          Revenue-Based Financing (RBF) enables businesses to access growth
          capital without giving up equity ownership. Instead of fixed loan
          repayments, businesses repay investors through a percentage of future
          revenue, creating greater flexibility during periods of fluctuating
          cash flow.
        </p>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-start gap-3">
          <div className="mt-1 h-2 w-2 rounded-full bg-green-500" />
          <p className="text-sm text-gray-700">
            Founders retain ownership and maintain strategic control.
          </p>
        </div>

        <div className="flex items-start gap-3">
          <div className="mt-1 h-2 w-2 rounded-full bg-blue-500" />
          <p className="text-sm text-gray-700">
            Payments adjust with business performance and revenue levels.
          </p>
        </div>

        <div className="flex items-start gap-3">
          <div className="mt-1 h-2 w-2 rounded-full bg-purple-500" />
          <p className="text-sm text-gray-700">
            Provides an alternative to traditional debt and equity financing.
          </p>
        </div>
      </div>
    </div>
  );
}