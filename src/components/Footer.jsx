function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#800020] text-white">
      <div className="mx-auto max-w-6xl px-6 py-6
                      text-center">

        {/*<p className="font-semibold text-white">
          Blue Horizon Travel
        </p>*/}

        <p className="mt-1 text-sm">
          เปิดขอบฟ้าใหม่ ให้ทุกการเดินทางเป็นความทรงจำที่แสนพิเศษ
        </p>

        <p className="mt-3 text-sm">
          Created By: Tan 69402040205
        </p>

      </div>
    </footer>
  )
}

export default Footer