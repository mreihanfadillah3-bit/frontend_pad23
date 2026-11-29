export const SATUAN_OPTIONS = ["kg"]; // tambah opsi lain kalau tim sepakat

export function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(angka ?? 0));
}

// Mengubah error dari apiClient jadi teks untuk ditampilkan
export function formatError(err) {
  if (err?.errors) {
    // Gabungkan semua pesan error per field menjadi satu kalimat
    const fieldMessages = Object.entries(err.errors)
      .map(([field, msgs]) => {
        const msgStr = Array.isArray(msgs) ? msgs.join(", ") : String(msgs);
        return `${field}: ${msgStr}`;
      })
      .join(" | ");
    return fieldMessages || err?.message || "Terjadi kesalahan";
  }
  return err?.message || "Terjadi kesalahan";
}

export function formatKg(angka) {
  return `${Number(angka ?? 0).toLocaleString("id-ID")} kg`;
}

/**
 * Validasi nomor WhatsApp:
 * - Awalan 08: panjang 10 hingga 13 karakter.
 * - Awalan +628: panjang 12 hingga 15 karakter (termasuk tanda +).
 * Mengembalikan string pesan error jika tidak valid, atau null jika valid.
 */
export function validateWhatsappNumber(value) {
  if (typeof value !== "string") {
    return "Nomor WhatsApp harus berawalan 08 atau +628.";
  }

  const cleaned = value.trim().replace(/[\s-]/g, "");
  if (!cleaned) {
    return "Nomor WhatsApp wajib diisi.";
  }

  if (cleaned.startsWith("+628")) {
    if (!/^\+\d+$/.test(cleaned)) {
      return "Nomor WhatsApp hanya boleh berisi angka setelah tanda +.";
    }
    if (cleaned.length < 12) {
      return "Nomor WhatsApp berawalan +628 minimal 12 karakter (termasuk tanda +).";
    }
    if (cleaned.length > 15) {
      return "Nomor WhatsApp berawalan +628 maksimal 15 karakter (termasuk tanda +).";
    }
    return null;
  }

  if (cleaned.startsWith("08")) {
    if (!/^\d+$/.test(cleaned)) {
      return "Nomor WhatsApp hanya boleh berisi angka.";
    }
    if (cleaned.length < 10) {
      return "Nomor WhatsApp berawalan 08 minimal 10 angka.";
    }
    if (cleaned.length > 13) {
      return "Nomor WhatsApp berawalan 08 maksimal 13 angka.";
    }
    return null;
  }

  return "Nomor WhatsApp harus berawalan 08 atau +628.";
}

export function isValidWhatsappNumber(value) {
  return validateWhatsappNumber(value) === null;
}