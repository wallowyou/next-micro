import Link from "next/link";

type AgentApp = {
  id: string;
  name: string;
  description: string;
  badge?: string;
  status?: "beta" | "stable" | "experimental";
  href?: string;
};

const AGENT_APPS: AgentApp[] = [
  {
    id: "assistant",
    name: "通用助理 Agent",
    description: "聊天、问答、总结、写作，一个入口搞定日常使用场景。",
    badge: "推荐",
    status: "stable",
    href: "/install?target=assistant",
  },
  {
    id: "coder",
    name: "代码助手 Agent",
    description: "专注编程辅助，支持解释代码、补全、重构、生成测试用例等。",
    status: "beta",
    href: "/install?target=coder",
  },
  {
    id: "researcher",
    name: "研究员 Agent",
    description: "适合深度调研和资料整理，自动结构化长篇内容。",
    status: "experimental",
    href: "/install?target=researcher",
  },
  {
    id: "automation",
    name: "自动化 Agent",
    description: "可以串联多个步骤，完成简单的自动化流程执行。",
    status: "beta",
    href: "/install?target=automation",
  },
];

const STATUS_LABEL: Record<NonNullable<AgentApp["status"]>, string> = {
  stable: "稳定",
  beta: "Beta",
  experimental: "实验性",
};

const STATUS_COLORS: Record<NonNullable<AgentApp["status"]>, string> = {
  stable: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
  beta: "bg-amber-500/15 text-amber-200 border-amber-500/40",
  experimental: "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-500/40",
};

export default function AppsPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#111_0,#000_40%,#111_100%)] px-4 py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300/80">
              Agent 集合
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              可用应用 / Agents
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/60">
              这里是目前已经配置好的一些 Agent 卡片，你可以点击进入安装页，或用它们来做对话、写代码、做调研等。
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur hover:bg-white/10"
          >
            返回首页
          </Link>
        </header>

        <main className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AGENT_APPS.map((app) => (
            <article
              key={app.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur transition hover:border-emerald-400/60 hover:bg-white/6"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-400/80 via-emerald-500 to-emerald-600 text-sm text-black shadow-[0_8px_25px_rgba(16,185,129,0.55)]">
                    {app.name.slice(0, 2)}
                  </div>
                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-white">
                      {app.name}
                    </h2>
                    {app.status && (
                      <span
                        className={`mt-1 inline-flex w-fit items-center rounded-full border px-1.5 py-0.5 text-[10px] ${STATUS_COLORS[app.status]}`}
                      >
                        {STATUS_LABEL[app.status]}
                      </span>
                    )}
                  </div>
                </div>

                {app.badge && (
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                    {app.badge}
                  </span>
                )}
              </div>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-white/65">
                {app.description}
              </p>

              <div className="mt-4 flex items-center justify-between text-[11px]">
                <span className="text-white/40">点击前往安装 / 使用</span>
                {app.href ? (
                  <Link
                    href={app.href}
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-medium text-black transition group-hover:bg-emerald-400"
                  >
                    打开
                    <span className="translate-y-[0.5px] text-[10px]">
                      ↗
                    </span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="cursor-not-allowed rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/50"
                  >
                    即将上线
                  </button>
                )}
              </div>

              <div className="pointer-events-none absolute inset-px -z-10 rounded-3xl bg-linear-to-b from-white/5 via-transparent to-transparent opacity-0 blur-xl transition group-hover:opacity-100" />
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}
