export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      {/* 大标题 */}
      <h1 className="text-4xl font-bold mb-8">
        防災備えチェックリスト
      </h1>

      {/* 登录窗口 */}
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-center">ログイン</h2>
        
        <form className="flex flex-col space-y-4">
          {/* 用户名 */}
          <input
            type="text"
            placeholder="ユーザー名"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* 密码 */}
          <input
            type="password"
            placeholder="パスワード"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* 登录按钮 */}
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            ログイン
          </button>

          {/* 注册按钮 */}
          <button
            type="button"
            className="bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            新規登録
          </button>
        </form>
      </div>
    </main>
  );
}
