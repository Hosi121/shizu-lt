import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Session = {
  id: string;
  period: "前半の部" | "後半の部";
  time: string;
  title: string;
  subtitle?: string;
  speaker?: string;
  kind?: "talk" | "break" | "program";
  abstract?: string;
};

const abstractPlaceholder =
  "アブストラクトは現在準備中です。公開まで今しばらくお待ちください。";

const sessions: Session[] = [
  {
    id: "opening",
    period: "前半の部",
    time: "13:00 - 13:05",
    title: "開催に当たって",
    kind: "program",
  },
  {
    id: "arakawa",
    period: "前半の部",
    time: "13:05 - 13:20",
    speaker: "荒川奏良さん",
    title: "お前も同人作家にならないか? 技術系同人誌制作入門",
    kind: "talk",
    abstract:
      "あなたの知見を、書籍にまとめて売ってみませんか? インターネットなら無料で発信できると言っても、物理的な本が自宅に届くと、もう気が狂う程気持ちええんじゃ。本発表ではイベント申し込み、イラストの発注、印刷、頒布、通販…デジタル時代に意外と盛んな「技術系同人誌」を作成するため最低限必要なテクニックを10分にまとめて紹介。GitやLaTeXなど「いつものソフトウェア」の知識も活用できます。",
  },
  {
    id: "uchida",
    period: "前半の部",
    time: "13:20 - 13:40",
    speaker: "内田侑希さん",
    title: "謎解きをつくってあそぼ！",
    kind: "talk",
    abstract:
      "あなたの新しい趣味に「謎解き」はいかがですか？ 「謎解き」とは一体どんなものなのか、そしてなぜ多くの人を惹きつけるのか。その魅力をお伝えします。さらに、今回会場内で開催されている謎解きラリー「勇者しぃはのVividな大冒険」の制作を担当しました！ 発想から設計、そして実装まで。謎解きラリーを作る中で苦労した点、工夫した点などをお伝えします。",
  },
  {
    id: "naka-identity",
    period: "前半の部",
    time: "13:40 - 14:00",
    speaker: "橋本和磨さん",
    title: 'アイデンティティの"未来"を考えてみる',
    kind: "talk",
    abstract:
      "ソーシャルメディアやメタバースの発展に伴い、現実の属性から独立した「バーチャルなペルソナ(ペルソナV)」が、「遊び」から「生き方」へと変わりつつあります。しかし、現実から切り離された「バーチャルなペルソナ(ペルソナV)」は、いかにして「自分であること」を証明し、社会的な「信用」を築けばよいのでしょうか。本トークでは、この「ペルソナVの信用問題」に対し、過去の試みの限界と、新たな思想「DID(自己主権型アイデンティティ)」について紹介し、DIDが、いかにして「ペルソナV」の実績と信用を（現実から独立して）担保し得るのか、その技術的可能性を探ります。",
  },
  {
    id: "break",
    period: "前半の部",
    time: "14:00 - 14:10",
    title: "リフレッシュ休憩",
    kind: "break",
    abstract: "会場換気と小休止の10分。後半への準備時間です。",
  },
  {
    id: "okawa",
    period: "後半の部",
    time: "14:10 - 14:30",
    speaker: "大川貴久さん",
    title: "2025年はLinuxデスクトップ元年",
    kind: "talk",
    abstract:
      "普段あまり日の目を浴びない「デスクトップLinux」。2025年はそんなデスクトップLinuxに注目が集まっています。「なぜ2025年なのか」「デスクトップLinuxは何が他のOSよりも魅力的なのか」「デスクトップLinuxを使い始めるにはどうしたらいいか」の3つについて具体例を交えながら紹介します。",
  },
  {
    id: "nanakusa",
    period: "後半の部",
    time: "14:30 - 14:50",
    speaker: "七草桔梗さん",
    title: "初めて書く同人誌で100pの構成を作ってはいけない理由",
    subtitle: "「デコンパイラ自作入門」執筆記",
    kind: "talk",
    abstract:
      "デコンパイラ自作入門という同人誌を書き、技術書展に出展します。デコンパイラはコンパイラの逆を行うソフトウェア解析ツールであり、日本国内で自作に関する知見を持つ人は二桁いないのではと思うほどレアです。そんなテーマを本にするにあたり、依存関係を分解して説明する難しさを甘く見ていた結果、110ページの同人誌を書くことになってしまいました。執筆の困難さと得た学び、そして同人誌の宣伝をさせてください。",
  },
  {
    id: "naka-organ",
    period: "後半の部",
    time: "14:50 - 15:10",
    speaker: "中優樹さん",
    title: "アンティークオルゴールのすすめ",
    kind: "talk",
    abstract:
      "教会の組鐘“カリヨン”から始まった自動演奏の試みは、シリンダーオルゴールからディスクオルゴール、そしてコンピュータの原型ともいえる自動演奏楽器へと華やかな発展を遂げました。本発表ではオルゴールが好き過ぎて浜名湖オルゴールミュージアムでバイトをしていた私が、その歴史とユニークな自動演奏楽器たちを紹介します。",
  },
  {
    id: "tajima",
    period: "後半の部",
    time: "15:10 - 15:30",
    speaker: "田島潤さん",
    title: "パンの焦げにキリストを見る私たちのための「陰謀論」入門",
    subtitle:
      "―「陰謀論入門：誰が、なぜ信じるのか？」（ユージンスキ, 2022）を手引きとして―",
    kind: "talk",
    abstract:
      "本発表では、アメリカの政治学者ジョセフ・E・ユージンスキによる『陰謀論入門：誰が、なぜ信じるのか？』（北村京子訳，2022，作品社）を手引きとし、「陰謀論」という語が指し示す現象を整理することから始める。ユージンスキの議論を踏まえつつ、「パレイドリア」など曖昧な刺激に過剰な意味や意図を読み取る認知現象に関する研究を参照し、「陰謀論」的思考が人間の知覚や意味づけのメカニズムとどのように連続しているかを検討する。さらに、現代の情報環境において「陰謀論」現象がいかなる意味で社会問題として顕在化しているのか、具体的な事例をいくつか取り上げ、その背景と課題を考察する。",
  },
  {
    id: "closing",
    period: "後半の部",
    time: "15:30 - 15:35",
    title: "閉会に当たって",
    kind: "program",
  },
];

