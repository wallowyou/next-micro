import Link from "next/link";

const Home = async () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[radial-gradient(circle_at_top,#111_0,#000_40%,#111_100%)] px-4">
      <div className="text-5xl">🚀</div>
      <div className="space-y-3 text-center">
        <h1 className="text-xl font-semibold text-white">Next Micro Demo</h1>
        <p className="text-sm text-white/60">
          这是一个简单的演示项目，你可以进入应用列表或体验注册表单。
        </p>
      </div>
      <div className="flex gap-3">
        <Link
          href="/apps"
          className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white shadow hover:bg-white/20"
        >
          查看应用
        </Link>     
      </div>
    </div>
  );
};

export default Home;
