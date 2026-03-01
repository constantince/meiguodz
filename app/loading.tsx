export default function Loading() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
            <p className="text-gray-600 text-lg">正在生成地址...</p>
            <p className="text-gray-500 text-sm mt-2">真实地址生成可能需要几秒钟</p>
          </div>
        </div>
      </div>
    </main>
  )
}
