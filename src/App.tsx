import heroImage from './assets/hero.webp';
import worryImage from './assets/recommend2.webp';
import doctorImage from './assets/doctor.webp';
import {
  LuDroplet, LuScanLine, LuActivity, LuSearch, LuCheck, LuPhone, LuCalendarCheck,
  LuMenu, LuMapPin, LuClock,
} from 'react-icons/lu';
import { Analytics } from '@vercel/analytics/react';
import type { ReactNode } from 'react';

const RESERVE_URL = 'https://clinics-app.com/dental/06cb0916-ca56-4284-b963-447a34e5286f';
const TEL = '03-6457-7188';

const worries = [
  '歯みがきで血が出る',
  '歯ぐきが下がってきた',
  '冷たいものがしみる',
  '口臭が気になる',
  '噛み合わせが気になる',
  '治療した歯が多い',
];

const features = [
  { icon: LuDroplet, title: '虫歯・歯周病のなりやすさ', desc: '唾液検査で、虫歯菌・酸性度・緩衝能・白血球数など6項目を数値に。' },
  { icon: LuScanLine, title: '見えない部分の状態', desc: 'CTレントゲンで、顎の骨や歯の根、顎関節・親知らずまで立体的に確認。' },
  { icon: LuActivity, title: '噛み合わせのクセ', desc: '咬合分析・咬合検査で、かむ力と噛み合わせのバランスをチェック。' },
  { icon: LuSearch, title: '歯ぐきと歯の今', desc: '歯周ポケット測定・口腔内写真・レントゲンで、全体を細かく記録。' },
];

const scores = [
  { label: '虫歯リスク', value: 72 },
  { label: '歯ぐき', value: 68 },
  { label: '清潔度', value: 80 },
  { label: '噛み合わせ', value: 90 },
];

const compare = [
  { item: '検査時間', normal: '約15〜30分', dock: '約90分' },
  { item: '唾液検査（6項目）', normal: '—', dock: 'あり' },
  { item: 'CT・咬合の検査', normal: '—', dock: 'あり' },
  { item: '結果レポート', normal: '口頭のみ', dock: '書面でお渡し' },
  { item: '予防プラン', normal: '一般的なアドバイス', dock: 'あなた専用' },
];

const plans = [
  { name: 'スタンダード', price: '16,500', items: ['基本検査（口腔内診査・レントゲン・歯周組織検査・口腔内写真）'], popular: false },
  { name: 'プレミアム', price: '27,500', items: ['基本検査', '特殊検査（唾液検査・CT・咬合分析・咬合検査）'], popular: true },
  { name: 'コンプリート', price: '38,500', items: ['基本検査', '特殊検査', 'パウダークリーニング'], popular: false },
];

const steps = [
  { title: 'WEBで予約', desc: '空いている日時をWEBで選べます。初回カウンセリングは無料です。' },
  { title: '検査 約90分', desc: '痛みのない検査です。リラックスして受けられます。' },
  { title: 'その日に結果', desc: 'レポートをお渡しし、今の状態と予防プランをご説明します。' },
];

const faqs = [
  { q: '検査は痛くありませんか？', a: '全て無痛の検査です。安心してお受けください。' },
  { q: '保険は適用されますか？', a: '自費診療となります。デンタルローン（月々3,300円〜）もご利用いただけます。' },
  { q: 'どのくらいの頻度で受けるべきですか？', a: '年1〜2回の受診をおすすめしています。' },
  { q: '結果はすぐにわかりますか？', a: '検査当日に結果をご説明いたします。' },
];

function ReserveButton({ className = '', children = '空き枠を見る' }: { className?: string; children?: ReactNode }) {
  return (
    <a href={RESERVE_URL} className={`btn-primary ${className}`}>
      <LuCalendarCheck aria-hidden />
      {children}
    </a>
  );
}

