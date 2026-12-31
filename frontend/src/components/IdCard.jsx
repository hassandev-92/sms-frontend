import { QRCodeSVG } from "qrcode.react";

export default function IdCard({ card }) {
  return (
    <div className="mx-auto w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-xl print:shadow-none">
      <div className="border-b-4 border-marigold bg-board-900 px-5 py-4 text-white">
        <h2 className="font-display text-2xl font-bold">{card.school_name}</h2>
        <p className="text-sm text-white/70">{card.campus}</p>
      </div>
      <div className="px-6 py-5">
        <p className="font-display text-2xl font-bold">{card.name}</p>
        <p className="text-slate-500">Class {card.class_name} {card.section}</p>
        <div className="my-5 flex justify-center">
          {card.qr ? (
            <QRCodeSVG value={card.qr} size={176} marginSize={2} />
          ) : (
            <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
              No QR code yet.
            </p>
          )}
        </div>
      </div>
      <div className="bg-board-50 py-3">
        <p className="text-xs text-slate-500">Roll number</p>
        <p className="font-display text-xl font-bold tabular-nums">{card.roll_number}</p>
      </div>
    </div>
  );
}
