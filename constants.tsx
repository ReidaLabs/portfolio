import { Cloud, Database, Code, Brain, BookOpen, Layers, Calculator, FileText, Gauge, LayoutGrid } from 'lucide-react';
import { Stat, SkillCategory, Experience, Certification, Deployment, ReusableAsset, OriginStep } from './types';

export const STATS: Stat[] = [
  { id: 'exp', value: '20年+', label: '業務変革の経験', description: '経理・業務集約・データ・AI' },
  { id: 'users', value: '20,000+', label: 'ユーザー数', description: '全社システム利用者' },
  { id: 'data', value: '80億+', label: 'レコード数', description: 'DWH処理規模' },
  { id: 'release', value: '100+', label: 'プロジェクト', description: 'PM/PL遂行実績' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'クラウド & インフラ',
    icon: Cloud,
    skills: [
      { name: 'AWS (ECS/Fargate)', highlight: true },
      { name: 'Terraform', highlight: true },
      { name: 'Docker / Container' },
      { name: 'AWS Bedrock / Lambda' },
      { name: 'GCP (BigQuery / Vertex AI)', highlight: true },
    ],
  },
  {
    title: 'データベース & 分析基盤',
    icon: Database,
    skills: [
      { name: 'Snowflake', highlight: true },
      { name: 'DynamoDB' },
      { name: 'Amazon Redshift' },
      { name: 'PostgreSQL' },
      { name: 'dbt' },
    ],
  },
  {
    title: 'AI & 先端技術',
    icon: Brain,
    skills: [
      { name: 'Cortex Analyst / Search / Agents', highlight: true },
      { name: 'CoWork (旧 Snowflake Intelligence)', highlight: true },
      { name: 'CoCo (旧 Cortex Code)', highlight: true },
      { name: 'Semantic View 設計', highlight: true },
      { name: 'Dify Implementation', highlight: true },
      { name: 'Claude Code / AI駆動開発', highlight: true },
      { name: 'LiteLLM / Amazon Bedrock' },
      { name: 'セルフホストLLM (Qwen)' },
      { name: 'RAG Architecture' },
      { name: 'Generative AI / LLM' },
    ],
  },
  {
    title: 'アプリケーション & BI',
    icon: Code,
    skills: [
      { name: 'Streamlit', highlight: true },
      { name: 'React / TypeScript' },
      { name: 'Python' },
      { name: 'Tableau' },
    ],
  },
];

// Origin story: FDE-style work since before the title existed
export const ORIGIN_STEPS: OriginStep[] = [
  {
    phase: '業務を集約する',
    title: '44社統合・2万人規模の業務センター集約',
    desc: '2006〜2010年、全国44社の販売会社が1社に統合される中で、業務部門として業務の集約を担当。従業員2万人規模となった新会社で、業務センターの集約を推進した。',
    fde: '組織ごとに違う業務を理解し、一つの仕組みにまとめる',
  },
  {
    phase: '現場を自動化する',
    title: 'RPAという言葉が広まる前からの業務自動化',
    desc: 'ACCESS で業務アプリを自作。AS400 や Web システムを自動操作するツールを作り、現場の業務を自動化・効率化した。',
    fde: '現場の業務を、自分で実装して自動化する',
  },
  {
    phase: '業務ルールを形にする',
    title: '財務・業績・経営企画のシステム',
    desc: '簿記2級を土台に、財務部門・業績部門・経営企画部門が使うシステムを開発した。',
    fde: '業務の知識を、システムとデータの形に落とす',
  },
  {
    phase: 'データを開く',
    title: 'Redshift 基盤と BI によるデータ活用の民主化',
    desc: '基幹システムの刷新に合わせて Redshift でデータ基盤を構築し、BI ツールで現場が自らデータを使える環境を整えた。',
    fde: '使われ続ける基盤を、本番で運用する',
  },
  {
    phase: 'AIで変える',
    title: '生成AIによる業務の自動化',
    desc: '生成AIでさまざまな業務の自動化を進め、現在は顧客企業への生成AIの本番導入を提案から主導している。',
    fde: '新しい技術を、顧客の現場で本番まで届ける',
  },
];

