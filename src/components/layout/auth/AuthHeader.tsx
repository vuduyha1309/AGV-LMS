import Image from "next/image"

export const AuthHeader = () => {
  return (
    <div className="text-center flex flex-row items-center gap-4">
      <div>
        <Image src="/image.webp" alt="AGV Academy Logo" width={180} height={60} />
      </div>
      <div className="flex flex-col items-start">
        <h1 className="text-2xl text-gray-600 font-bold  tracking-tight">Academy</h1>
        <p className="text-gray-800 text-base font-normal">Hệ thống quản lý học tập</p>
      </div>
    </div>
  )
}
