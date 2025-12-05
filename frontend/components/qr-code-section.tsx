"use client"

import Image from "next/image"

export function QRCodeSection() {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-4">
      <div className="bg-white p-4 rounded-lg shadow-sm border border-border">
        <Image
          src="/qr-code.png"
          alt="QR Code - Scan to follow on Instagram"
          width={200}
          height={200}
          priority
        />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-white">Scan with your phone</p>
        <p className="text-xs text-amber-100">Follow us on Instagram</p>
      </div>
    </div>
  )
}
