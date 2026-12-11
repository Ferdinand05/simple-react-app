import { useEffect, useRef } from "react";

interface SearchInputProps {
  keyword: string;
  setKeyword: (value: string) => void;
}

export function SearchInput({ keyword, setKeyword }: SearchInputProps) {
  // 1. Buat ref untuk elemen <input>
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Abaikan jika user sedang mengetik di dalam input/textarea lain
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) {
        return;
      }

      // Bagian 1: Cek jika tombol yang ditekan (e.key) adalah "/"
      if (e.key === "/") {
        console.log("Tombol / ditekan, focus ke input")
        e.preventDefault(); // Mencegah karakter "/" ikut tertulis ke dalam kotak input
        inputRef.current?.focus(); // Bagian 2: Fokuskan kursor ke elemen input menggunakan inputRef
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Bagian 3: Cleanup function untuk melepas event listener saat komponen unmount
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="relative flex-1 max-w-sm">
      <input
        ref={inputRef}
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Cari produk... (tekan /)"
        className="h-10 w-full rounded-md border border-gray-300 px-3 pr-9 text-base"
      />
      <kbd className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded border border-gray-300 bg-gray-100 px-1.5 py-0.5 text-xs text-gray-500">
        /
      </kbd>
    </div>
  );
}
