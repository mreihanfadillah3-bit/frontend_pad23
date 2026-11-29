import { MdWarningAmber } from "react-icons/md";

/**
 * PopUpWarningBahanBaku
 * Muncul ketika jenis sampah yang ingin dihapus masih digunakan sebagai
 * bahan baku pada satu atau lebih jenis olahan.
 */
export default function PopUpWarningBahanBaku({ namaSampah, jenisOlahanList = [], onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-[460px] max-w-[95vw] bg-white rounded-2xl shadow-xl p-7 sm:p-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-50 text-amber-500 mb-4">
          <MdWarningAmber size={26} />
        </div>

        <h2 className="text-xl font-bold text-[#14201A] font-jakarta">
          Tidak Dapat Dihapus
        </h2>
        <p className="text-sm text-[#5B6B61] mt-1.5">
          <span className="font-semibold text-[#14201A]">{namaSampah}</span> masih
          digunakan sebagai bahan baku pada jenis olahan berikut:
        </p>

        {/* List jenis olahan */}
        <div className="mt-5 bg-[#F6F8F7] border border-[#EEF2F0] rounded-xl p-4 text-left flex flex-col gap-1.5">
          {jenisOlahanList.map((nama, idx) => (
            <p key={idx} className="text-sm text-[#334155] flex items-start gap-2">
              <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 inline-block" />
              {nama}
            </p>
          ))}
        </div>

        <p className="text-xs text-[#5B6B61] mt-4">
          Hapus atau edit komposisi bahan baku pada jenis olahan tersebut terlebih dahulu.
        </p>

        <div className="border-t border-[#E5E7EB] my-6" />

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#1F6B3F] rounded-xl hover:bg-[#185733] transition-colors cursor-pointer"
          >
            Mengerti
          </button>
        </div>
      </div>
    </div>
  );
}
