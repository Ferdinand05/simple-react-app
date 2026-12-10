import { useEffect, useRef } from "react"

interface SearchInputProps {
  keyword: string,
  setKeyword : (keyword : string) => void
}

export function SearchInput({keyword,setKeyword} : SearchInputProps) {

  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
    console.log("input focus")
  },[])

  return (
    <div>
      <input
        type="text"
        className="ps-2 text-lg w-md h-8 border rounded-sm border-gray-500 !placeholder:text-red-500 !placeholder:text-lg"
        ref={inputRef}
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search product..."
      />

    </div>
  )
}
