import { useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart, Area } from "recharts";

const monthlyData2024 = [
  { month: "3月", store: 3568601, online: 45934090, yahoo: 8513651, rakuten: 28683592, amazon: 1029407, buyma: 7707440, self: 0, total: 49502691 },
  { month: "4月", store: 5625310, online: 26619107, yahoo: 5136813, rakuten: 15028330, amazon: 710479, buyma: 5743485, self: 0, total: 32244417 },
  { month: "5月", store: 4724901, online: 19674618, yahoo: 3315221, rakuten: 10570829, amazon: 632329, buyma: 5156239, self: 0, total: 24399519 },
  { month: "6月", store: 3907164, online: 18776801, yahoo: 2084941, rakuten: 11297537, amazon: 323969, buyma: 5070354, self: 0, total: 22683965 },
  { month: "7月", store: 4158301, online: 22318876, yahoo: 3383456, rakuten: 11922414, amazon: 541436, buyma: 6471570, self: 0, total: 26477177 },
  { month: "8月", store: 4433547, online: 23223822, yahoo: 3427102, rakuten: 12288574, amazon: 0, buyma: 7310799, self: 197347, total: 27657369 },
  { month: "9月", store: 3747691, online: 25149793, yahoo: 3129001, rakuten: 15650011, amazon: 0, buyma: 6332034, self: 38747, total: 28897484 },
  { month: "10月", store: 4663201, online: 27645392, yahoo: 3458970, rakuten: 14110559, amazon: 0, buyma: 9948605, self: 127258, total: 32308593 },
  { month: "11月", store: 5797737, online: 35270977, yahoo: 4826087, rakuten: 20671648, amazon: 0, buyma: 9742413, self: 30829, total: 41068714 },
  { month: "12月", store: 6355383, online: 56786194, yahoo: 7900821, rakuten: 33799601, amazon: 0, buyma: 14970430, self: 115342, total: 63141577 },
  { month: "1月", store: 3524091, online: 40393188, yahoo: 5291709, rakuten: 24483172, amazon: 0, buyma: 10075503, self: 542804, total: 43917279 },
  { month: "2月", store: 4387264, online: 29744134, yahoo: 3688677, rakuten: 18136998, amazon: 0, buyma: 7729989, self: 188470, total: 34131398 },
];

const yoyData = [
  { month: "3月", fy2023: 29535103, fy2024: 45934090 },
  { month: "4月", fy2023: 27847918, fy2024: 26619107 },
  { month: "5月", fy2023: 26008342, fy2024: 19674618 },
  { month: "6月", fy2023: 25889332, fy2024: 18776801 },
  { month: "7月", fy2023: 28337941, fy2024: 22318876 },
  { month: "8月", fy2023: 25822974, fy2024: 23223822 },
  { month: "9月", fy2023: 29841644, fy2024: 25149793 },
  { month: "10月", fy2023: 35994214, fy2024: 27645392 },
  { month: "11月", fy2023: 43324868, fy2024: 35270977 },
  { month: "12月", fy2023: 54988903, fy2024: 56786194 },
  { month: "1月", fy2023: 44286173, fy2024: 40393188 },
  { month: "2月", fy2023: 38482298, fy2024: 29744134 },
];

const yearlyTrend = [
  { year: "2021年度", total: 642463449, store: 76429576, online: 566033873 },
  { year: "2022年度", total: 490044639, store: 74964502, online: 415080137 },
  { year: "2023年度", total: 477959285, store: 67599575, online: 410359710 },
  { year: "2024年度", total: 426430183, store: 54893191, online: 371536992 },
];

const mallShare = [
  { name: "楽天", value: 216643265, color: "#BF0000" },
  { name: "BUYMA", value: 96258861, color: "#1a1a1a" },
  { name: "ヤフー", value: 54156449, color: "#FF0033" },
  { name: "Amazon", value: 3237620, color: "#FF9900" },
  { name: "自社サイト", value: 1240797, color: "#6B7280" },
];

const fmt = (v) => `¥${(v / 10000).toFixed(0)}万`;
const fmtOku = (v) => `${(v / 100000000).toFixed(2)}億`;
const fmtMan = (v) => `${(v / 10000).toFixed(0)}万`;
const pct = (v, total) => `${((v / total) * 100).toFixed(1)}%`;

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-lg text-sm">
      <p className="font-bold text-gray-800 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: ¥{(p.value / 10000).toLocaleString()}万
        </p>
      ))}
    </div>
  );
};

