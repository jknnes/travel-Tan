import React from 'react'

function ToursCard({ name, type, duration, price, image }) {
  return (
    <article
      className="rounded-lg bg-white p-2
                 shadow-sm transition-shadow
                 hover:shadow-md"
    >
      <img
        src={image}
        alt={name}
        className="h-52 w-full rounded-md object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-bold">{name}</h3>

        <p className="mt-2 text-gray-600">{type}</p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <p className="text-gray-600">ระยะเวลา {duration} วัน</p>
          <p className="font-semibold text-[#800020]">฿{price}</p>
        </div>

        <button
className="mt-5 w-full rounded-md bg-yellow-600 px-4 py-2 text-center font-medium text-white transition-colors hover:bg-yellow-700"
        >
          ดูรายละเอียด
        </button>
      </div>
    </article>
  )
}

export default ToursCard