// Field Deployments (FDE-style case studies)
export const DEPLOYMENTS: Deployment[] = [
  {
    period: '2025.10 - 現在',
    client: '所属SIer 全社（社内導入）',
    title: '顧客データを外部に出さない閉域AI環境をゼロから構築',
    status: '稼働中 → 全社展開を検討',
    problem: '顧客データを扱うため、外部のAIサービスにデータを送れない。一方で、Claude Code のような開発AIを社員が安全かつ低コストで使える環境が必要だった。',
    built: [
      'AWS 上に GPU サーバー（EC2）を立て、オープンモデル（Qwen）をセルフホストする推論環境を一人で設計・構築・運用',
      'アカウント管理を担い、情報システム部門のセキュリティ審査にも自ら回答',
      'Bedrock 併用時の利用者別の利用上限管理、Entra ID による SSO、Web 検索機能の追加を設計中',
    ],
    outcome: [
      '30名の部門での利用から始め、約100名の全社利用を検討する段階へ',
    ],
    tech: ['AWS EC2 (GPU)', 'Qwen', 'Claude Code', 'LiteLLM', 'Amazon Bedrock', 'Entra ID'],
  },
  {
    period: '2026.04 - 現在',
    client: '大手リース会社 デジタル戦略室',
    title: '自然言語データ活用基盤（Snowflake Cortex）',
    status: '本番稼働 → 保守移行',
    problem: '数億レコード規模の社内データを、SQLを書かない利用者でも自然言語で使える状態にしたい。',
    built: [
      'セマンティックビューの設計を起点に、Cortex Analyst / Search / Agents と CoWork を組み合わせた構成を自ら設計・構築',
      '提案・要件定義から PoC、本番までをフルリモートで一気通貫に主導',
    ],
    outcome: [
      '本番稼働を達成し、保守フェーズ（4名体制）へ移行',
    ],
    tech: ['Snowflake', 'Cortex Analyst', 'Cortex Search', 'Cortex Agents', 'CoWork', 'Semantic View'],
  },
  {
    period: '2025.12 - 2026.02',
    client: '大手ゼネコン 経理部門',
    title: '経理特化型AIエージェント',
    status: 'プロトタイプ構築',
    problem: '予実管理や変動要因の分析が担当者の手作業に依存し、経営判断までに時間がかかっていた。',
    built: [
      'Snowflake Cortex Agent による自然言語での経理分析を実装',
      '簿記の実務知識をもとに、会計的な整合性を担保した経理データモデルを設計',
    ],
    outcome: [
      '意思決定支援型AIのプロトタイプを構築し、PL 兼 技術アドバイザーとして推進',
    ],
    tech: ['Snowflake', 'Cortex Agent', 'Python', 'SQL'],
  },
  {
    period: '2025.12 - 2026.06',
    client: '大手ホビーメーカー',
    title: '全社AI活用基盤（Dify）',
    status: '全社展開',
    problem: '機密情報を守りながら、社内ナレッジを全社員が生成AIで活用できる環境が必要だった。',
    built: [
      'ロードマップ策定・要件定義から、セキュリティ / ガバナンス設計、社内データ連携（RAG）の実装までを指揮',
    ],
    outcome: [
      'Dify ベースの社内AIチャットボットを全社に展開',
    ],
    tech: ['Dify', 'AWS', 'RAG', 'LLM'],
  },
  {
    period: '2018.10 - 2025.03',
    client: '大手事業会社 全社',
    title: '2万人が使う全社データ基盤（Redshift → Snowflake）',
    status: '構築・運用 → 移行完遂',
    problem: '社内に散在するデータを、経営層から現場まで全社員が日常的に使える一つの基盤にまとめたい。',
    built: [
      'Amazon Redshift で全社DWHを構築し、30名規模のチームを率いて運用',
      '80億レコード超のデータを Snowflake へ移行し、コンピュート分離で性能とコスト効率を改善',
      'データスチュワードシップを確立し、全社のデータガバナンスを強化',
    ],
    outcome: [
      '全社 20,000 名超が利用する基盤として運用を継続',
    ],
    tech: ['Amazon Redshift', 'Snowflake', 'AWS', 'Python'],
  },
  {
    period: '2015.04 - 2018.09',
    client: '大手事業会社 全社',
    title: '財務会計と業績評価を分けた全社データ活用基盤',
    status: '全社 20,000 名が利用',
    problem: 'リース売上は、財務会計では月々計上する（例：120万円・12回払いなら毎月10万円）一方、営業の業績評価では契約時に全額を計上する。経理と営業が同じ取引を別の基準で見る必要があり、しかも実績は月次決算が締まるまで分からなかった。',
    built: [
      '財務会計（月次で按分）と業績評価（契約時に一括）の2つの売上基準を持つデータモデルを設計し、通過勘定で最終的に両者の帳尻が合う仕組みを構築',
      '営業は業績評価のデータ、経理は財務のデータを参照するよう、利用者ごとに見る数字を分けたWebレポートを実装',
      '現場ヒアリングから要件定義・実装・保守までを PM 兼フルスタックエンジニアとして担当',
    ],
    outcome: [
      '月次決算後にしか分からなかった売上実績を日次で確認できるようにし、月末・期末の売上促進につなげた',
    ],
    tech: ['Oracle', 'PL/SQL', 'Java', 'JavaScript'],
  },
];

