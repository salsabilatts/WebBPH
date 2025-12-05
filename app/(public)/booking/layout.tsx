"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const steps = [
  { key: "patient", step: 1, label: "Patient", path: "/booking/start" },
  { key: "service", step: 2, label: "Service", path: "/booking/service" },
  { key: "schedule", step: 3, label: "Schedule", path: "/booking/schedules" },
  { key: "partner", step: 4, label: "Partner", path: "/booking/partners" },
  { key: "confirm", step: 5, label: "Confirm", path: "/booking/confirm" },
];

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(1);

  // 🧠 Read progress from localStorage
  useEffect(() => {
    const booking = JSON.parse(localStorage.getItem("booking") || "{}");

    let maxStep = 1;

    if (booking.patientId) maxStep = 2;
    if (booking.serviceId) maxStep = 3;
    if (booking.schedule) maxStep = 4;
    if (booking.partner) maxStep = 5;

    setCurrentStep(maxStep);

    // 🚧 Guard: prevent skipping steps
    const foundStep = steps.find((s) => pathname.includes(s.path));

    if (!foundStep) return;

    // if (foundStep.step > maxStep) {
    //   // Example: user tries to go to Partner without schedule
    //   router.replace(`/booking/${steps[maxStep - 1].key}`);
    // }
  }, [pathname, router]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER & STEPS */}
      <div className="px-6 py-8 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-blue-600 mb-6">
          Book a Service
        </h1>

        <div className="flex items-center justify-between">
          {steps.map((item, index) => (
            <div key={item.step} className="flex items-center gap-3">
              <div
                className={`w-9 h-9 flex items-center justify-center rounded-full border-2 text-sm font-semibold transition
                  ${
                    item.step === currentStep
                      ? "bg-blue-600 text-white border-blue-600"
                      : item.step < currentStep
                      ? "bg-emerald-500 text-white border-emerald-500"
                      : "border-gray-300 text-gray-500"
                  }
                `}
              >
                {item.step}
              </div>

              <span
                className={`text-sm font-medium ${
                  item.step <= currentStep
                    ? "text-gray-700"
                    : "text-gray-400"
                }`}
              >
                {item.label}
              </span>

              {index < steps.length - 1 && (
                <div className="w-10 h-[2px] bg-gray-300"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="mt-4">{children}</div>
    </div>
  );
}
