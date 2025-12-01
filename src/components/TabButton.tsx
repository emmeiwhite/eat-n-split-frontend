export default function TabButton({ num }: { num: number }) {
  return (
    <button className="px-4 py-2 rounded bg-blue-500 text-white min-w-25 cursor-pointer hover:bg-blue-600 duration-300">
      {num}
    </button>
  )
}
