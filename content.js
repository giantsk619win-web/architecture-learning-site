// 学習コンテンツデータ
const LEARNING_DATA = {
    phases: [
        {
            id: 0,
            title: "前提知識",
            description: "アーキテクチャを理解するための基礎概念を学びます",
            topics: [
                {
                    id: "3tier",
                    title: "3層アーキテクチャ",
                    content: `
                        <div class="section">
                            <h3>3層アーキテクチャとは</h3>
                            <p>システムを<strong>プレゼンテーション層</strong>、<strong>アプリケーション層</strong>、<strong>データ層</strong>の3つに分離する設計手法です。現代のほとんどの業務システムはこの構造を基本としています。</p>

                            <div class="diagram">
┌─────────────────────────────────────────────────────────┐
│                   ユーザー（ブラウザ/アプリ）                  │
└─────────────────────────────────────────────────────────┘
                              ↓↑
┌─────────────────────────────────────────────────────────┐
│  【プレゼンテーション層】                                    │
│  ・画面表示、ユーザー入力の受付                              │
│  ・HTML/CSS/JavaScript、モバイルアプリ                      │
└─────────────────────────────────────────────────────────┘
                              ↓↑
┌─────────────────────────────────────────────────────────┐
│  【アプリケーション層（ビジネスロジック層）】                   │
│  ・業務処理、計算、データ加工                                │
│  ・Java、C#、Python などで実装                             │
└─────────────────────────────────────────────────────────┘
                              ↓↑
┌─────────────────────────────────────────────────────────┐
│  【データ層】                                              │
│  ・データの保存・取得                                       │
│  ・データベース（Oracle、PostgreSQL、MySQL など）            │
└─────────────────────────────────────────────────────────┘
                            </div>

                            <h4>なぜ3層に分けるのか？</h4>
                            <ul>
                                <li><strong>保守性の向上</strong>：画面デザインを変えてもビジネスロジックに影響しない</li>
                                <li><strong>スケーラビリティ</strong>：負荷が高い層だけサーバーを増やせる</li>
                                <li><strong>セキュリティ</strong>：データ層を外部から直接アクセスさせない</li>
                                <li><strong>分業</strong>：フロントエンド、バックエンド、DBAで担当を分けられる</li>
                            </ul>

                            <div class="info-box tip">
                                <div class="info-box-title">営業トーク用ポイント</div>
                                <p>「3層構造にすることで、将来的に画面だけリニューアルしたい場合も、業務ロジックやデータに手を入れずに対応できます」</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "3層アーキテクチャで「業務ロジック」を担当するのはどの層ですか？",
                            options: ["プレゼンテーション層", "アプリケーション層", "データ層"],
                            correct: 1,
                            explanation: "アプリケーション層（ビジネスロジック層）が業務処理や計算を担当します。プレゼンテーション層は画面表示、データ層はデータ保存を担当します。"
                        },
                        {
                            question: "3層に分離する最大のメリットは何ですか？",
                            options: ["開発コストが必ず下がる", "各層を独立して変更・スケールできる", "プログラミング言語を統一できる"],
                            correct: 1,
                            explanation: "層を分離することで、例えば画面デザインの変更が業務ロジックに影響しない、負荷に応じて特定の層だけ増強できるなど、柔軟な対応が可能になります。"
                        }
                    ]
                },
                {
                    id: "onpre-cloud",
                    title: "オンプレミス vs クラウド",
                    content: `
                        <div class="section">
                            <h3>オンプレミスとは</h3>
                            <p>自社でサーバーやネットワーク機器を購入・設置し、自社データセンターや社内に物理的に配置する形態です。</p>

                            <h3>クラウドとは</h3>
                            <p>AWS、Azure、GCPなどのクラウド事業者が提供するサーバーやサービスを、インターネット経由で利用する形態です。</p>

                            <table class="comparison-table">
                                <tr>
                                    <th>観点</th>
                                    <th>オンプレミス</th>
                                    <th>クラウド</th>
                                </tr>
                                <tr>
                                    <td>初期コスト</td>
                                    <td>高い（機器購入が必要）</td>
                                    <td>低い（従量課金）</td>
                                </tr>
                                <tr>
                                    <td>運用コスト</td>
                                    <td>固定（自社で管理）</td>
                                    <td>変動（使った分だけ）</td>
                                </tr>
                                <tr>
                                    <td>拡張性</td>
                                    <td>機器調達に時間がかかる</td>
                                    <td>数分で拡張可能</td>
                                </tr>
                                <tr>
                                    <td>セキュリティ</td>
                                    <td>自社で完全コントロール</td>
                                    <td>事業者と責任共有</td>
                                </tr>
                                <tr>
                                    <td>カスタマイズ性</td>
                                    <td>自由度が高い</td>
                                    <td>サービスの制約あり</td>
                                </tr>
                            </table>

                            <h4>ハイブリッドクラウド</h4>
                            <p>オンプレミスとクラウドを組み合わせた構成。機密データはオンプレミス、それ以外はクラウドといった使い分けが可能です。</p>

                            <div class="info-box warning">
                                <div class="info-box-title">よくある誤解</div>
                                <p>「クラウドは安い」とは限りません。24時間稼働するシステムや、大量のデータ転送が発生する場合、オンプレミスの方がTCO（総所有コスト）で有利なケースもあります。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "オンプレミスの特徴として正しいものはどれですか？",
                            options: ["初期コストが低い", "数分で拡張できる", "自社で機器を購入・管理する"],
                            correct: 2,
                            explanation: "オンプレミスは自社で機器を購入・設置するため、初期コストは高くなりますが、完全なコントロールが可能です。"
                        },
                        {
                            question: "クラウドが特に有利なケースはどれですか？",
                            options: ["アクセス数が大きく変動するWebサービス", "24時間365日一定負荷で稼働する基幹システム", "極めて機密性の高いデータを扱うシステム"],
                            correct: 0,
                            explanation: "クラウドは必要な時に必要なだけリソースを確保できるため、負荷変動が大きいシステムに適しています。"
                        }
                    ]
                },
                {
                    id: "scratch-package",
                    title: "スクラッチ開発 vs パッケージ導入",
                    content: `
                        <div class="section">
                            <h3>スクラッチ開発とは</h3>
                            <p>ゼロからシステムを設計・開発する方式。お客様の業務に完全にフィットしたシステムを構築できます。</p>

                            <h3>パッケージ導入とは</h3>
                            <p>既製品のソフトウェア（ERP、CRMなど）を導入し、必要に応じてカスタマイズする方式。</p>

                            <table class="comparison-table">
                                <tr>
                                    <th>観点</th>
                                    <th>スクラッチ開発</th>
                                    <th>パッケージ導入</th>
                                </tr>
                                <tr>
                                    <td>業務適合性</td>
                                    <td>100%フィット可能</td>
                                    <td>パッケージに業務を合わせる場合も</td>
                                </tr>
                                <tr>
                                    <td>開発期間</td>
                                    <td>長い</td>
                                    <td>比較的短い</td>
                                </tr>
                                <tr>
                                    <td>コスト</td>
                                    <td>高くなりがち</td>
                                    <td>カスタマイズ次第</td>
                                </tr>
                                <tr>
                                    <td>保守</td>
                                    <td>自社/SIerで対応</td>
                                    <td>ベンダーサポートあり</td>
                                </tr>
                                <tr>
                                    <td>バージョンアップ</td>
                                    <td>自社判断で自由</td>
                                    <td>ベンダーの方針に依存</td>
                                </tr>
                            </table>

                            <h4>Fit & Gap分析</h4>
                            <p>パッケージ導入を検討する際に行う分析手法。パッケージの標準機能と自社業務を比較し、合致する部分（Fit）と差異（Gap）を洗い出します。</p>

                            <div class="info-box tip">
                                <div class="info-box-title">提案のコツ</div>
                                <p>「まずFit & Gap分析を行い、Gapが大きい場合はスクラッチ開発、Gapが小さければパッケージ導入+カスタマイズをご提案します」という流れが王道です。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "パッケージ導入時に、標準機能と自社業務の差異を分析することを何と言いますか？",
                            options: ["要件定義", "Fit & Gap分析", "PoC"],
                            correct: 1,
                            explanation: "Fit & Gap分析は、パッケージの機能と自社業務のフィット度合いを評価する重要なプロセスです。"
                        },
                        {
                            question: "スクラッチ開発が適しているケースはどれですか？",
                            options: ["業界標準の業務プロセスを採用する場合", "独自の競争優位性となる業務システムを構築する場合", "導入を急いでいる場合"],
                            correct: 1,
                            explanation: "独自の業務プロセスや競争優位性を実現するシステムは、パッケージでは対応しきれないため、スクラッチ開発が適しています。"
                        }
                    ]
                },
                {
                    id: "service-models",
                    title: "SaaS / PaaS / IaaS",
                    content: `
                        <div class="section">
                            <h3>クラウドサービスの3つのモデル</h3>
                            <p>クラウドサービスは、どこまでをクラウド事業者が管理するかによって3つのモデルに分類されます。</p>

                            <div class="diagram">
【自社管理の範囲】

オンプレミス    IaaS          PaaS          SaaS
┌────────┐   ┌────────┐   ┌────────┐   ┌────────┐
│アプリ   │   │アプリ   │   │アプリ   │   │████████│
├────────┤   ├────────┤   ├────────┤   ├────────┤
│ﾐﾄﾞﾙｳｪｱ │   │ﾐﾄﾞﾙｳｪｱ │   │████████│   │████████│
├────────┤   ├────────┤   ├────────┤   ├────────┤
│  OS    │   │  OS    │   │████████│   │████████│
├────────┤   ├────────┤   ├────────┤   ├────────┤
│仮想化  │   │████████│   │████████│   │████████│
├────────┤   ├────────┤   ├────────┤   ├────────┤
│サーバー │   │████████│   │████████│   │████████│
├────────┤   ├────────┤   ├────────┤   ├────────┤
│ネットワーク│   │████████│   │████████│   │████████│
└────────┘   └────────┘   └────────┘   └────────┘

□ = 自社管理   ████ = クラウド事業者管理
                            </div>

                            <h4>IaaS（Infrastructure as a Service）</h4>
                            <p>仮想サーバー、ストレージ、ネットワークを提供。OS以上は自社で管理。</p>
                            <p><strong>例：</strong>AWS EC2、Azure Virtual Machines、GCP Compute Engine</p>

                            <h4>PaaS（Platform as a Service）</h4>
                            <p>アプリケーション実行環境を提供。ミドルウェアやOSの管理が不要。</p>
                            <p><strong>例：</strong>AWS Elastic Beanstalk、Azure App Service、Heroku</p>

                            <h4>SaaS（Software as a Service）</h4>
                            <p>完成されたアプリケーションを提供。すぐに利用開始できる。</p>
                            <p><strong>例：</strong>Salesforce、Microsoft 365、Google Workspace、freee</p>

                            <div class="info-box">
                                <div class="info-box-title">選定の考え方</div>
                                <p><strong>SaaS</strong>：業務がサービスにフィットするなら最も手軽<br>
                                <strong>PaaS</strong>：独自アプリを開発するが、インフラ管理は避けたい<br>
                                <strong>IaaS</strong>：細かいインフラ制御が必要、既存システムの移行</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "アプリケーションだけを開発し、OSやミドルウェアの管理をクラウド事業者に任せたい場合、どのモデルが適切ですか？",
                            options: ["IaaS", "PaaS", "SaaS"],
                            correct: 1,
                            explanation: "PaaSはOS・ミドルウェアまで事業者が管理するため、開発者はアプリケーション開発に集中できます。"
                        },
                        {
                            question: "Salesforceはどのサービスモデルに該当しますか？",
                            options: ["IaaS", "PaaS", "SaaS"],
                            correct: 2,
                            explanation: "Salesforceは完成されたCRM/SFAアプリケーションとして提供されるSaaSです。"
                        }
                    ]
                }
            ]
        },
        {
            id: 1,
            title: "システム構成の基本",
            description: "実際のシステムを構成する要素と非機能要件を学びます",
            topics: [
                {
                    id: "web-ap-db",
                    title: "Webサーバ / APサーバ / DBサーバ",
                    content: `
                        <div class="section">
                            <h3>3つのサーバの役割</h3>
                            <div class="diagram">
ユーザー
   │
   ▼
┌──────────────────┐
│   Webサーバ       │  Apache, Nginx, IIS
│   (HTTP処理)      │  ・静的コンテンツ配信（HTML, CSS, 画像）
│                  │  ・HTTPリクエストの受付
│                  │  ・SSL終端
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│   APサーバ        │  Tomcat, WebLogic, IIS
│   (業務処理)      │  ・ビジネスロジック実行
│                  │  ・セッション管理
│                  │  ・トランザクション制御
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│   DBサーバ        │  Oracle, PostgreSQL, MySQL, SQL Server
│   (データ管理)    │  ・データの永続化
│                  │  ・SQLクエリ処理
│                  │  ・データ整合性保証
└──────────────────┘
                            </div>
                            <h4>なぜ分けるのか</h4>
                            <ul>
                                <li><strong>負荷分散</strong>：役割ごとにサーバーを増やせる</li>
                                <li><strong>セキュリティ</strong>：DBサーバを直接インターネットに晒さない</li>
                                <li><strong>専門性</strong>：それぞれ最適なチューニングが可能</li>
                            </ul>
                            <div class="info-box">
                                <div class="info-box-title">最近のトレンド</div>
                                <p>小規模システムではWebサーバとAPサーバを統合したり、クラウドのマネージドサービス（AWS RDS等）を使ってDBサーバの運用負荷を下げるケースが増えています。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "ビジネスロジック（業務処理）を実行するのはどのサーバですか？",
                            options: ["Webサーバ", "APサーバ", "DBサーバ"],
                            correct: 1,
                            explanation: "APサーバ（アプリケーションサーバ）がビジネスロジックを実行します。"
                        }
                    ]
                },
                {
                    id: "batch",
                    title: "バッチ処理",
                    content: `
                        <div class="section">
                            <h3>バッチ処理とは</h3>
                            <p>一定量のデータをまとめて処理する方式。ユーザーからのリクエストに即座に応答する「オンライン処理」と対比されます。</p>
                            <h4>典型的なバッチ処理の例</h4>
                            <table class="comparison-table">
                                <tr><th>業務</th><th>バッチ処理の内容</th><th>実行タイミング</th></tr>
                                <tr><td>給与計算</td><td>全社員の給与を一括計算</td><td>月次</td></tr>
                                <tr><td>請求書発行</td><td>当月の取引をまとめて請求書作成</td><td>月次</td></tr>
                                <tr><td>売上集計</td><td>日次の売上データを集計</td><td>日次（夜間）</td></tr>
                            </table>
                            <div class="info-box warning">
                                <div class="info-box-title">バッチ処理の設計ポイント</div>
                                <p>・処理時間の見積もり（バッチウィンドウ内に終わるか）<br>・リラン（再実行）設計<br>・オンライン処理との排他制御</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "バッチ処理の特徴として正しいものはどれですか？",
                            options: ["ユーザーの操作にリアルタイムで応答する", "大量のデータをまとめて処理する", "24時間常に稼働している必要がある"],
                            correct: 1,
                            explanation: "バッチ処理は大量のデータをまとめて処理する方式です。"
                        }
                    ]
                },
                {
                    id: "api",
                    title: "API連携",
                    content: `
                        <div class="section">
                            <h3>APIとは</h3>
                            <p>API（Application Programming Interface）は、システム間でデータや機能をやり取りするための「窓口」です。</p>
                            <h4>REST APIとは</h4>
                            <p>現在最も一般的なAPI設計スタイル。HTTPメソッド（GET, POST, PUT, DELETE）を使ってリソースを操作します。</p>
                            <table class="comparison-table">
                                <tr><th>HTTPメソッド</th><th>操作</th><th>例</th></tr>
                                <tr><td>GET</td><td>取得</td><td>顧客情報を取得</td></tr>
                                <tr><td>POST</td><td>作成</td><td>新規顧客を登録</td></tr>
                                <tr><td>PUT</td><td>更新</td><td>顧客情報を更新</td></tr>
                                <tr><td>DELETE</td><td>削除</td><td>顧客情報を削除</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "REST APIで新しいデータを作成する際に使用するHTTPメソッドはどれですか？",
                            options: ["GET", "POST", "DELETE"],
                            correct: 1,
                            explanation: "POSTメソッドは新しいリソースを作成する際に使用します。"
                        }
                    ]
                },
                {
                    id: "etl-eai",
                    title: "ETL / EAI",
                    content: `
                        <div class="section">
                            <h3>ETL（Extract, Transform, Load）</h3>
                            <p>複数のデータソースからデータを抽出し、変換・加工して、データウェアハウス等に格納する処理です。</p>
                            <h3>EAI（Enterprise Application Integration）</h3>
                            <p>企業内の複数システムをリアルタイムで連携させる仕組み。ハブ型の連携基盤を構築します。</p>
                            <table class="comparison-table">
                                <tr><th>観点</th><th>ETL</th><th>EAI</th></tr>
                                <tr><td>主な目的</td><td>分析用データの統合</td><td>業務システム間の連携</td></tr>
                                <tr><td>処理タイミング</td><td>バッチ（定期実行）</td><td>リアルタイム</td></tr>
                                <tr><td>データの流れ</td><td>一方向（ソース→DWH）</td><td>双方向</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "複数システムのデータを抽出・変換してデータウェアハウスに格納する処理を何と呼びますか？",
                            options: ["EAI", "ETL", "API"],
                            correct: 1,
                            explanation: "ETL（Extract, Transform, Load）は、データの抽出・変換・格納を行う処理です。"
                        }
                    ]
                },
                {
                    id: "auth",
                    title: "認証（ID管理・SSO）",
                    content: `
                        <div class="section">
                            <h3>認証と認可</h3>
                            <p><strong>認証（Authentication）</strong>：「あなたは誰か」を確認する<br>
                            <strong>認可（Authorization）</strong>：「何ができるか」を制御する</p>
                            <h4>SSO（Single Sign-On）</h4>
                            <p>一度のログインで複数のシステムにアクセスできる仕組み。</p>
                            <div class="info-box tip">
                                <div class="info-box-title">SSOのメリット</div>
                                <p>・ユーザーの利便性向上<br>・セキュリティ向上（パスワード使い回しの防止）<br>・管理コスト削減</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "一度のログインで複数のシステムにアクセスできる仕組みを何と呼びますか？",
                            options: ["MFA（多要素認証）", "SSO（シングルサインオン）", "OAuth"],
                            correct: 1,
                            explanation: "SSO（Single Sign-On）は、一度の認証で複数システムにアクセス可能にする仕組みです。"
                        }
                    ]
                },
                {
                    id: "lb",
                    title: "ロードバランサ",
                    content: `
                        <div class="section">
                            <h3>ロードバランサ（負荷分散装置）</h3>
                            <p>複数のサーバーにリクエストを振り分け、負荷を分散させる装置。</p>
                            <h4>L4ロードバランサとL7ロードバランサ</h4>
                            <p><strong>L4</strong>：IPアドレスとポート番号で振り分け。高速だがHTTPの中身は見ない。<br>
                            <strong>L7</strong>：HTTPヘッダやURLで振り分け。URLパスによって異なるサーバーグループへ振り分け可能。</p>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "URLパスに基づいて異なるサーバーグループへリクエストを振り分けられるのはどちらですか？",
                            options: ["L4ロードバランサ", "L7ロードバランサ", "どちらも可能"],
                            correct: 1,
                            explanation: "L7ロードバランサはHTTPの内容を見て振り分けができます。"
                        }
                    ]
                },
                {
                    id: "availability",
                    title: "可用性（冗長構成）",
                    content: `
                        <div class="section">
                            <h3>可用性とは</h3>
                            <p>システムが継続して稼働できる度合い。</p>
                            <h4>稼働率の目標（SLA）</h4>
                            <table class="comparison-table">
                                <tr><th>稼働率</th><th>年間停止時間</th><th>呼び方</th></tr>
                                <tr><td>99%</td><td>約3.65日</td><td>ツーナイン</td></tr>
                                <tr><td>99.9%</td><td>約8.76時間</td><td>スリーナイン</td></tr>
                                <tr><td>99.99%</td><td>約52分</td><td>フォーナイン</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "年間停止時間が約52分以内となる稼働率目標は何%ですか？",
                            options: ["99.9%", "99.99%", "99.999%"],
                            correct: 1,
                            explanation: "99.99%（フォーナイン）は年間約52分の停止が許容される水準です。"
                        }
                    ]
                },
                {
                    id: "performance",
                    title: "性能（同時接続・レスポンス）",
                    content: `
                        <div class="section">
                            <h3>性能要件の主な指標</h3>
                            <h4>レスポンスタイム</h4>
                            <p>リクエストを送信してからレスポンスが返ってくるまでの時間。</p>
                            <h4>性能テストの種類</h4>
                            <table class="comparison-table">
                                <tr><th>テスト種類</th><th>目的</th></tr>
                                <tr><td>負荷テスト</td><td>想定負荷での動作確認</td></tr>
                                <tr><td>ストレステスト</td><td>限界を超える負荷での挙動確認</td></tr>
                                <tr><td>スパイクテスト</td><td>急激な負荷増加への対応確認</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "システムの限界を超える負荷をかけて挙動を確認するテストは何ですか？",
                            options: ["負荷テスト", "ストレステスト", "耐久テスト"],
                            correct: 1,
                            explanation: "ストレステストは想定を超える負荷をかけ、システムがどう振る舞うかを確認します。"
                        }
                    ]
                },
                {
                    id: "security",
                    title: "セキュリティ（暗号化・ネットワーク分離）",
                    content: `
                        <div class="section">
                            <h3>多層防御の考え方</h3>
                            <p>単一の対策ではなく、複数の防御層を設けて安全性を高めます。</p>
                            <h4>ネットワーク分離</h4>
                            <p>DMZ（非武装地帯）に外部公開サーバを配置し、内部ネットワークを保護します。</p>
                            <div class="info-box warning">
                                <div class="info-box-title">最近のセキュリティトレンド</div>
                                <p>・ゼロトラスト：社内ネットワークも信頼しない前提で設計<br>・WAF：Webアプリへの攻撃を防御</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "外部に公開するWebサーバを配置する、内部ネットワークと分離されたエリアを何と呼びますか？",
                            options: ["VPN", "DMZ", "VPC"],
                            correct: 1,
                            explanation: "DMZ（非武装地帯）は、外部公開サーバーを配置するエリアです。"
                        }
                    ]
                },
                {
                    id: "operations",
                    title: "運用（監視・バックアップ・障害対応）",
                    content: `
                        <div class="section">
                            <h3>システム運用の3本柱</h3>
                            <h4>1. 監視</h4>
                            <p>CPU使用率、メモリ、ディスク容量、HTTP応答などを監視。</p>
                            <h4>2. バックアップ</h4>
                            <p>フルバックアップ、差分バックアップ、増分バックアップ。</p>
                            <h4>3. 障害対応</h4>
                            <p>RTO（復旧目標時間）、RPO（復旧目標地点）を定義。</p>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "障害発生からシステム復旧までの目標時間を表す指標はどれですか？",
                            options: ["RPO", "RTO", "SLA"],
                            correct: 1,
                            explanation: "RTO（Recovery Time Objective）は復旧までの目標時間です。"
                        }
                    ]
                }
            ]
        },
        {
            id: 2,
            title: "クラウド設計の基本",
            description: "AWS/Azureの基礎と、よくあるクラウド構成パターンを学びます",
            topics: [
                {
                    id: "aws-basics",
                    title: "AWSの基礎知識",
                    content: `
                        <div class="section">
                            <h3>AWSとは</h3>
                            <p>Amazon Web Services。世界最大のクラウドプラットフォームで、200以上のサービスを提供しています。</p>
                            <h4>主要サービス早見表</h4>
                            <table class="comparison-table">
                                <tr><th>カテゴリ</th><th>サービス名</th><th>用途</th></tr>
                                <tr><td>コンピューティング</td><td>EC2</td><td>仮想サーバー</td></tr>
                                <tr><td>コンピューティング</td><td>Lambda</td><td>サーバーレス関数実行</td></tr>
                                <tr><td>ストレージ</td><td>S3</td><td>オブジェクトストレージ</td></tr>
                                <tr><td>データベース</td><td>RDS</td><td>マネージドRDB</td></tr>
                                <tr><td>ネットワーク</td><td>VPC</td><td>仮想ネットワーク</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "AWSでマネージドなリレーショナルデータベースを利用したい場合、どのサービスを使いますか？",
                            options: ["EC2", "S3", "RDS"],
                            correct: 2,
                            explanation: "RDSはマネージドデータベースサービスです。"
                        }
                    ]
                },
                {
                    id: "azure-basics",
                    title: "Azureの基礎知識",
                    content: `
                        <div class="section">
                            <h3>Microsoft Azureとは</h3>
                            <p>Microsoftが提供するクラウドプラットフォーム。Microsoft製品との親和性が高いです。</p>
                            <h4>AWSとAzureのサービス対応表</h4>
                            <table class="comparison-table">
                                <tr><th>用途</th><th>AWS</th><th>Azure</th></tr>
                                <tr><td>仮想サーバー</td><td>EC2</td><td>Virtual Machines</td></tr>
                                <tr><td>オブジェクトストレージ</td><td>S3</td><td>Blob Storage</td></tr>
                                <tr><td>マネージドDB</td><td>RDS</td><td>Azure SQL Database</td></tr>
                                <tr><td>サーバーレス</td><td>Lambda</td><td>Azure Functions</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "Azure Active Directory（Azure AD）はAWSのどのサービスに相当しますか？",
                            options: ["EC2", "IAM", "RDS"],
                            correct: 1,
                            explanation: "Azure ADはID管理と認証を担当し、AWSのIAMに相当します。"
                        }
                    ]
                },
                {
                    id: "cloud-patterns",
                    title: "よくある構成パターン",
                    content: `
                        <div class="section">
                            <h3>1. Web三層 + クラウド</h3>
                            <p>オーソドックスなWebアプリケーション構成をクラウド化。CloudFront → ALB → EC2 → RDS</p>
                            <h3>2. SaaS + API連携</h3>
                            <p>SaaSをフロントに、自社システムとAPI連携。</p>
                            <h3>3. DWH + BI構成</h3>
                            <p>S3（データレイク）→ Redshift（DWH）→ QuickSight（BI）</p>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "AWSで静的コンテンツを世界中に高速配信するためのサービスはどれですか？",
                            options: ["S3", "CloudFront", "Route 53"],
                            correct: 1,
                            explanation: "CloudFrontはCDNサービスです。"
                        }
                    ]
                },
                {
                    id: "serverless-container",
                    title: "サーバーレス / コンテナ",
                    content: `
                        <div class="section">
                            <h3>サーバーレスとは</h3>
                            <p>サーバーの管理が不要なクラウドサービス。コードをアップロードするだけで実行環境が自動で用意されます。</p>
                            <h4>代表的なサーバーレスサービス</h4>
                            <table class="comparison-table">
                                <tr><th>サービス</th><th>クラウド</th><th>特徴</th></tr>
                                <tr><td>AWS Lambda</td><td>AWS</td><td>最も普及、豊富な連携先</td></tr>
                                <tr><td>Azure Functions</td><td>Azure</td><td>Microsoft製品との親和性</td></tr>
                            </table>
                            <div class="info-box tip">
                                <div class="info-box-title">メリット</div>
                                <p>・サーバー管理不要<br>・使った分だけ課金<br>・自動スケール</p>
                            </div>
                            <h3>コンテナとは</h3>
                            <p>アプリケーションと実行環境をパッケージ化する技術。Docker、Kubernetesが代表的。</p>
                            <div class="info-box">
                                <div class="info-box-title">使い分け</div>
                                <p><strong>サーバーレス</strong>：イベント駆動処理、API<br><strong>コンテナ</strong>：常時稼働するWebアプリ</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "AWS Lambdaの特徴として正しいものはどれですか？",
                            options: ["24時間稼働するサーバーを管理する", "実行時間に応じた従量課金", "無制限に長時間処理が可能"],
                            correct: 1,
                            explanation: "Lambdaは実行時間で課金されます。"
                        },
                        {
                            question: "コンテナ技術の最大のメリットは何ですか？",
                            options: ["仮想マシンより高性能", "環境の差異をなくし、どこでも同じ動作を保証", "クラウドでしか使えない"],
                            correct: 1,
                            explanation: "コンテナは環境の差異による問題を防げます。"
                        }
                    ]
                },
                {
                    id: "cloud-cost",
                    title: "クラウドのコスト管理",
                    content: `
                        <div class="section">
                            <h3>クラウドコストの特徴</h3>
                            <p>クラウドは「使った分だけ課金」が基本ですが、適切に管理しないと予想外のコストが発生します。</p>
                            <h4>コストが膨らむ主な原因</h4>
                            <ul>
                                <li><strong>過剰なスペック</strong>：必要以上に大きなインスタンス</li>
                                <li><strong>停止忘れ</strong>：使っていないリソースが稼働し続ける</li>
                                <li><strong>データ転送料</strong>：リージョン間やインターネットへの転送</li>
                            </ul>
                            <h4>コスト最適化の手法</h4>
                            <table class="comparison-table">
                                <tr><th>手法</th><th>内容</th><th>削減効果</th></tr>
                                <tr><td>リザーブドインスタンス</td><td>1年/3年の利用を約束して割引</td><td>最大72%オフ</td></tr>
                                <tr><td>スポットインスタンス</td><td>余剰リソースを安価に利用</td><td>最大90%オフ</td></tr>
                                <tr><td>オートスケーリング</td><td>負荷に応じてリソースを増減</td><td>過剰コスト削減</td></tr>
                            </table>
                            <div class="info-box warning">
                                <div class="info-box-title">よくある失敗</div>
                                <p>・開発環境を本番と同スペックで作ってしまう<br>・テスト後にリソースを削除し忘れる</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "AWSで1年以上の利用を約束することで大幅な割引を受けられる仕組みは何ですか？",
                            options: ["スポットインスタンス", "リザーブドインスタンス", "オートスケーリング"],
                            correct: 1,
                            explanation: "リザーブドインスタンスは最大72%の割引を受けられます。"
                        },
                        {
                            question: "クラウドコストが予想外に膨らむ原因として多いものはどれですか？",
                            options: ["オートスケーリングの設定", "使っていないリソースの停止忘れ", "リザーブドインスタンスの購入"],
                            correct: 1,
                            explanation: "リソースの停止・削除忘れは最も一般的なコスト増加の原因です。"
                        }
                    ]
                }
            ]
        },
        {
            id: 3,
            title: "業務システム",
            description: "基幹系システム、ERP、データ連携など業務システムの知識を学びます",
            topics: [
                {
                    id: "core-systems",
                    title: "基幹系システムとは",
                    content: `
                        <div class="section">
                            <h3>基幹系システムとは</h3>
                            <p>企業の主要な業務を支える、止まると事業に重大な影響を与えるシステム群です。</p>
                            <h4>主な基幹系システム</h4>
                            <table class="comparison-table">
                                <tr><th>システム</th><th>主な機能</th><th>関連部門</th></tr>
                                <tr><td>販売管理</td><td>受注、出荷、請求</td><td>営業、物流</td></tr>
                                <tr><td>購買管理</td><td>発注、仕入、買掛管理</td><td>購買</td></tr>
                                <tr><td>会計</td><td>仕訳、決算、財務諸表</td><td>経理</td></tr>
                                <tr><td>人事給与</td><td>人事情報、給与計算</td><td>人事</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "基幹系システムの特徴として正しいものはどれですか？",
                            options: ["停止しても代替手段で業務継続可能", "ビジネスの根幹を支え、停止すると事業に重大な影響", "主に分析・レポーティングに使用"],
                            correct: 1,
                            explanation: "基幹系システムは停止すると事業に重大な影響を与えます。"
                        }
                    ]
                },
                {
                    id: "erp",
                    title: "ERP",
                    content: `
                        <div class="section">
                            <h3>ERPとは</h3>
                            <p>ERP（Enterprise Resource Planning）は、基幹業務を統合管理するパッケージソフトウェアです。</p>
                            <h4>主要ERPパッケージ</h4>
                            <table class="comparison-table">
                                <tr><th>製品</th><th>特徴</th><th>対象企業規模</th></tr>
                                <tr><td>SAP S/4HANA</td><td>グローバルNo.1</td><td>大企業</td></tr>
                                <tr><td>Oracle ERP Cloud</td><td>クラウドネイティブ</td><td>大〜中堅企業</td></tr>
                                <tr><td>Microsoft Dynamics 365</td><td>Microsoft製品連携</td><td>中堅〜中小企業</td></tr>
                            </table>
                            <div class="info-box tip">
                                <div class="info-box-title">メリット</div>
                                <p>・データの一元管理<br>・業務プロセスの標準化<br>・リアルタイムな経営情報の可視化</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "ERPの最大の特徴はどれですか？",
                            options: ["各業務システムが独立している", "統合データベースで業務を一元管理", "カスタマイズが容易"],
                            correct: 1,
                            explanation: "ERPは統合データベースで業務データを一元管理します。"
                        }
                    ]
                },
                {
                    id: "data-integration",
                    title: "データ連携（マスタ統合）",
                    content: `
                        <div class="section">
                            <h3>なぜデータ連携が必要か</h3>
                            <p>企業には複数のシステムがあり、それぞれで同じ情報を持っています。これらを整合性をもって管理する必要があります。</p>
                            <h4>MDM（Master Data Management）</h4>
                            <p>マスタデータを一元管理する仕組み。データの「正」を定義し、各システムに配信します。</p>
                            <div class="info-box">
                                <div class="info-box-title">マスタ統合の効果</div>
                                <p>・名寄せによる重複顧客の排除<br>・正確な売上分析、顧客分析が可能に</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "企業内のマスタデータを一元管理する仕組みを何と呼びますか？",
                            options: ["ETL", "MDM", "EAI"],
                            correct: 1,
                            explanation: "MDMはマスタデータを一元管理する仕組みです。"
                        }
                    ]
                },
                {
                    id: "workflow",
                    title: "ワークフロー",
                    content: `
                        <div class="section">
                            <h3>ワークフローシステムとは</h3>
                            <p>申請→承認→決裁といった業務の流れを電子化・自動化するシステムです。</p>
                            <h4>ワークフローの適用例</h4>
                            <table class="comparison-table">
                                <tr><th>業務領域</th><th>ワークフロー例</th></tr>
                                <tr><td>総務・人事</td><td>休暇申請、出張申請</td></tr>
                                <tr><td>経理</td><td>経費精算、支払依頼</td></tr>
                                <tr><td>営業</td><td>見積承認、契約審査</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "ワークフローシステムの主な目的はどれですか？",
                            options: ["データ分析を高速化する", "申請・承認プロセスを電子化・自動化する", "バッチ処理を管理する"],
                            correct: 1,
                            explanation: "ワークフローは申請→承認→決裁プロセスを電子化します。"
                        }
                    ]
                },
                {
                    id: "crm-sfa",
                    title: "CRM / SFA",
                    content: `
                        <div class="section">
                            <h3>CRMとは</h3>
                            <p>CRM（Customer Relationship Management：顧客関係管理）は、顧客との関係を管理・強化するためのシステムです。</p>
                            <h3>SFAとは</h3>
                            <p>SFA（Sales Force Automation：営業支援システム）は、営業活動を効率化・可視化するシステムです。</p>
                            <h4>主なCRM/SFA製品</h4>
                            <table class="comparison-table">
                                <tr><th>製品</th><th>特徴</th><th>対象</th></tr>
                                <tr><td>Salesforce</td><td>世界シェアNo.1</td><td>中堅〜大企業</td></tr>
                                <tr><td>Microsoft Dynamics 365</td><td>Office連携</td><td>Microsoft環境の企業</td></tr>
                                <tr><td>HubSpot</td><td>MAとの統合</td><td>中小〜中堅企業</td></tr>
                            </table>
                            <div class="info-box tip">
                                <div class="info-box-title">導入効果</div>
                                <p>・営業の属人化を防ぐ<br>・顧客情報の一元管理<br>・データに基づく売上予測</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "SFA（営業支援システム）の主な機能はどれですか？",
                            options: ["会計処理の自動化", "案件管理・活動管理・売上予測", "在庫の自動発注"],
                            correct: 1,
                            explanation: "SFAは営業活動の可視化・効率化を目的としています。"
                        },
                        {
                            question: "CRMとSFAの関係として正しいものはどれですか？",
                            options: ["CRMとSFAは全く別のシステム", "SFAはCRMの一部として位置づけられることが多い", "SFAがCRMを包含する"],
                            correct: 1,
                            explanation: "SFAはCRMの一機能として位置づけられることが多いです。"
                        }
                    ]
                },
                {
                    id: "bi-analytics",
                    title: "BI / データ分析基盤",
                    content: `
                        <div class="section">
                            <h3>BIとは</h3>
                            <p>BI（Business Intelligence）は、企業に蓄積されたデータを分析・可視化し、経営判断を支援するシステムです。</p>
                            <h4>主なBIツール</h4>
                            <table class="comparison-table">
                                <tr><th>ツール</th><th>特徴</th><th>価格帯</th></tr>
                                <tr><td>Tableau</td><td>直感的操作、美しいビジュアル</td><td>高</td></tr>
                                <tr><td>Power BI</td><td>Microsoft製品連携、コスパ良好</td><td>中</td></tr>
                                <tr><td>Amazon QuickSight</td><td>AWS連携、従量課金</td><td>低〜中</td></tr>
                            </table>
                            <h4>セルフサービスBI</h4>
                            <p>IT部門に頼らず、現場のユーザーが自らデータを分析できる仕組み。</p>
                            <div class="info-box tip">
                                <div class="info-box-title">BI導入の提案ポイント</div>
                                <p>・「データはあるが活用できていない」という課題に刺さる<br>・Excel手作業からの脱却</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "BIツールの主な役割はどれですか？",
                            options: ["データベースのバックアップ", "データの可視化と経営判断の支援", "ネットワークの監視"],
                            correct: 1,
                            explanation: "BIツールはデータを分析・可視化し経営判断を支援します。"
                        },
                        {
                            question: "セルフサービスBIの特徴は何ですか？",
                            options: ["IT部門のみが使用できる", "現場ユーザーが自ら分析できる", "プログラミングが必須"],
                            correct: 1,
                            explanation: "セルフサービスBIは現場ユーザーが直感的に分析できます。"
                        }
                    ]
                },
                {
                    id: "rpa",
                    title: "RPA",
                    content: `
                        <div class="section">
                            <h3>RPAとは</h3>
                            <p>RPA（Robotic Process Automation）は、人間がPCで行う定型作業をソフトウェアロボットで自動化する技術です。</p>
                            <h4>RPAが得意な業務</h4>
                            <table class="comparison-table">
                                <tr><th>業務領域</th><th>自動化例</th></tr>
                                <tr><td>経理</td><td>請求書処理、経費精算チェック</td></tr>
                                <tr><td>人事</td><td>入退社手続き、勤怠データ集計</td></tr>
                                <tr><td>営業</td><td>顧客データ入力、レポート作成</td></tr>
                            </table>
                            <h4>主なRPAツール</h4>
                            <table class="comparison-table">
                                <tr><th>ツール</th><th>特徴</th></tr>
                                <tr><td>UiPath</td><td>世界シェアNo.1、機能豊富</td></tr>
                                <tr><td>Power Automate</td><td>Microsoft製品連携、低コスト</td></tr>
                                <tr><td>WinActor</td><td>国産、日本語サポート充実</td></tr>
                            </table>
                            <div class="info-box warning">
                                <div class="info-box-title">RPA導入の注意点</div>
                                <p>・画面レイアウト変更で動かなくなるリスク<br>・「野良ロボット」の乱立</p>
                            </div>
                            <div class="info-box tip">
                                <div class="info-box-title">提案のポイント</div>
                                <p>・人手不足解消、働き方改革の文脈で訴求<br>・まず1つの業務でスモールスタート</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "RPAが最も得意とする業務はどれですか？",
                            options: ["創造性が求められる企画業務", "定型的で繰り返しの多いPC作業", "対面での顧客対応"],
                            correct: 1,
                            explanation: "RPAは定型作業の自動化に適しています。"
                        },
                        {
                            question: "RPAの特徴として正しいものはどれですか？",
                            options: ["既存システムの改修が必須", "プログラミングが必須", "既存システムを改修せずに画面操作を自動化できる"],
                            correct: 2,
                            explanation: "RPAは画面操作を自動化するため、システム改修が不要です。"
                        }
                    ]
                }
            ]
        },
        {
            id: 4,
            title: "設計思想",
            description: "アーキテクチャ設計における判断軸とトレードオフを学びます",
            topics: [
                {
                    id: "cost-availability",
                    title: "コストと可用性のトレードオフ",
                    content: `
                        <div class="section">
                            <h3>可用性を上げるとコストが上がる</h3>
                            <p>システムの可用性（稼働率）を高めるほど、必要なリソースとコストは増加します。</p>
                            <h4>可用性レベル別の構成例</h4>
                            <table class="comparison-table">
                                <tr><th>目標稼働率</th><th>構成</th><th>適用例</th></tr>
                                <tr><td>95%</td><td>シングル構成</td><td>社内ツール</td></tr>
                                <tr><td>99.9%</td><td>ホットスタンバイ</td><td>一般的な業務システム</td></tr>
                                <tr><td>99.99%</td><td>Active-Active + DR</td><td>ECサイト、基幹系</td></tr>
                            </table>
                            <div class="info-box tip">
                                <div class="info-box-title">営業でのポイント</div>
                                <p>「このシステムが1時間止まると、御社にどれくらいの損失がありますか？」という問いかけから適切な可用性レベルを考えましょう。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "可用性とコストの関係について正しいものはどれですか？",
                            options: ["可用性を上げてもコストはほぼ変わらない", "可用性を1桁上げるとコストは数倍になる", "コストを下げると可用性も上がる"],
                            correct: 1,
                            explanation: "可用性を1桁上げるとコストは大きく増加します。"
                        }
                    ]
                },
                {
                    id: "flexibility-standardization",
                    title: "柔軟性と標準化のバランス",
                    content: `
                        <div class="section">
                            <h3>柔軟性 vs 標準化</h3>
                            <p>カスタマイズの自由度と、保守・運用のしやすさはトレードオフの関係にあります。</p>
                            <h4>「Fit to Standard」という考え方</h4>
                            <p>近年のERP導入では、パッケージの標準機能に業務を合わせる「Fit to Standard」が推奨されています。</p>
                            <div class="info-box warning">
                                <div class="info-box-title">カスタマイズの罠</div>
                                <p>・保守コストの増大<br>・バージョンアップ時の大規模改修<br>・ベンダーロックイン</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "「Fit to Standard」とはどのようなアプローチですか？",
                            options: ["パッケージを業務に合わせてカスタマイズする", "業務をパッケージの標準機能に合わせる", "スクラッチで独自開発する"],
                            correct: 1,
                            explanation: "Fit to Standardは業務をパッケージ標準に合わせるアプローチです。"
                        }
                    ]
                },
                {
                    id: "scalability",
                    title: "将来拡張性の考慮",
                    content: `
                        <div class="section">
                            <h3>なぜ将来拡張性が重要か</h3>
                            <p>ビジネスは変化します。システムもその変化に対応できる設計が必要です。</p>
                            <h4>拡張しやすい設計のポイント</h4>
                            <ul>
                                <li><strong>疎結合</strong>：コンポーネント間の依存を減らす</li>
                                <li><strong>標準技術の採用</strong>：独自技術に依存しない</li>
                                <li><strong>API設計</strong>：将来の連携を見据えたインターフェース</li>
                            </ul>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "システムの拡張性を高めるために重要な設計原則はどれですか？",
                            options: ["コンポーネント間を密結合にする", "コンポーネント間を疎結合にする", "独自プロトコルを採用する"],
                            correct: 1,
                            explanation: "疎結合にすることで拡張や修正が容易になります。"
                        }
                    ]
                },
                {
                    id: "poc-production",
                    title: "PoCから本番への移行",
                    content: `
                        <div class="section">
                            <h3>PoCとは</h3>
                            <p>PoC（Proof of Concept：概念実証）は、アイデアや技術が実現可能かを小規模に検証する取り組みです。</p>
                            <h4>PoC成功後の落とし穴</h4>
                            <div class="info-box warning">
                                <div class="info-box-title">PoCの成功 ≠ 本番でも成功</div>
                                <p>PoCで見落としがちな観点：<br>・非機能要件（性能、セキュリティ、運用）<br>・スケール（ユーザー数、データ量の増加）<br>・例外処理・障害時の対応</p>
                            </div>
                            <div class="info-box tip">
                                <div class="info-box-title">提案時のポイント</div>
                                <p>「まずPoCで効果を確認し、成功したら本番化」という進め方はリスクを抑えられます。PoC費用だけでなく、本番化に必要な追加投資も含めて説明しましょう。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "PoCで成功しても本番で問題になりやすいのはどれですか？",
                            options: ["主要機能の動作確認", "少人数での基本テスト", "非機能要件（性能・セキュリティ・運用）"],
                            correct: 2,
                            explanation: "非機能要件は本番環境で初めて課題が顕在化することが多いです。"
                        }
                    ]
                }
            ]
        }
    ]
};