// Reusable assets built from field work
export const REUSABLE_ASSETS: ReusableAsset[] = [
  {
    title: '提案書の自動生成',
    icon: FileText,
    desc: 'Claude Code で提案書・見積資料を生成する仕組み。レイアウトJSON → 決定的なPythonレンダラ → デザイントークンの構成で、デザイン上の制約をプロンプトではなくコードで強制し、QAスクリプトで品質を検査する。',
    tech: ['Claude Code', 'Python', 'SVG'],
  },
  {
    title: 'Difyの利用量可視化',
    icon: Gauge,
    desc: 'GCP 上で運用する複数の Dify インスタンスについて、PostgreSQL を直接参照してモデル別の利用量を横断で集計するツールを自作。',
    tech: ['Dify', 'GCP', 'PostgreSQL', 'Python'],
  },
  {
    title: 'AI×データ基盤メニュー',
    icon: LayoutGrid,
    desc: 'Claude Code と Dify を部門全体に展開。あわせて Snowflake・dbt・AWS / GCP を組み合わせた提案用サービスメニューの標準化を推進。',
    tech: ['Claude Code', 'Dify', 'Snowflake', 'dbt'],
  },
];

// Featured Project (Consolidated)
export const FEATURED_EXPERIENCE = {
  // Date removed as requested
  company: 'Integrated Project',
  title: 'AI × 情報基盤 × 経理 / 統合データ戦略',
  role: 'PM / PL / Tech Advisor',
  description: '現在、大手リース会社デジタル戦略室にて、Snowflake Cortex（Analyst / Search / Agents）と CoWork（旧 Snowflake Intelligence）を中核とする自然言語データ活用基盤を、提案・要件定義からPoC・本番まで一気通貫でリード。セマンティックビューの設計から構築し、経理・財務の実務知識とモダンデータスタックの技術力を融合させ、経営判断に資する高付加価値な情報基盤を実現している。',
  metrics: [
    { value: '20,000+', label: '全社ユーザー数' },
    { value: '30+', label: 'チームマネジメント数' },
    { value: '80億+', label: '処理レコード数' }
  ],
  details: [
    {
      title: 'AI Driven Accounting (経理AI)',
      desc: 'Snowflake Cortex Agentを活用し、自然言語による複雑な経理分析を実現。予実管理や変動要因分析を自動化し、経営の意思決定速度を向上。'
    },
    {
      title: 'Enterprise AI Platform (全社AI)',
      desc: 'Difyを用いたセキュアな社内AI基盤を構築。RAGによる社内ナレッジ活用を推進し、組織横断的な業務効率化とDXを加速。'
    },
    {
      title: 'Data Governance (情報基盤)',
      desc: '80億レコード規模のDWHにおけるガバナンス設計と、経理的整合性を担保したデータモデルの構築。'
    }
  ],
  techStack: ['Snowflake', 'Cortex Analyst', 'Cortex Agents', 'CoWork', 'Semantic View', 'Dify', 'AWS', 'LLM']
};