const periods: Array<Session["period"]> = ["前半の部", "後半の部"];

const lineup = Array.from(
  new Set(
    sessions
      .filter((session) => session.kind === "talk")
      .map((session) => session.speaker?.replace("さん", "") ?? session.title),
  ),
);

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f5ff]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(109,87,216,0.18),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(16,185,129,0.12),_transparent_50%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-[28rem] w-[28rem] rounded-full bg-gradient-to-r from-[#f472b6]/35 via-[#c084fc]/30 to-[#fcd34d]/30 blur-[180px]" />
      <main className="relative mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-4 py-12 sm:px-8 lg:gap-14 lg:py-16">
        <section className="space-y-8 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <Badge className="border border-indigo-200 bg-indigo-50 text-indigo-700">
              11/7 (土) LT大会
            </Badge>
            <Badge>13:00 - 15:35</Badge>
            <Badge>会場: 情報学部2号館DR室</Badge>
          </div>
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.6em] text-pink-600">
              Shizuoka Campus Tech Fes
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
              静大LT 2025 日程表
            </h1>
            <p className="text-lg leading-7 text-zinc-600 sm:text-xl">
              技術とカルチャーが交差するキャンパス発フェス。前半と後半で構成された
              13:00-15:35 のセッションをひと目で確認できます。 会場とYouTubeミラー配信のダブルステージでお届けします（URLは追って共有）。
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            {lineup.map((name, index) => (
              <span
                key={`${name}-${index}`}
                className="rounded-full border border-white/60 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-orange-400/20 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-pink-700 shadow-sm backdrop-blur"
              >
                {name}
              </span>
            ))}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <Card className="bg-white/80">
            <CardHeader>
              <CardDescription>Program Overview</CardDescription>
              <CardTitle>イベント概要</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-zinc-500">開催日</p>
                <p className="text-lg font-medium text-zinc-900">
                  2025年11月7日 (土)
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-500">会場</p>
                <p className="text-lg font-medium text-zinc-900">
                  情報学部2号館DR室
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-500">タイムテーブル</p>
                <p className="text-lg font-medium text-zinc-900">
                  13:00 - 15:35
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-500">ハッシュタグ</p>
                <p className="text-lg font-medium text-zinc-900">
                  #shizu-lt-2025
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-sm text-zinc-500">配信</p>
                <p className="text-lg font-medium text-zinc-900">
                  情報学部2号館DR室 & YouTubeミラー配信
                </p>
                <p className="text-xs text-zinc-500">URLは近日公開予定</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-10">
          {periods.map((period) => (
            <div key={period} className="space-y-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
                    {period === "前半の部" ? "First Half" : "Second Half"}
                  </p>
                  <h2 className="text-2xl font-semibold text-zinc-900">
                    {period}
                  </h2>
                </div>
                <Badge className="bg-indigo-600/10 text-indigo-700">
                  {period === "前半の部" ? "13:00 - 14:10" : "14:10 - 15:35"}
                </Badge>
              </div>
              <div className="space-y-4">
                {sessions
                  .filter((session) => session.period === period)
                  .map((session) => (
                    <Card
                      key={session.id}
                      className={`border-l-4 ${getAccentBorder(session.kind)}`}
                    >
                      <CardContent className="flex flex-col gap-4 pt-6 md:flex-row md:items-start">
                        <div className="flex w-full flex-col gap-3 md:w-40">
                          <p className="font-mono text-sm text-zinc-500">
                            {session.time}
                          </p>
                          <Badge className={getBadgeTone(session.kind)}>
                            {badgeLabel(session)}
                          </Badge>
                        </div>
                        <div className="flex-1 space-y-2 text-left">
                          <div className="space-y-1">
                            <h3 className="text-xl font-semibold text-zinc-900">
                              {session.title}
                            </h3>
                            {session.subtitle && (
                              <p className="text-sm text-zinc-500">
                                {session.subtitle}
                              </p>
                            )}
                          </div>
                          {session.speaker && (
                            <p className="text-sm font-medium text-zinc-600">
                              {session.speaker}
                            </p>
                          )}
                          <p className="text-sm leading-6 text-zinc-600">
                            {session.abstract ?? abstractPlaceholder}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

function getAccentBorder(kind: Session["kind"]) {
  switch (kind) {
    case "talk":
      return "border-indigo-200 bg-white";
    case "break":
      return "border-amber-200 bg-amber-50/50";
    default:
      return "border-emerald-200 bg-white";
  }
}

function getBadgeTone(kind: Session["kind"]) {
  switch (kind) {
    case "talk":
      return "border-indigo-100 bg-indigo-50 text-indigo-700";
    case "break":
      return "border-amber-100 bg-amber-50 text-amber-700";
    default:
      return "border-emerald-100 bg-emerald-50 text-emerald-700";
  }
}

function badgeLabel(session: Session) {
  if (session.kind === "break") return "休憩";
  if (session.kind === "program") return "プログラム";
  return session.speaker ?? "LT";
}