function App() {
  return (
    <div className="pb-24 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur border-b border-line">
        <div className="max-w-6xl mx-auto px-4 h-14 md:h-[72px] flex items-center justify-between">
          <p className="font-round font-bold text-base md:text-xl">
            キースブライト<span className="text-brand">歯科ドック</span>
          </p>
          <nav className="hidden md:flex items-center gap-6 text-sm text-ink-muted">
            <a href="#features" className="hover:text-brand">わかること</a>
            <a href="#result" className="hover:text-brand">結果サンプル</a>
            <a href="#price" className="hover:text-brand">料金</a>
            <a href="#faq" className="hover:text-brand">よくある質問</a>
            <a href={`tel:${TEL}`} className="hover:text-brand">{TEL}</a>
            <ReserveButton className="min-h-[44px]" />
          </nav>
          <a href="#contact" className="md:hidden w-11 h-11 grid place-items-center" aria-label="予約・お問い合わせへ">
            <LuMenu className="text-2xl" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <img
          src={heroImage}
          alt="カウンセリングで説明を受ける女性"
          width={1920}
          height={1080}
          className="w-full aspect-[16/9] md:aspect-auto md:h-[min(56.25vw,760px)] object-cover object-[28%_40%] md:object-center"
          fetchPriority="high"
          loading="eager"
        />
        <span className="absolute left-3 top-3 md:top-auto md:bottom-3 text-[11px] text-ink-muted bg-surface-raised/90 px-2 rounded-sm">※写真はイメージです</span>
        <div className="px-4 py-6 md:p-0 md:absolute md:inset-0 md:flex md:items-center md:justify-end md:max-w-6xl md:mx-auto md:px-4">
          <div className="md:w-[500px] md:bg-surface-raised md:rounded-lg md:shadow-float md:p-8">
            <div className="flex gap-2 mb-4">
              <span className="badge">新宿三丁目</span>
              <span className="badge">平日20時まで</span>
            </div>
            <h1 className="font-round font-bold text-[32px] leading-[44px] md:text-[40px] md:leading-[54px] tracking-wide mb-4">
              歯にも、<br /><span className="marker">年に一度のドック</span>を。
            </h1>
            <p className="text-ink-muted text-[15px] leading-[26px] mb-6">
              体の健診は毎年なのに、歯は「痛くなったら」。<br className="hidden md:block" />
              約90分の検査で、今の状態を数字とレポートに。
            </p>
            <dl className="grid grid-cols-3 gap-2 md:flex md:gap-8 mb-6">
              {[['90', '分', 'じっくり検査'], ['当日', '', '結果とレポート'], ['6', '項目', '唾液でわかるリスク']].map(([n, u, l]) => (
                <div key={l} className="card md:shadow-none md:bg-transparent text-center md:text-left py-3 md:py-0">
                  <dt className="font-num font-bold text-2xl md:text-[28px] leading-tight">{n}<small className="font-sans text-xs ml-0.5">{u}</small></dt>
                  <dd className="text-xs text-ink-muted">{l}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col md:flex-row gap-3">
              <ReserveButton className="w-full md:w-auto min-h-[52px]" />
              <a href={`tel:${TEL}`} className="btn-secondary hidden md:inline-flex min-h-[52px]"><LuPhone aria-hidden />電話で相談</a>
            </div>
            <p className="text-xs text-ink-muted mt-3 text-center md:text-left">初回カウンセリングは無料です。</p>
          </div>
        </div>
      </section>

      {/* Question band */}
      <div className="bg-deep text-deep-on text-center px-4 py-8 md:py-12">
        <p className="font-round font-bold text-xl md:text-[28px] leading-8 md:leading-[44px]">
          歯医者に最後に行ったのは、<br className="md:hidden" />何年前ですか？
        </p>
      </div>

      {/* Worries */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto md:grid md:grid-cols-[400px_1fr] md:gap-12 md:items-center">
          <img src={worryImage} alt="鏡で歯ぐきを気にする女性" className="hidden md:block w-[400px] h-[400px] object-cover rounded-lg" loading="lazy" />
          <div>
            <h2 className="h-sec md:text-left">こんなこと、ありませんか？</h2>
            <p className="sub-sec md:text-left md:mb-6">ひとつでも当てはまれば、一度チェックしておくと安心です。</p>
            <ul className="grid md:grid-cols-2 gap-2 md:gap-3">
              {worries.map((w) => (
                <li key={w} className="card flex items-center gap-3 px-4 md:px-6 py-3 md:py-4 font-medium">
                  <span className="w-6 h-6 rounded-full bg-brand text-white grid place-items-center flex-none"><LuCheck className="text-sm" aria-hidden /></span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-12 md:py-20 px-4 bg-brand-soft">
        <div className="max-w-6xl mx-auto">
          <h2 className="h-sec">歯科ドックで、わかること</h2>
          <p className="sub-sec">目で見る検診ではわからない部分まで、まとめて確かめます。</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6">
                <div className="w-11 h-11 rounded-full bg-brand-soft text-brand grid place-items-center"><Icon className="text-[22px]" aria-hidden /></div>
                <h3 className="font-bold text-lg mt-3 mb-2">{title}</h3>
                <p className="text-sm leading-[22px] text-ink-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Result */}
      <section id="result" className="py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="h-sec">結果は、数字とレポートで</h2>
          <p className="sub-sec">人間ドックの結果票のように、今の状態と次にやることがひと目でわかります。</p>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div className="card p-6 md:p-8 grid grid-cols-[auto_1fr] gap-6 items-center">
              <div>
                <p className="text-[13px] font-bold text-ink-muted">総合スコア</p>
                <p className="font-num font-bold text-brand text-[56px] leading-none">82<small className="text-base text-ink-muted font-medium ml-0.5">/100</small></p>
                <span className="badge mt-2">サンプル</span>
              </div>
              <div className="space-y-2">
                {scores.map((s) => (
                  <div key={s.label} className="grid grid-cols-[6.5em_1fr_2em] gap-2 items-center text-sm">
                    <span>{s.label}</span>
                    <div className="h-2 rounded-full bg-brand-soft overflow-hidden"><div className="h-full bg-brand rounded-full" style={{ width: `${s.value}%` }} /></div>
                    <b className="font-num text-right">{s.value}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-6 md:p-8">
              <h3 className="font-bold text-lg mb-4">お渡しするレポート</h3>
              <ul className="list-disc pl-5 space-y-2 text-ink-muted">
                <li>唾液・歯・歯ぐき・噛み合わせ、4つのカテゴリーの検査結果</li>
                <li>レントゲン・口腔内写真を使った解説</li>
                <li>リスクの高いところと、早めにできる予防</li>
                <li>根拠をもって選べるホームケアと、個別の予防プラン</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section className="py-12 md:py-20 px-4 bg-brand-soft">
        <div className="max-w-4xl mx-auto">
          <h2 className="h-sec">いつもの検診との違い</h2>
          <p className="sub-sec">「虫歯があるか」だけでなく、「これからのリスク」まで見ます。</p>
          <div className="card overflow-x-auto">
            <table className="w-full text-sm md:text-base">
              <thead>
                <tr>
                  <th className="p-4 bg-surface" />
                  <th className="p-4 bg-surface text-ink-muted text-sm font-bold">一般的な定期検診</th>
                  <th className="p-4 bg-brand text-white text-sm font-bold">歯科ドック</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((r) => (
                  <tr key={r.item} className="border-t border-line">
                    <td className="p-4 font-bold">{r.item}</td>
                    <td className="p-4 text-center text-ink-muted">{r.normal}</td>
                    <td className="p-4 text-center text-brand font-bold">{r.dock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Doctor */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto card rounded-lg p-6 md:p-12 md:grid md:grid-cols-[200px_1fr] md:gap-12 md:items-center">
          <img src={doctorImage} alt="担当医師" width={372} height={307} loading="lazy" className="w-32 h-32 md:w-[200px] md:h-[200px] mx-auto mb-6 md:mb-0 rounded-full object-cover object-top bg-brand-soft" />
          <div>
            <p className="text-sm font-bold text-brand mb-2">担当Dr.からの一言</p>
            <blockquote className="font-round font-bold text-xl md:text-2xl leading-relaxed mb-4">
              「大切なのは、お口の状態を<br className="hidden md:block" />ご自身が把握することです。」
            </blockquote>
            <p className="text-ink-muted leading-7">
              唾液・歯・歯肉・噛み合わせの4つのカテゴリーで検査を行い、多角的にお口の健康状態を確認します。
              結果は資料にまとめ、わかりやすくご説明します。リスクの高いところに早めに手を打てること、
              根拠をもってホームケア用品を選べるようになることも、歯科ドックのメリットです。
            </p>
          </div>
        </div>
      </section>

      {/* Price */}
      <section id="price" className="py-12 md:py-20 px-4 bg-brand-soft">
        <div className="max-w-6xl mx-auto">
          <h2 className="h-sec">料金</h2>
          <p className="sub-sec">すべて税込。初回カウンセリングは無料です。</p>
          <div className="grid md:grid-cols-3 gap-6 md:items-start pt-4">
            {plans.map((p) => (
              <div key={p.name} className={`relative rounded-md shadow-card p-6 flex flex-col gap-3 ${p.popular ? 'bg-deep text-deep-on md:-translate-y-4' : 'bg-surface-raised'}`}>
                {p.popular && <span className="badge bg-accent text-ink absolute -top-3 right-6">人気No.1</span>}
                <h3 className="font-bold text-lg">{p.name}</h3>
                <p className="font-num font-semibold text-[28px] leading-tight">¥{p.price}<small className={`font-sans text-sm font-normal ml-1 ${p.popular ? '' : 'text-ink-muted'}`}>（税込）</small></p>
                <ul className={`list-disc pl-5 text-sm leading-6 ${p.popular ? '' : 'text-ink-muted'}`}>
                  {p.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <a href={RESERVE_URL} className={p.popular ? 'btn-primary mt-2' : 'btn-secondary mt-2'}>このプランで予約</a>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-ink-muted mt-8">デンタルローンによる分割払いも可能です（月々3,300円〜）</p>
        </div>
      </section>

      {/* Flow */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="h-sec">当日の流れ</h2>
          <p className="sub-sec">平日は20時まで診療しています。</p>
          <ol className="grid md:grid-cols-3 gap-4 md:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="card p-6 md:p-8 text-center">
                <span className="font-num text-sm tracking-[.1em] text-brand font-bold">STEP 0{i + 1}</span>
                <h3 className="font-bold text-xl my-2">{s.title}</h3>
                <p className="text-sm leading-[22px] text-ink-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 md:py-20 px-4 bg-brand-soft">
        <div className="max-w-6xl mx-auto">
          <h2 className="h-sec">よくある質問</h2>
          <p className="sub-sec">ほかにも気になることは、お電話でお気軽にどうぞ。</p>
          <div className="grid md:grid-cols-2 gap-4">
            {faqs.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="font-bold flex gap-2 mb-2"><span className="font-num text-brand">Q</span>{f.q}</h3>
                <p className="text-sm leading-6 text-ink-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto bg-deep text-deep-on rounded-lg p-6 md:p-12 md:grid md:grid-cols-[1fr_auto] md:gap-8 md:items-center">
          <div>
            <h2 className="font-round font-bold text-2xl md:text-[32px] md:leading-[44px] mb-4">まずは、今の状態を知ることから。</h2>
            <ul className="space-y-1 text-sm md:text-base opacity-90">
              <li className="flex gap-2 items-start"><LuClock className="mt-1 flex-none" aria-hidden />月〜金・第1土曜 10:00–14:00 / 15:00–20:00（休診：日曜・祝日・第1以外の土曜）</li>
              <li className="flex gap-2 items-start"><LuMapPin className="mt-1 flex-none" aria-hidden />〒160-0022 東京都新宿区新宿4-3-20 城西新宿ビル7F</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3 mt-6 md:mt-0">
            <ReserveButton className="min-h-[56px] px-8">WEB予約</ReserveButton>
            <a href={`tel:${TEL}`} className="btn border-deep-on text-deep-on min-h-[52px]"><LuPhone aria-hidden />{TEL}</a>
          </div>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-4 pb-10 text-xs text-ink-muted flex flex-col md:flex-row md:justify-between gap-1">
        <span>キースブライトクリニック 歯科ドック総合検診</span>
        <span>&copy; {new Date().getFullYear()} 歯科ドック総合検診</span>
      </footer>

      {/* Sticky CTA (mobile) */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-surface-raised shadow-float rounded-t-md px-4 py-3 grid grid-cols-[1fr_auto] gap-2">
        <ReserveButton className="min-h-[48px] text-sm">WEB予約</ReserveButton>
        <a href={`tel:${TEL}`} className="btn-secondary w-12 min-h-[48px] px-0" aria-label={`電話する ${TEL}`}><LuPhone aria-hidden /></a>
      </div>

      <Analytics />
    </div>
  );
}

export default App;
