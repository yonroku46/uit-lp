/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import { Shippori_Mincho_B1 } from 'next/font/google';
import './lp.scss';

const shippori = Shippori_Mincho_B1({
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
  variable: '--font-shippori',
});

export const metadata: Metadata = {
  title: 'UIT-Fukuoka | 福岡のITエンジニア向けキャリア相談所',
  description:
    'UIT-Fukuokaは、福岡で働きたいITエンジニア（UIターン希望者含む）のためのキャリア相談所兼転職エージェントです。求人紹介を前提としない、無料のキャリア相談を行っています。',
};

export default function HomePage() {
  return (
    <div className={`lp ${shippori.variable}`}>
<header className="site-head">
<div className="wrap">
<a className="brand" href="#top">
<span className="brand-en">UIT-Fukuoka</span>
<span className="brand-ja">career counseling</span>
</a>
<nav className="head-nav" aria-label="ページ内メニュー">
<a href="#about">大切にしていること</a>
<a href="#merit">得られること</a>
<a href="#strength">我々の強み</a>
<a href="#step">相談のSTEP</a>
<a href="#vision">Vision・Mission・Value</a>
<a href="#counselor">カウンセラー紹介</a>
</nav>
<a className="btn btn-cta btn-head" href="#apply">無料相談</a>
</div>
</header>


<section className="hero" id="top">
<div className="wrap">
<div>
<div className="hero-top">
<p className="hero-pill">
  <b>ITエンジニア専門</b> のオンラインキャリア相談所
</p>
</div>
<h1 className="hero-lead-title">転職をゴールにしない。<br />求人紹介ありきではない。<br /><span className="hl">自分らしい働き方</span>を見つけることを最優先します。</h1>
<p className="hero-lead">弊社はキャリア相談所兼転職エージェントとしてITエンジニアの方へサービスを提供しています。まずはITエンジニアの方のキャリアに関するカウンセリング、コーチングを行っています。</p>
<ul className="hero-checks">
<li><span className="ck" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg></span>相談は完全無料・オンラインで受けられます</li>
<li><span className="ck" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg></span>求人紹介を前提としないキャリア相談です</li>
<li><span className="ck" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg></span>転職しない選択も尊重します</li>
</ul>
<div className="hero-cta">
<a className="btn btn-cta btn-lg" href="#apply">無料キャリア相談に申し込む <span className="arr" aria-hidden="true">→</span></a>
<p className="cta-note">費用は無料 ／ 60～90分・オンライン ／ 基本は福岡へUIターン希望の方（それ以外の方も可能）</p>
</div>
<ul className="hero-facts">
<li><span className="f-label">対象者</span><span className="f-value jobs">システムエンジニア、バックエンドエンジニア、webエンジニア、フルスタックエンジニア、AIエンジニア、インフラエンジニアなど</span></li>
<li><span className="f-label">時間</span><span className="f-value">60～90分／回（オンライン）</span></li>
<li><span className="f-label">費用</span><span className="f-value">無料</span></li>
</ul>
</div>
</div>
</section>

<main>
<div className="wrap">


<section className="sheet" id="about">
<div className="sec-head">
<span className="sec-tag">ABOUT</span>
<h2 className="sec">UIT-Fukuokaが大切にしていること</h2>
<p className="sec-lead">弊社はキャリア相談所兼転職エージェントとしてITエンジニアの方へサービスを提供しています。まずはITエンジニアの方のキャリアに関するカウンセリング、コーチングを行っています。</p>
</div>

<figure className="section-photo cool-illust" style={{marginTop:'4px'}}>
<div className="frame-img"><img src="/images/lp/uit-1.webp" alt="福岡タワーと博多湾を望む青基調のモダンなオフィスで、ノートパソコンを持つ男性エンジニアとデュアルモニターで開発する女性エンジニアを描いたカッコいいイラスト" loading="eager" /></div>
</figure>

<p style={{fontWeight:'900',color:'var(--navy-900)'}}>ITエンジニアとして、こんな思いはありませんか？</p>
<div className="worry-grid">
<div className="worry"><span className="ck" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg></span>将来の目指す方向を明確にしたい</div>
<div className="worry"><span className="ck" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg></span>もっと幸福感を持って働きたい</div>
<div className="worry"><span className="ck" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg></span>もっとやりがいを持って働きたい</div>
<div className="worry"><span className="ck" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg></span>もっとワクワクする仕事をしたい</div>
</div>
<p>これらの課題解決の伴走を行います。</p>

<p className="lead-strong">転職をゴールにしない。求人紹介ありきではない。<br />自分らしい働き方を見つけることを最優先します。</p>

<div className="frame">
<p className="fb-title"><span className="sq" aria-hidden="true">■</span>キャリア相談で行うこと</p>
<p>自己理解 → 強みの発見 → 価値観の明確化 → キャリアの方向性</p>
</div>

<div className="frame orange">
<p className="fb-title"><span className="sq" aria-hidden="true">■</span>キャリア相談で得られるメリット</p>
<p>自信、自己理解、自己PR力、納得感のあるキャリア選択</p>
</div>

<p>アドラー心理学を活用したキャリアカウンセリングで、あなたの価値観・強み・これからの人生の目的を一緒に考えます。</p>
<p>転職するかどうかは、その後に決めれば大丈夫です。</p>
<p>まずは無料キャリア相談から。</p>
<p>求人紹介を前提としないキャリア相談です。</p>
<p className="arrow-note" aria-hidden="true">↓</p>
<p>その後、求人紹介が必要な方のみに転職エージェントとしてサポートしています。</p>
<p>主に福岡で働きたいITエンジニア（UIターン希望者含む）への求人を主に取り扱っています。（東京・大阪で働きたい方への求人もございます）</p>

<div className="cta-wrap">
<p className="cta-note">求人紹介を前提としない相談です。転職を決めていなくても申し込めます。</p>
</div>
</section>


<div className="cta-band">
<h2>転職するかどうかは、その後に決めれば大丈夫です。</h2>
<p>まずは無料キャリア相談から。あなたの価値観・強み・これからの人生の目的を一緒に考えます。</p>
<ul className="cta-points"><li>費用 無料</li><li>60～90分／回</li><li>オンライン</li><li className="jobs">対象：システムエンジニア、バックエンドエンジニア、webエンジニア、フルスタックエンジニア、AIエンジニア、インフラエンジニアなど</li></ul>
<a className="btn btn-cta btn-lg" href="#apply">無料キャリア相談に申し込む <span className="arr" aria-hidden="true">→</span></a>
<p className="cta-note">お申し込みはメールで受け付けています。下の案内をご覧ください。</p>
</div>


<section className="sheet tint" id="merit">
<div className="sec-head">
<span className="sec-tag orange">BENEFIT</span>
<h2 className="sec">キャリア相談で得られること</h2>
</div>
<ul className="check-list">
<li>将来の方向性が明確になる</li>
<li>自分の強みが分かる</li>
<li>自分の価値観に気づく</li>
<li>自分の強み、価値観を活かした自分軸ができる</li>
<li>将来に対するワクワク感が高まる</li>
</ul>

<h3 className="mid">こんな方におすすめ</h3>
<div className="frame">
<ul className="check-list" style={{marginBottom:'0'}}>
<li>これからのキャリアの方向性を明確にしたい</li>
<li>ワクワクしながら働きたい</li>
<li>将来が漠然と不安</li>
<li>自分の強みを知りたい</li>
<li>福岡のIT市場を知りたい</li>
</ul>
</div>

<div className="essay">
<p>自分にとって、やりがいを感じる仕事とはどんな仕事でしょうか。</p>
<p>これまでの仕事や夢中になった出来事を振り返ってみて、充実感を得られた、時間を忘れて夢中になれた、そこには、何か共通するものがなかったでしょうか。</p>
<p>そこに、自分の大切にしている価値観が隠れています。</p>
<p>自分が何を大切にしたいのか、何に価値を感じるのか、を理解する。</p>
<p>大切なのは、世間一般で良いとされる仕事や、条件の良い仕事だけを基準にするのではなく、<span className="em">「自分は何に価値を感じるのか」</span>という自分自身の基準を明確にすることです。</p>
<p>その価値観が見えてきたら、今の仕事の中で、その価値観を満たせる方法がないかを考えてみる。</p>
<p>またはそれを実現できる仕事を他に探してみる。</p>
<p>仕事のやりがいは、自分の強みと自分が大切にしている価値観を知り、それを仕事と結びつけていくことで、自らつくり出すことが出来ます。</p>
</div>

<div className="cta-wrap">
<div className="btn-row">
<a className="btn btn-cta" href="#apply">自分の強みを知る相談に申し込む <span className="arr" aria-hidden="true">→</span></a>
<a className="btn btn-outline" href="#step">相談の流れを見る</a>
</div>
<p className="cta-note">費用は無料です。オンラインで60～90分お話しします。</p>
</div>
</section>


<section className="sheet" id="strength">
<div className="sec-head">
<span className="sec-tag">STRENGTH</span>
<h2 className="sec">我々の強み</h2>
<p className="sec-lead">一般的な転職エージェントと、UIT-Fukuokaの進め方の違いです。</p>
</div>
<div className="compare-v2" role="table" aria-label="一般的な転職エージェントとUIT-Fukuokaの比較">
<h3 className="cmp-head">一般的な転職エージェント</h3>
<h3 className="cmp-head uit">UIT-Fukuoka<span className="cmp-head-sub">（当相談所）</span></h3>

<div className="cmp-cell"><span className="cmp-num">1</span><span>求人紹介から始まる</span></div>
<div className="cmp-cell uit"><span className="cmp-num">1</span><span>自己理解から始まる</span></div>

<div className="cmp-cell"><span className="cmp-num">2</span><span>希望条件を確認する</span></div>
<div className="cmp-cell uit"><span className="cmp-num">2</span><span>大切にしたい価値観を確認する</span></div>

<div className="cmp-cell"><span className="cmp-num">3</span><span>求人とのマッチング</span></div>
<div className="cmp-cell uit"><span className="cmp-num">3</span><span>人生・キャリアとのマッチング</span></div>

<div className="cmp-cell"><span className="cmp-num">4</span><span>転職成功を目指す</span></div>
<div className="cmp-cell uit"><span className="cmp-num">4</span><span>納得できるキャリア選択を目指す</span></div>

<div className="cmp-cell no-border"><span className="cmp-num">5</span><span>転職が前提になりやすい</span></div>
<div className="cmp-cell uit no-border"><span className="cmp-num">5</span><span>転職しない選択も尊重する</span></div>
</div>
<p style={{textAlign:'center',fontSize:'.88rem',color:'var(--ink-soft)',margin:'12px 0 0'}}>← 左が一般的な転職エージェント、右（青）がUIT-Fukuokaです。同じ番号同士を横に比べてご覧ください。</p>
<figure className="section-photo">
<div className="frame-img"><img src="/images/lp/uit-2.webp" alt="グレーのスーツでノートパソコンを操作する若い日本人ビジネスマンのイラスト" loading="lazy" /></div>
</figure>
<div className="cta-wrap">
<a className="btn btn-cta" href="#apply">自己理解から始める相談に申し込む <span className="arr" aria-hidden="true">→</span></a>
<p className="cta-note">転職しない選択も尊重します。まずは話すだけでも大丈夫です。</p>
</div>
</section>


<section className="sheet tint" id="step">
<div className="sec-head">
<span className="sec-tag orange">STEP</span>
<h2 className="sec">キャリア相談（キャリアカウンセリング・コーチング）のSTEP</h2>
</div>

<div className="info-strip">
<div className="cell"><span className="k">対象者</span><span className="v jobs">システムエンジニア、バックエンドエンジニア、webエンジニア、フルスタックエンジニア、AIエンジニア、インフラエンジニアなど</span></div>
<div className="cell"><span className="k">時間</span><span className="v">60～90分/回 （オンライン）</span></div>
<div className="cell"><span className="k">費用</span><span className="v">無料</span></div>
</div>

<ol className="steps">
<li>
<span className="s-num">STEP<b>1</b></span>
<div>
<h4>過去を振り返る</h4>
<p>過去夢中になれたこと、好きだったこと、充実感を得たことを振り返る</p>
</div>
</li>
<li>
<span className="s-num">STEP<b>2</b></span>
<div>
<h4>価値観を知る</h4>
<p>自分が何を大切にし、何に喜びややりがいを感じるのかを知る</p>
</div>
</li>
<li>
<span className="s-num">STEP<b>3</b></span>
<div>
<h4>強みを発見する</h4>
<p>自分の得意なことや持っている能力を再認識する</p>
</div>
</li>
<li>
<span className="s-num">STEP<b>4</b></span>
<div>
<h4>キャリアの方向性を決める</h4>
<p>自分の価値観と強みを活かせる仕事は？を考える</p>
</div>
</li>
</ol>

<div className="after-steps">
<p>①今の仕事に活かせる方法はないか</p>
<p>今の職場では難しい場合は、</p>
<p>②他社で活かせる仕事はないか</p>
<p>を考える</p>
</div>

<h3 className="mid">キャリア相談で得られる３つのメリット</h3>
<ol className="merits">
<li>
<span className="m-num">1</span>
<h4>自分の強みに自信が持てる</h4>
<p>自分では当たり前だと思っていた能力や経験の価値に気づき、自信につながります。</p>
</li>
<li>
<span className="m-num">2</span>
<h4>自分自身への理解が深まる</h4>
<p>価値観、得意なこと、やりがいを感じることが明確になります。</p>
</li>
<li>
<span className="m-num">3</span>
<h4>納得できる仕事選びができる</h4>
<p>なぜその仕事をしたいのか、自分でも納得感があり、自分の言葉で説明できるようになります。</p>
</li>
</ol>

<div className="info-strip">
<div className="cell"><span className="k">対象者</span><span className="v jobs">システムエンジニア、バックエンドエンジニア、webエンジニア、フルスタックエンジニア、AIエンジニア、インフラエンジニアなど</span></div>
<div className="cell"><span className="k">時間</span><span className="v">60～90分/回 （オンライン）</span></div>
<div className="cell"><span className="k">費用</span><span className="v">無料</span></div>
</div>

</section>


<div className="cta-band">
<h2>日曜の夜ワクワクするITエンジニアを増やす</h2>
<p>仕事を通じて自己実現し、社会へ貢献できる人を増やすことを目指します。最初の一歩は、無料キャリア相談です。</p>
<ul className="cta-points"><li>費用 無料</li><li>オンライン対応</li><li>求人紹介は必要な方のみ</li></ul>
<div className="btn-row">
<a className="btn btn-white btn-lg" href="#counselor">カウンセラーを見る</a>
<a className="btn btn-cta btn-lg" href="#apply">無料キャリア相談に申し込む <span className="arr" aria-hidden="true">→</span></a>
</div>
</div>


<section className="sheet" id="vision">
<div className="sec-head">
<span className="sec-tag">VISION / MISSION / VALUE</span>
<h2 className="sec">Vision（目指す未来）・Mission（果たす使命）・Value（大切にする価値観）</h2>
</div>

<div className="vmv-block">
<p className="vmv-label">Vision（目指す未来）</p>
<h3>日曜の夜ワクワクするITエンジニアを増やす</h3>
<p>転職はゴールではなく、その人らしい人生を実現するための手段。</p>
<p>仕事を通じて自己実現し、社会へ貢献できる人を増やすことを目指します。</p>
</div>

<div className="vmv-block mission">
<p className="vmv-label">Mission（果たす使命）</p>
<h3>「キャリアカウンセリングを通じて、自分軸を明確にし、納得できるキャリア選択を支援する。」</h3>
<p>アドラー心理学を活用し、一人ひとりの価値観や強み、人生の目的を整理し、その人にとって最適な選択を一緒に考えます。</p>
<p>転職することも、今の会社で成長することも、どちらも尊重します。</p>
</div>

<div className="vmv-block value">
<p className="vmv-label">Value（大切にする価値観、行動指針）</p>
<ol className="values">
<li>
<h4>①相手の決断を尊重する</h4>
<p>私たちは答えを押し付けません。その人自身が納得できる選択を支援します。</p>
</li>
<li>
<h4>② 自分軸を大切にする</h4>
<p>条件ではなく、「どう生きたいか」を一緒に考えます。</p>
</li>
<li>
<h4>③ 勇気づける</h4>
<p>できない理由ではなく、できる可能性に目を向け、一歩踏み出す勇気を育みます。</p>
</li>
<li>
<h4>④ 適材適所を実現する</h4>
<p>人にはそれぞれ強みがあります。その強みが最も発揮できる場所を共に見つけます。</p>
</li>
<li>
<h4>⑤共同体感覚を大切にする</h4>
<p>自己受容、他者信頼、他者貢献を土台に自分だけの成功ではなく、人や社会への貢献を通して幸福を実現します。</p>
</li>
</ol>
</div>
</section>


<section className="sheet tint" id="counselor">
<div className="sec-head">
<span className="sec-tag orange">COUNSELOR</span>
<h2 className="sec">キャリアカウンセラー</h2>
<p className="sec-lead">相談を担当するのは、国家資格を持つキャリアカウンセラーです。</p>
</div>
<div className="profile">
<figure className="profile-photo">
<div className="pframe"><img src="/images/lp/uit-3.jpg" alt="キャリアカウンセラー 国武 建次の顔写真" loading="lazy" /></div>
<figcaption>キャリアカウンセラー　国武 建次<span className="badge">キャリアコンサルタント（国家資格）<br />アドラー心理学カウンセラー認定</span></figcaption>
</figure>
<div>
<table className="profile-table">
<tbody>
<tr><th scope="row">氏 名</th><td>国武 建次（Kunitake Kenji）</td></tr>
<tr><th scope="row">生年月日</th><td>1968年2月3日</td></tr>
<tr><th scope="row">住 所</th><td>福岡県久留米市在住</td></tr>
<tr><th scope="row">最終学歴</th><td>九州産業大学 経営学部</td></tr>
<tr>
<th scope="row">保有資格</th>
<td>
<ul className="qual-list">
<li>キャリアコンサルタント（国家資格）</li>
<li>アドラー心理学カウンセラー（日本アドラー心理学振興会認定）</li>
</ul>
</td>
</tr>
<tr><th scope="row">所属</th><td><a href="https://www.sn-kikaku.co.jp" target="_blank" rel="noopener">株式会社新日本企画</a></td></tr>
</tbody>
</table>
<p>これまで人材業界で計約20年、企業と人材の架け橋の仕事をしてきました。直近はプログラミングの職業訓練校で未経験者からプログラマーを志望する求職者（職業訓練生）に対して、キャリアカウンセリングを約９年間行ってきました。未経験でITエンジニアを志望する求職者とIT企業とのマッチングを中心に取り組んで参りました。今後は福岡のIT企業と福岡で働きたいITエンジニア（経験者含め）の適材適所に貢献していくことが目標です。</p>
<p>転職希望者の悩みや希望を伺い、最適な新しい一歩の選択が出来るように全力でサポートいたします。</p>
</div>
</div>

<p style={{margin:'4px 0 0',fontWeight:'700'}}><a href="https://note.com/kuni_cc0702" target="_blank" rel="noopener" style={{color:'var(--cta-dark)',textDecoration:'underline',textUnderlineOffset:'4px'}}>noteにアドラー心理学のことを書いてます</a></p>

<h3 className="mid">UIT-Fukuoka</h3>
<p>福岡へUIターン希望、福岡で働きたいITエンジニア向けキャリアカウンセリング・コーチング</p>
<p>UIT-Fukuokaは福岡で働きたいITエンジニアのサポートが中心ですが、福岡以外（東京や大阪など）で働きたい方もサポートいたします。</p>

<div className="info-strip">
<div className="cell"><span className="k">対象者</span><span className="v jobs">システムエンジニア、バックエンドエンジニア、webエンジニア、フルスタックエンジニア、AIエンジニア、インフラエンジニアなど</span></div>
<div className="cell"><span className="k">時間</span><span className="v">60～90分/回 （オンライン）</span></div>
<div className="cell"><span className="k">費用</span><span className="v">無料</span></div>
</div>
</section>


<section className="sheet" id="safe">
<div className="sec-head">
<span className="sec-tag">POINT</span>
<h2 className="sec">申し込み前に知っておいてほしいこと</h2>
</div>
<div className="safe-grid">
<div className="safe">
<span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 9.5h8M8 13h8M12 6.5v11" /></svg></span>
<div><h4>費用は無料です</h4><p>キャリア相談（キャリアカウンセリング・コーチング）は無料で受けられます。</p></div>
</div>
<div className="safe">
<span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M9 21h6" /></svg></span>
<div><h4>オンラインで完結します</h4><p>時間は60～90分／回（オンライン）。福岡以外にお住まいの方も相談できます。</p></div>
</div>
<div className="safe">
<span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.5 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21z" /></svg></span>
<div><h4>求人紹介が前提ではありません</h4><p>求人紹介を前提としないキャリア相談です。その後、求人紹介が必要な方のみに転職エージェントとしてサポートしています。</p></div>
</div>
<div className="safe">
<span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg></span>
<div><h4>転職しない選択も尊重します</h4><p>転職することも、今の会社で成長することも、どちらも尊重します。答えを押し付けることはありません。</p></div>
</div>
</div>
</section>


<section className="sheet form-sheet" id="apply">
<div className="sec-head">
<span className="sec-tag orange">CONTACT</span>
<h2 className="sec">お問合せ</h2>
</div>
<h3 className="mid" style={{marginTop:'0'}}>キャリア相談のお申し込み</h3>
<p className="form-intro">まずは無料キャリア相談から。求人紹介を前提としないキャリア相談です。お申し込みはメールで受け付けています。</p>

<div className="mail-box">
<p style={{fontWeight:'900',color:'var(--navy-900)',fontSize:'1.18rem',lineHeight:'1.8',margin:'0 0 6px'}}>以下の内容を記入の上、<br /><a href="mailto:kunitake@sn-kikaku.co.jp" style={{color:'var(--cta-dark)',wordBreak:'break-all'}}>kunitake@sn-kikaku.co.jp</a><br />までメールでお送りください</p>
<p style={{fontWeight:'700',color:'var(--navy-900)',fontSize:'1rem',lineHeight:'1.8',margin:'0'}}>メール確認しだい担当者より返信いたします、</p>
</div>

<div className="frame orange" style={{marginBottom:'22px'}}>
<p className="fb-title"><span className="sq" aria-hidden="true">■</span>メールにご記入いただく内容</p>
<ol style={{margin:'0',paddingLeft:'1.4em',lineHeight:'2'}}>
<li><strong>お名前</strong></li>
<li><strong>メールアドレス</strong></li>
<li><strong>電話番号</strong>（任意）</li>
<li><strong>現在の職種・経験年数</strong>　例）Webエンジニア／経験5年</li>
<li><strong>相談希望日時</strong>　例）平日19時以降、土曜午前など<br /><span style={{fontSize:'.88rem',color:'var(--ink-soft)'}}>キャリア相談（キャリアカウンセリング・コーチング）：時間 60～90分/回（オンライン）／費用 無料</span></li>
<li><strong>相談内容・ご質問</strong>　今のお悩みや、相談で聞いてみたいことをご自由にお書きください。</li>
</ol>
<p style={{fontSize:'.88rem',color:'var(--ink-soft)',margin:'14px 0 0'}}>※電話番号以外はすべてご記入ください。</p>
</div>

</section>

</div>
</main>

<footer>
<div className="wrap">
<p className="f-brand">UIT-Fukuoka</p>
<p>福岡へUIターン希望、福岡で働きたいITエンジニア向け<br />キャリアカウンセリング・コーチング</p>
<ul className="foot-links">
<li><a href="#about">大切にしていること</a></li>
<li><a href="#merit">得られること</a></li>
<li><a href="#strength">我々の強み</a></li>
<li><a href="#step">相談のSTEP</a></li>
<li><a href="#vision">Vision・Mission・Value</a></li>
<li><a href="#counselor">カウンセラー紹介</a></li>
<li><a href="#apply">お問合せ・お申込み</a></li>
</ul>
<p>キャリアカウンセラー：国武 建次（Kunitake Kenji）／所属：<a href="https://www.sn-kikaku.co.jp" target="_blank" rel="noopener">株式会社新日本企画</a></p>
<p>お問合せ：<a href="mailto:kunitake@sn-kikaku.co.jp">kunitake@sn-kikaku.co.jp</a></p>
<div style={{margin:'18px 0 22px'}}><a className="btn btn-cta" href="#apply">無料キャリア相談に申し込む <span className="arr" aria-hidden="true">→</span></a></div>
<p className="copyright">© UIT-Fukuoka career counseling</p>
</div>
</footer>
    </div>
  );
}