export const EXPERIENCES: Experience[] = [
  {
    period: '2026.04 - 現在',
    title: 'Snowflake Cortex データ活用基盤構築 (大手リース会社)',
    role: 'PM / Tech Advisor',
    description: '大手リース会社デジタル戦略室にて、Snowflake Cortex を中核とする自然言語データ活用基盤を、提案・要件定義からPoC・本番まで一気通貫でリード。フルリモートで推進し、本番後は保守フェーズ（4名）へ移行。',
    achievements: [
      'セマンティックビューの設計を起点に、Cortex Analyst / Search / Agents・CoWork（旧 Snowflake Intelligence）を組み合わせた構成を設計から構築',
      '提案〜要件定義〜PoC〜本番までを一気通貫でPM/Tech Advisorとして主導',
      '数億レコード規模のデータを対象に、自然言語によるデータ活用を実現'
    ],
    tech: ['Snowflake', 'Cortex Analyst', 'Cortex Search', 'Cortex Agents', 'CoWork', 'Semantic View']
  },
  {
    period: '2025.12 - 2026.02',
    title: '経理特化型AIエージェント構築 (大手ゼネコン)',
    role: 'PL / Tech Advisor',
    description: 'Snowflake Cortex Agentを活用した次世代経理分析システムの構築プロジェクト。PLとしてプロジェクト推進を行うと同時に、技術アドバイザーとしてアーキテクチャ設計および経理ドメイン知識の実装をリード。',
    achievements: [
      'Cortex Agentによる自然言語データ分析の実現',
      '経理データモデルの最適化と整合性担保',
      '意思決定支援型AIのプロトタイプ構築'
    ],
    tech: ['Snowflake', 'Cortex', 'Python', 'SQL']
  },
  {
    period: '2025.12 - 2026.06',
    title: '全社AI活用基盤構築 (大手ホビーメーカー)',
    role: 'PM / PL',
    description: 'Difyを用いた全社共通AIプラットフォームの構築プロジェクト。PMとしてロードマップ策定・要件定義を行い、PLとしてセキュアな環境構築と社内データ連携(RAG)の実装を指揮。',
    achievements: [
      'Difyを活用した社内AIチャットボットの全社展開',
      '機密情報を考慮したセキュリティ/ガバナンス設計',
      'マルチモーダルAI活用の推進'
    ],
    tech: ['Dify', 'AWS', 'RAG', 'LLM']
  },
  {
    period: '2025.04 - 2025.09',
    title: 'ECサイト刷新・AWS EDI基盤刷新',
    role: 'Team Leader',
    description: '事業会社にてECサイト刷新プロジェクトのAI/分析領域をリード。並行してAWSマネージドサービスを駆使したEDI（電子データ交換）システムの刷新を担当。',
    achievements: [
      'Bedrock, DynamoDB, Step Functionsを用いたサーバーレスワークフロー構築',
      'レガシーEDIからの脱却と運用コストの大幅削減',
      'ECデータ分析基盤の設計とチームマネジメント'
    ],
    tech: ['AWS Bedrock', 'DynamoDB', 'Step Functions', 'Python']
  },
  {
    period: '2018.10 - 2025.03',
    title: '全社規模DWH構築・生成AI活用基盤開発',
    role: 'PM / Lead Architect',
    description: '30名規模のチームを率い、全社DWH刷新(Snowflake)及び生成AI基盤構築を指揮。詳細な設計と実装も兼務し、データ駆動型経営への変革を推進。',
    achievements: [
      '80億レコード超の大規模データ移行とSnowflake基盤構築',
      '社内RAGシステム(Dify)の全社展開とセキュリティ設計',
      'データスチュワードシップの確立とデータガバナンス強化'
    ],
    tech: ['Snowflake', 'AWS', 'Dify', 'Python']
  },
  {
    period: '2015.04 - 2018.09',
    title: '社内情報活用プラットフォーム開発',
    role: 'PM / フルスタックエンジニア',
    description: '基幹システムのみではカバーしきれない168の業務テーマに対し、現場主導で活用可能なデータマートおよびWebレポートシステムを構築。',
    achievements: [
      '財務会計と業績評価を分けた売上データモデルにより、売上実績を月次から日次で把握可能に',
      '4億レコード規模の販売実績データの統合・可視化',
      '複数基幹システムのマスターデータ統合（MDM）',
      'ユーザーヒアリングから要件定義・実装・保守までを完遂'
    ],
    tech: ['Oracle', 'PL/SQL', 'Java', 'JavaScript']
  },
  {
    period: '2012.04 - 2015.03',
    title: '基幹連携RPAソリューション',
    role: 'PG / SE',
    description: 'AS400上のレガシーシステムとWeb基幹システムの隙間を埋める、自動売上計上・帳票出力オートメーションツールの開発。月間1万件以上の処理を自動化。',
    achievements: [
      '月間1万件以上の売上計上処理を完全自動化',
      '全国拠点の事務作業工数を月間約200時間削減',
      '人的ミスゼロ化の達成'
    ],
    tech: ['VBA', 'AS400', 'Access', 'Windows API']
  },
  {
    period: '2005.07 - 2012.03',
    title: '経理・財務部門／業務集約',
    role: '経理・財務担当',
    description: 'エンジニア転身前は、事業会社の経理財務部門にて、月次決算業務および債権債務管理を担当。毎月数十億円規模の支払業務を管理し、数字に対する厳密な正確性と責任感を培う。',
    achievements: [
      '2006〜2010年、全国44社の販売会社の統合に伴い、業務集約と従業員2万人規模の業務センター集約を担当',
      '数十億円規模の月次支払管理・資金繰り管理',
      '債権債務の消込業務および監査対応',
      '経理実務の経験が、現在のデータ設計における「会計的整合性」の担保に活きている'
    ],
    tech: ['Excel', '会計システム', '簿記']
  }
];

export const CERTIFICATIONS: Certification[] = [
  { title: 'AWS Certified Solutions Architect - Associate', badge: 'AWS SAA', icon: Cloud },
  { title: 'AWS Certified Cloud Practitioner', badge: 'AWS CCP', icon: Cloud },
  { title: '日商簿記検定 2級', badge: 'Finance', icon: Calculator },
  { title: 'kintone アソシエイト', badge: 'SaaS', icon: Layers },
];