export function HeritageSection() {
  return (
    <section
      id="warisan"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-t border-[#F3EFE6]/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-mono tracking-wide text-[#C8A064]">
            WARISAN &amp; DISIPLIN PERACIKAN
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFE6] leading-tight text-balance">
            Pulung Sejagat – Merawat Tradisi dalam Setiap Proses
          </h2>
          <p className="text-base text-[#B8B2A6] leading-relaxed">
            Pulung Sejagat merupakan bagian dari warisan tradisi kretek yang mengedepankan
            ketelitian, konsistensi, dan penghargaan terhadap proses pengolahan bahan baku. Setiap
            tahapan produksi menjadi cerminan perjalanan panjang dalam menjaga karakter dan
            identitas racikan.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-4 border-t border-[#F3EFE6]/10">
            <div>
              <p className="font-mono text-sm text-[#F3EFE6] tabular-nums">
                01. Pemilihan Bahan Baku
              </p>
              <p className="text-xs text-[#A39E93] mt-1 leading-relaxed">
                Proses diawali dengan pemilihan tembakau dan cengkeh melalui tahapan seleksi yang
                memperhatikan kualitas, kondisi, serta karakteristik bahan baku.
              </p>
            </div>
            <div>
              <p className="font-mono text-sm text-[#F3EFE6] tabular-nums">
                02. Pengolahan Tembakau
              </p>
              <p className="text-xs text-[#A39E93] mt-1 leading-relaxed">
                Daun tembakau melalui proses pengeringan, perajangan, dan penyimpanan sesuai tahapan
                pengolahan untuk mempersiapkan bahan sebelum memasuki proses peracikan.
              </p>
            </div>
            <div>
              <p className="font-mono text-sm text-[#F3EFE6] tabular-nums">
                03. Peracikan Tradisional
              </p>
              <p className="text-xs text-[#A39E93] mt-1 leading-relaxed">
                Tembakau dan cengkeh dipadukan melalui proses peracikan yang memperhatikan komposisi
                serta konsistensi bahan, sebagai bagian dari identitas produk Pulung Sejagat.
              </p>
            </div>
            <div>
              <p className="font-mono text-sm text-[#F3EFE6] tabular-nums">
                04. Pembentukan dan Pelintingan
              </p>
              <p className="text-xs text-[#A39E93] mt-1 leading-relaxed">
                Hasil racikan memasuki proses pembentukan dan pelintingan dengan ketelitian pada
                setiap gulungan, sehingga menghasilkan bentuk produk yang seragam.
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="font-mono text-sm text-[#F3EFE6] tabular-nums">
                05. Pemeriksaan dan Pengemasan
              </p>
              <p className="text-xs text-[#A39E93] mt-1 leading-relaxed">
                Tahap akhir dilakukan melalui pemeriksaan hasil produksi, kerapian, dan pengemasan
                untuk menjaga kualitas serta identitas produk.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F3EFE6]/10 space-y-1.5">
            <p className="text-xs font-mono tracking-wide text-[#C8A064]">
              WARISAN YANG DIJAGA, PROSES YANG DIHARGAI
            </p>
            <p className="text-sm text-[#D6D0C4] leading-relaxed">
              Bagi Pulung Sejagat, setiap tahapan merupakan bagian dari perjalanan produksi yang
              mengutamakan ketelitian, konsistensi, dan pelestarian tradisi kretek Indonesia.
            </p>
          </div>
        </div>

        {/* Production Craft Visual */}
        <div className="lg:col-span-6 bg-[#181714] border border-[#F3EFE6]/10 overflow-hidden">
          <img
            src="/assets/aistudio/Gemini_Generated_Image_i8obgpi8obgpi8ob_17cb61c7.jpg"
            alt="Proses pelintingan dan peracikan tradisional kretek Pulung Sejagat Kudus"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-[16/10] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