const StatCard = ({ label, value, sub, trend, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-50 border-blue-200",
    red: "bg-red-50 border-red-200",
    green: "bg-green-50 border-green-200",
    yellow: "bg-yellow-50 border-yellow-200",
    gray: "bg-gray-50 border-gray-200",
  };
  return (
    <div className={`${colors[color]} border rounded-xl p-4`}>
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="text-xl font-bold text-gray-900">{value}</div>
      {sub && <div className="text-xs text-gray-500 mt-1">{sub}</div>}
      {trend !== undefined && (
        <div className={`text-sm font-semibold mt-1 ${trend >= 0 ? "text-green-600" : "text-red-600"}`}>
          {trend >= 0 ? "▲" : "▼"} {Math.abs(trend).toFixed(1)}% 前年比
        </div>
      )}
    </div>
  );
};

export default function SalesDashboard() {
  const [tab, setTab] = useState("overview");

  const totalSales2024 = 426430183;
  const totalOnline2024 = 371536992;
  const totalStore2024 = 54893191;
  const totalSales2023 = 477959285;
  const yoyTotal = ((totalSales2024 / totalSales2023) - 1) * 100;

  const maxMonth = monthlyData2024.reduce((a, b) => a.total > b.total ? a : b);
  const minMonth = monthlyData2024.reduce((a, b) => a.total < b.total ? a : b);
  const avgMonth = totalSales2024 / 12;

  return (
    <div className="min-h-screen bg-gray-50 p-4 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">月別売上報告書 分析</h1>
        <p className="text-sm text-gray-500">株式会社ワールドクラブ ｜ 2024年度（2024.3〜2025.2）</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-white rounded-lg p-1 border">
        {[
          ["overview", "全体概要"],
          ["monthly", "月別推移"],
          ["mall", "モール別"],
          ["yoy", "前年度比"],
          ["alert", "要注意ポイント"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              tab === key ? "bg-blue-600 text-white shadow" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatCard label="年間売上合計" value={fmtOku(totalSales2024) + "円"} trend={yoyTotal} color="blue" />
            <StatCard label="通販売上" value={fmtOku(totalOnline2024) + "円"} sub="全体の87.1%" color="blue" />
            <StatCard label="実店舗売上" value={fmtMan(totalStore2024) + "円"} sub="全体の12.9%" color="gray" />
            <StatCard label="月平均売上" value={fmtMan(avgMonth) + "円"} sub={`最高:${maxMonth.month} / 最低:${minMonth.month}`} color="yellow" />
          </div>

          <div className="bg-white rounded-xl border p-5">
            <h3 className="font-bold text-gray-800 mb-4">年度別売上推移（4年間）</h3>
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={yearlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `${(v / 100000000).toFixed(1)}億`} tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="store" name="実店舗" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="online" name="通販" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Line dataKey="total" name="合計" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
            <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-100">
              <p className="text-sm text-red-800 font-medium">⚠ 4年連続で売上減少中</p>
              <p className="text-xs text-red-600 mt-1">2021年度 6.42億 → 2024年度 4.26億（▲33.6%減、2.16億円の売上減少）</p>
            </div>
          </div>
        </div>
      )}

      {/* Monthly Tab */}
      {tab === "monthly" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border p-5">
            <h3 className="font-bold text-gray-800 mb-4">2024年度 月別売上推移</h3>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={monthlyData2024}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `${(v / 10000).toLocaleString()}万`} tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="store" name="実店舗" fill="#94A3B8" stackId="a" />
                <Bar dataKey="online" name="通販" fill="#3B82F6" stackId="a" radius={[4, 4, 0, 0]} />
                <Line dataKey="total" name="合計" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border p-5">
            <h3 className="font-bold text-gray-800 mb-4">月別売上データ一覧</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-2 px-2">月</th>
                    <th className="text-right py-2 px-2">実店舗</th>
                    <th className="text-right py-2 px-2">通販</th>
                    <th className="text-right py-2 px-2 font-bold">合計</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData2024.map((m, i) => (
                    <tr key={i} className={`border-b ${m.month === "12月" ? "bg-blue-50 font-semibold" : ""}`}>
                      <td className="py-1.5 px-2">{m.month}</td>
                      <td className="text-right py-1.5 px-2 text-gray-500">{fmtMan(m.store)}</td>
                      <td className="text-right py-1.5 px-2">{fmtMan(m.online)}</td>
                      <td className="text-right py-1.5 px-2 font-bold">{fmtMan(m.total)}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-gray-800 font-bold bg-gray-50">
                    <td className="py-2 px-2">年間合計</td>
                    <td className="text-right py-2 px-2">{fmtMan(totalStore2024)}</td>
                    <td className="text-right py-2 px-2">{fmtMan(totalOnline2024)}</td>
                    <td className="text-right py-2 px-2">{fmtOku(totalSales2024)}円</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Mall Tab */}
      {tab === "mall" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {mallShare.map((m) => (
              <StatCard
                key={m.name}
                label={m.name}
                value={fmtMan(m.value) + "円"}
                sub={pct(m.value, totalOnline2024) + "（通販内）"}
                color={m.name === "楽天" ? "red" : m.name === "BUYMA" ? "gray" : "yellow"}
              />
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border p-5">
              <h3 className="font-bold text-gray-800 mb-4">通販モール別構成比</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={mallShare} cx="50%" cy="50%" outerRadius={100} dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`} labelLine={{ strokeWidth: 1 }}>
                    {mallShare.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `¥${(v / 10000).toLocaleString()}万`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl border p-5">
              <h3 className="font-bold text-gray-800 mb-4">月別モール別売上</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyData2024}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={(v) => `${(v / 10000).toLocaleString()}万`} tick={{ fontSize: 10 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="rakuten" name="楽天" fill="#BF0000" stackId="a" />
                  <Bar dataKey="buyma" name="BUYMA" fill="#1a1a1a" stackId="a" />
                  <Bar dataKey="yahoo" name="ヤフー" fill="#FF0033" stackId="a" />
                  <Bar dataKey="amazon" name="Amazon" fill="#FF9900" stackId="a" />
                  <Bar dataKey="self" name="自社" fill="#6B7280" stackId="a" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* YoY Tab */}
      {tab === "yoy" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border p-5">
            <h3 className="font-bold text-gray-800 mb-4">通販売上 前年度比較（2023 vs 2024）</h3>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={yoyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `${(v / 10000).toLocaleString()}万`} tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="fy2023" name="2023年度" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fy2024" name="2024年度" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border p-5">
            <h3 className="font-bold text-gray-800 mb-4">月別前年度比</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-2 px-2">月</th>
                    <th className="text-right py-2 px-2">2023年度</th>
                    <th className="text-right py-2 px-2">2024年度</th>
                    <th className="text-right py-2 px-2">前年比</th>
                    <th className="text-right py-2 px-2">増減額</th>
                  </tr>
                </thead>
                <tbody>
                  {yoyData.map((m, i) => {
                    const diff = m.fy2024 - m.fy2023;
                    const ratio = ((m.fy2024 / m.fy2023) - 1) * 100;
                    return (
                      <tr key={i} className={`border-b ${ratio > 0 ? "bg-green-50" : ratio < -20 ? "bg-red-50" : ""}`}>
                        <td className="py-1.5 px-2">{m.month}</td>
                        <td className="text-right py-1.5 px-2 text-gray-500">{fmtMan(m.fy2023)}</td>
                        <td className="text-right py-1.5 px-2">{fmtMan(m.fy2024)}</td>
                        <td className={`text-right py-1.5 px-2 font-semibold ${ratio >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {ratio >= 0 ? "+" : ""}{ratio.toFixed(1)}%
                        </td>
                        <td className={`text-right py-1.5 px-2 ${diff >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {diff >= 0 ? "+" : ""}{fmtMan(diff)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-red-50 rounded-xl border border-red-200">
              <h4 className="font-bold text-red-800 mb-2">モール別 前年度比</h4>
              <div className="space-y-1 text-sm">
                <p>楽天: ¥2.22億 → ¥2.17億 <span className="text-red-600 font-semibold">（▲2.3%）</span></p>
                <p>BUYMA: ¥1.08億 → ¥0.96億 <span className="text-red-600 font-semibold">（▲10.8%）</span></p>
                <p>ヤフー: ¥6,763万 → ¥5,416万 <span className="text-red-600 font-semibold">（▲19.9%）</span></p>
                <p>Amazon: ¥1,301万 → ¥324万 <span className="text-red-600 font-semibold">（▲75.1%）</span></p>
              </div>
            </div>
            <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200">
              <h4 className="font-bold text-yellow-800 mb-2">3月だけ前年比+55.5%の謎</h4>
              <p className="text-sm text-yellow-700">2024年3月のみ通販が大幅増。前年が低かった反動か、特定のセール施策があった可能性あり。4月以降はほぼ全月マイナスに転じている。</p>
            </div>
          </div>
        </div>
      )}

      {/* Alert Tab */}
      {tab === "alert" && (
        <div className="space-y-4">
          <div className="p-5 bg-red-50 rounded-xl border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-900 mb-3">🚨 最重要：4年連続の売上減少</h3>
            <div className="space-y-2 text-sm text-red-800">
              <p>2021年度 <span className="font-bold">6.42億</span> → 2024年度 <span className="font-bold">4.26億</span>（▲33.6%）</p>
              <p>3年間で <span className="font-bold">約2.16億円</span> の売上が消失。毎年約5,000万〜1.5億のペースで縮小。</p>
              <p>通販・実店舗ともに減少しており、特定モールの問題ではなく構造的な課題。</p>
            </div>
          </div>

          <div className="p-5 bg-orange-50 rounded-xl border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-900 mb-3">⚠ Amazon 2024年8月以降ゼロ</h3>
            <div className="text-sm text-orange-800">
              <p>2024年3〜7月は月30〜100万の売上があったが、<span className="font-bold">8月以降は完全にゼロ</span>。</p>
              <p>アカウント停止、出品取り下げ、またはモール撤退の可能性。要確認事項。</p>
            </div>
          </div>

          <div className="p-5 bg-yellow-50 rounded-xl border-2 border-yellow-300">
            <h3 className="text-lg font-bold text-yellow-900 mb-3">⚠ ヤフー ▲19.9%の大幅減</h3>
            <div className="text-sm text-yellow-800">
              <p>全モールの中で最も減少率が大きい。楽天（▲2.3%）に比べて突出している。</p>
              <p>ヤフーの手数料変更、SEO変動、または運営リソース不足の可能性。</p>
            </div>
          </div>

          <div className="p-5 bg-blue-50 rounded-xl border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-900 mb-3">📊 季節変動パターン</h3>
            <div className="text-sm text-blue-800 space-y-1">
              <p><span className="font-bold">繁忙期（月商4,000万超）:</span> 3月、11月、12月、1月</p>
              <p><span className="font-bold">閑散期（月商2,500万以下）:</span> 5月、6月</p>
              <p><span className="font-bold">最高月:</span> 12月（6,314万円）→ 年末商戦・ボーナス需要</p>
              <p><span className="font-bold">最低月:</span> 6月（2,268万円）→ 12月の約1/3</p>
              <p className="mt-2">秋冬物ブランドが多いため、AW（秋冬）シーズンに売上が偏る典型的なパターン。</p>
            </div>
          </div>

          <div className="p-5 bg-green-50 rounded-xl border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-900 mb-3">✅ 楽天が安定稼働</h3>
            <div className="text-sm text-green-800">
              <p>楽天は前年比▲2.3%と最もダメージが少なく、通販売上の58.3%を支える主力。</p>
              <p>BUYMAは25.9%で2番手だが10.8%減。楽天への依存度はさらに高まる見込み。</p>
            </div>
          </div>

          <div className="p-5 bg-purple-50 rounded-xl border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-900 mb-3">🔍 次に確認すべきこと</h3>
            <div className="text-sm text-purple-800 space-y-1">
              <p>① <span className="font-bold">売上台帳</span>で粗利率を確認 → 売上減でも利益が出ているか？</p>
              <p>② <span className="font-bold">経費率</span>で各モールの実質コストを確認 → 楽天に集中すべきか？</p>
              <p>③ <span className="font-bold">Amazon停止の理由</span> → 復活可能か、それとも撤退確定か？</p>
              <p>④ <span className="font-bold">仕入れ額</span>の推移 → 売上減に合わせて仕入れも絞っているか？</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
