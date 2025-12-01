interface TabButtonType {
  num: number
  handleActive: (num: number) => void
}

export default function TabButton({ num, handleActive }: TabButtonType) {
  return (
    <button
      className="px-4 py-2 rounded bg-blue-500 text-white min-w-25 cursor-pointer hover:bg-blue-600 duration-300"
      onClick={() => handleActive(num)}>
      {num}
    </button>
  )
}
