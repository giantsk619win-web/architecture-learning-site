// 業務フローの旅 - 学習コンテンツデータ
const LEARNING_DATA = {
    journey: {
        title: "データの旅",
        subtitle: "データが生まれてから価値を届けるまで"
    },
    phases: [
        {
            id: 0,
            title: "旅の準備",
            subtitle: "地図を読む力",
            description: "旅に出る前に、基本的な「地図の読み方」を学びます",
            icon: "🗺️",
            intro: "システムの世界を旅する前に、基本的な概念を押さえましょう。3層構造、クラウド、SaaSなど、この後の旅で何度も出てくる言葉たちです。",
            topics: [
                {
                    id: "3tier",
                    title: "3層アーキテクチャ",
                    content: `
                        <div class="section">
                            <h3>🎯 この章で学ぶこと</h3>
                            <p>システムの基本的な構造を理解します。この知識は、後のChapterで学ぶすべての要素の土台となります。</p>

                            <h3>3層アーキテクチャとは</h3>
                            <p>システムを<strong>プレゼンテーション層</strong>、<strong>アプリケーション層</strong>、<strong>データ層</strong>の3つに分離する設計手法です。</p>

                            <div class="diagram">
┌─────────────────────────────────────────────────────────┐
│                 ユーザー（ブラウザ/アプリ）                │
└─────────────────────────────────────────────────────────┘
                              ↓↑
┌─────────────────────────────────────────────────────────┐
│  【プレゼンテーション層】画面表示、ユーザー入力の受付      │
└─────────────────────────────────────────────────────────┘
                              ↓↑
┌─────────────────────────────────────────────────────────┐
│  【アプリケーション層】業務処理、計算、データ加工          │
└─────────────────────────────────────────────────────────┘
                              ↓↑
┌─────────────────────────────────────────────────────────┐
│  【データ層】データの保存・取得（データベース）            │
└─────────────────────────────────────────────────────────┘
                            </div>

                            <h4>なぜ3層に分けるのか？</h4>
                            <ul>
                                <li><strong>保守性</strong>：画面を変えてもロジックに影響しない</li>
                                <li><strong>スケーラビリティ</strong>：負荷が高い層だけ増強できる</li>
                                <li><strong>セキュリティ</strong>：データ層を外部から直接触らせない</li>
                            </ul>

                            <div class="info-box tip">
                                <div class="info-box-title">💡 旅の道しるべ</div>
                                <p>この3層構造は、Chapter 1で学ぶ「データの源流」から、Chapter 5の「活用」まで、すべての場面で登場します。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "3層アーキテクチャで「業務ロジック」を担当するのはどの層ですか？",
                            options: [
                                { text: "プレゼンテーション層", explanation: "プレゼンテーション層は画面表示を担当します。業務ロジックはアプリケーション層の役割です。" },
                                { text: "アプリケーション層", explanation: "正解！アプリケーション層（ビジネスロジック層）が業務処理や計算を担当します。" },
                                { text: "データ層", explanation: "データ層はデータの保存・取得を担当します。業務ロジックはアプリケーション層で実行されます。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "onpre-cloud",
                    title: "オンプレミス vs クラウド",
                    content: `
                        <div class="section">
                            <h3>インフラの2つの選択肢</h3>

                            <h4>オンプレミス</h4>
                            <p>自社でサーバーを購入・設置し、自社で管理する形態です。</p>

                            <h4>クラウド</h4>
                            <p>AWS、Azure、GCPなどのサービスをインターネット経由で利用する形態です。</p>

                            <table class="comparison-table">
                                <tr><th>観点</th><th>オンプレミス</th><th>クラウド</th></tr>
                                <tr><td>初期コスト</td><td>高い</td><td>低い</td></tr>
                                <tr><td>運用コスト</td><td>固定</td><td>従量課金</td></tr>
                                <tr><td>拡張性</td><td>時間がかかる</td><td>数分で可能</td></tr>
                                <tr><td>カスタマイズ</td><td>自由度高い</td><td>制約あり</td></tr>
                            </table>

                            <div class="info-box">
                                <div class="info-box-title">🔗 この先との繋がり</div>
                                <p>Chapter 3「貯蔵と整理」で学ぶDWHは、クラウドサービス（Snowflake、BigQuery等）で構築されることが多くなっています。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "クラウドが特に有利なケースはどれですか？",
                            options: [
                                { text: "アクセス数が大きく変動するサービス", explanation: "正解！クラウドは必要な時に必要なだけリソースを確保できるため、負荷変動が大きいシステムに最適です。" },
                                { text: "24時間一定負荷で稼働するシステム", explanation: "一定負荷のシステムではオンプレミスの方がコスト面で有利な場合があります。" },
                                { text: "極めて機密性の高いデータを扱うシステム", explanation: "機密性の高いデータはオンプレミスで完全コントロールする方が安心な場合もあります。" }
                            ],
                            correct: 0
                        }
                    ]
                },
                {
                    id: "service-models",
                    title: "SaaS / PaaS / IaaS",
                    content: `
                        <div class="section">
                            <h3>クラウドサービスの3つのモデル</h3>
                            <p>どこまでをクラウド事業者に任せるかで分類されます。</p>

                            <div class="diagram">
【自社管理の範囲】

オンプレミス    IaaS          PaaS          SaaS
┌────────┐   ┌────────┐   ┌────────┐   ┌────────┐
│アプリ   │   │アプリ   │   │アプリ   │   │████████│
├────────┤   ├────────┤   ├────────┤   ├────────┤
│ミドル   │   │ミドル   │   │████████│   │████████│
├────────┤   ├────────┤   ├────────┤   ├────────┤
│  OS    │   │  OS    │   │████████│   │████████│
├────────┤   ├────────┤   ├────────┤   ├────────┤
│サーバー │   │████████│   │████████│   │████████│
└────────┘   └────────┘   └────────┘   └────────┘
□ = 自社管理   ████ = 事業者管理
                            </div>

                            <h4>具体例</h4>
                            <ul>
                                <li><strong>IaaS</strong>：AWS EC2、Azure VM（仮想サーバーを借りる）</li>
                                <li><strong>PaaS</strong>：Heroku、Azure App Service（実行環境を借りる）</li>
                                <li><strong>SaaS</strong>：Salesforce、Microsoft 365（完成品を使う）</li>
                            </ul>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 この先との繋がり</div>
                                <p>Chapter 1で学ぶSalesforce（CRM）やChapter 4で学ぶTableau（BI）はSaaSです。データの旅の各所でSaaSが活躍します。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "Salesforceはどのサービスモデルに該当しますか？",
                            options: [
                                { text: "IaaS", explanation: "IaaSは仮想サーバーを提供するサービスです。Salesforceは完成されたアプリケーションです。" },
                                { text: "PaaS", explanation: "PaaSはアプリ実行環境を提供します。Salesforceはすぐに使えるCRMアプリケーションです。" },
                                { text: "SaaS", explanation: "正解！Salesforceはすぐにログインして使えるCRM/SFAアプリケーションとして提供されるSaaSです。" }
                            ],
                            correct: 2
                        }
                    ]
                },
                {
                    id: "scratch-package",
                    title: "スクラッチ vs パッケージ",
                    content: `
                        <div class="section">
                            <h3>システム構築の2つのアプローチ</h3>

                            <h4>スクラッチ開発</h4>
                            <p>ゼロから設計・開発。業務に100%フィットできるが、時間とコストがかかる。</p>

                            <h4>パッケージ導入</h4>
                            <p>既製品（ERP、CRM等）を導入。早いが、業務をパッケージに合わせる必要も。</p>

                            <table class="comparison-table">
                                <tr><th>観点</th><th>スクラッチ</th><th>パッケージ</th></tr>
                                <tr><td>業務適合性</td><td>100%可能</td><td>調整が必要</td></tr>
                                <tr><td>開発期間</td><td>長い</td><td>短い</td></tr>
                                <tr><td>保守</td><td>自社対応</td><td>ベンダーサポート</td></tr>
                            </table>

                            <div class="info-box">
                                <div class="info-box-title">📝 Fit & Gap分析</div>
                                <p>パッケージ導入時に、標準機能と自社業務の差異を洗い出す分析手法です。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "パッケージ導入時に標準機能と自社業務の差異を分析することを何と言いますか？",
                            options: [
                                { text: "要件定義", explanation: "要件定義はシステムに必要な機能を洗い出す工程です。" },
                                { text: "Fit & Gap分析", explanation: "正解！Fit & Gap分析は、パッケージの機能と自社業務のフィット度合いを評価する重要なプロセスです。" },
                                { text: "PoC", explanation: "PoCは概念実証のことで、技術的な実現可能性を検証します。" }
                            ],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 1,
            title: "源流",
            subtitle: "データはどこで生まれるのか",
            description: "企業活動の様々な場面でデータが生まれます。その源流を理解しましょう",
            icon: "🏭",
            intro: "データの旅は、ここから始まります。基幹系システム、CRM、IoTセンサー...企業の至る所でデータが生まれています。まずはデータの「源流」を探検しましょう。",
            topics: [
                {
                    id: "core-systems",
                    title: "基幹系システム",
                    content: `
                        <div class="section">
                            <h3>🎯 データの源流①：基幹業務</h3>
                            <p>企業の主要な業務を支えるシステム群。ここから大量の業務データが生まれます。</p>

                            <table class="comparison-table">
                                <tr><th>システム</th><th>生まれるデータ</th><th>関連部門</th></tr>
                                <tr><td>販売管理</td><td>受注、出荷、請求データ</td><td>営業、物流</td></tr>
                                <tr><td>購買管理</td><td>発注、仕入データ</td><td>購買</td></tr>
                                <tr><td>会計</td><td>仕訳、財務データ</td><td>経理</td></tr>
                                <tr><td>人事給与</td><td>社員情報、給与データ</td><td>人事</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データの旅：次のステップ</div>
                                <p>ここで生まれたデータは、Chapter 2「収集と集約」でETLによって吸い上げられ、Chapter 3のDWHへと流れていきます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "基幹系システムの特徴として正しいものはどれですか？",
                            options: [
                                { text: "停止しても代替手段で業務継続可能", explanation: "基幹系システムは止まると業務に重大な影響を与えます。" },
                                { text: "ビジネスの根幹を支え、停止すると重大な影響", explanation: "正解！基幹系システムは企業活動の根幹を支えており、停止すると事業に重大な影響を与えます。" },
                                { text: "主に分析・レポーティングに使用", explanation: "分析・レポーティングはBIツールの役割です。基幹系は業務処理を担います。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "erp",
                    title: "ERP",
                    content: `
                        <div class="section">
                            <h3>🎯 データの源流②：統合基幹システム</h3>
                            <p>ERP（Enterprise Resource Planning）は、基幹業務を統合管理するパッケージです。</p>

                            <div class="diagram">
┌─────────────────────────────────────────────────────────┐
│                    ERP（統合DB）                         │
├─────────────┬─────────────┬─────────────┬─────────────┤
│  販売管理   │  購買管理   │    会計     │   人事給与   │
└─────────────┴─────────────┴─────────────┴─────────────┘
         ↓ すべての業務データが統合DBに集約
                            </div>

                            <h4>主要ERPパッケージ</h4>
                            <table class="comparison-table">
                                <tr><th>製品</th><th>特徴</th></tr>
                                <tr><td>SAP S/4HANA</td><td>グローバルNo.1、大企業向け</td></tr>
                                <tr><td>Oracle ERP Cloud</td><td>クラウドネイティブ</td></tr>
                                <tr><td>Microsoft Dynamics 365</td><td>Microsoft製品連携</td></tr>
                            </table>

                            <div class="info-box">
                                <div class="info-box-title">🔗 データの流れ</div>
                                <p>ERPで生成されたデータは、Chapter 2でETLを通じてDWHに流れ、Chapter 4のBIで分析されます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "ERPの最大の特徴はどれですか？",
                            options: [
                                { text: "各業務システムが独立している", explanation: "逆です。ERPは業務システムを「統合」することが特徴です。" },
                                { text: "統合データベースで業務を一元管理", explanation: "正解！ERPは統合データベースで複数の業務データを一元管理します。" },
                                { text: "カスタマイズが容易", explanation: "ERPはパッケージのため、カスタマイズには制約があります。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "crm-sfa",
                    title: "CRM / SFA",
                    content: `
                        <div class="section">
                            <h3>🎯 データの源流③：顧客・営業データ</h3>

                            <h4>CRM（Customer Relationship Management）</h4>
                            <p>顧客との関係を管理・強化するシステム。顧客情報、問い合わせ履歴などが蓄積されます。</p>

                            <h4>SFA（Sales Force Automation）</h4>
                            <p>営業活動を効率化・可視化するシステム。案件情報、商談履歴が生まれます。</p>

                            <table class="comparison-table">
                                <tr><th>製品</th><th>特徴</th></tr>
                                <tr><td>Salesforce</td><td>世界シェアNo.1</td></tr>
                                <tr><td>Microsoft Dynamics 365</td><td>Office連携</td></tr>
                                <tr><td>HubSpot</td><td>MA（マーケティング自動化）との統合</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データの行き先</div>
                                <p>CRM/SFAのデータはChapter 2でETLによって収集され、Chapter 3のDWHで他データと統合。Chapter 5ではBIの分析結果がSalesforceに戻ってきます！</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "SFA（営業支援システム）の主な機能はどれですか？",
                            options: [
                                { text: "会計処理の自動化", explanation: "会計処理は会計システムやERPの役割です。" },
                                { text: "案件管理・活動管理・売上予測", explanation: "正解！SFAは営業活動の可視化・効率化を目的とし、案件管理や売上予測を行います。" },
                                { text: "在庫の自動発注", explanation: "在庫管理は基幹系システムや在庫管理システムの役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "workflow",
                    title: "ワークフロー",
                    content: `
                        <div class="section">
                            <h3>🎯 データの源流④：申請・承認データ</h3>
                            <p>申請→承認→決裁という業務の流れを電子化するシステムです。</p>

                            <div class="diagram">
┌────────┐    ┌────────┐    ┌────────┐    ┌────────┐
│  申請   │ → │ 一次承認 │ → │ 二次承認 │ → │  決裁   │
│ (担当者) │    │ (課長)  │    │ (部長)  │    │ (役員)  │
└────────┘    └────────┘    └────────┘    └────────┘
    ↓           ↓           ↓           ↓
              すべて履歴データとして蓄積
                            </div>

                            <h4>生まれるデータの例</h4>
                            <table class="comparison-table">
                                <tr><th>業務</th><th>データ</th></tr>
                                <tr><td>経費精算</td><td>申請内容、承認履歴、金額</td></tr>
                                <tr><td>休暇申請</td><td>申請日、期間、承認状況</td></tr>
                                <tr><td>契約審査</td><td>契約内容、審査コメント</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "ワークフローシステムの主な目的はどれですか？",
                            options: [
                                { text: "データ分析を高速化する", explanation: "データ分析はBIツールの役割です。" },
                                { text: "申請・承認プロセスを電子化・自動化する", explanation: "正解！ワークフローは申請→承認→決裁のプロセスを電子化します。" },
                                { text: "バッチ処理を管理する", explanation: "バッチ処理の管理はジョブ管理ツールの役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "iot-sensors",
                    title: "IoT・センサーデータ",
                    content: `
                        <div class="section">
                            <h3>🎯 データの源流⑤：モノからのデータ</h3>
                            <p>工場の機械、物流の車両、店舗のセンサーなど、「モノ」から大量のデータが生まれています。</p>

                            <div class="diagram">
┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐
│ 工場機械 │  │ 配送車両 │  │ 店舗カメラ│  │ 環境センサ│
└────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘
     │           │           │           │
     └───────────┴─────┬─────┴───────────┘
                       ▼
              ┌─────────────────┐
              │ IoTプラットフォーム │
              │（AWS IoT等）      │
              └─────────────────┘
                            </div>

                            <h4>IoTデータの特徴</h4>
                            <ul>
                                <li><strong>大量</strong>：秒単位で発生、膨大なデータ量</li>
                                <li><strong>リアルタイム</strong>：即時処理が求められるケースも</li>
                                <li><strong>時系列</strong>：時間軸での分析が重要</li>
                            </ul>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データの行き先</div>
                                <p>IoTデータはChapter 2の「メッセージキュー」でリアルタイム処理され、「データレイク」に蓄積されます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "IoTデータの特徴として正しいものはどれですか？",
                            options: [
                                { text: "データ量が少なく管理が容易", explanation: "IoTは大量のデータが発生するのが特徴です。" },
                                { text: "大量・リアルタイム・時系列が特徴", explanation: "正解！IoTデータは大量に、リアルタイムで、時系列で発生するのが特徴です。" },
                                { text: "月次でまとめて収集する", explanation: "IoTデータはリアルタイムまたは高頻度で収集されます。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "web-logs",
                    title: "Webアクセスログ",
                    content: `
                        <div class="section">
                            <h3>🎯 データの源流⑥：デジタル行動データ</h3>
                            <p>ECサイトやWebサービスでは、ユーザーの行動がすべてログとして記録されています。</p>

                            <h4>収集されるデータの例</h4>
                            <table class="comparison-table">
                                <tr><th>データ種別</th><th>内容</th><th>活用例</th></tr>
                                <tr><td>アクセスログ</td><td>閲覧ページ、滞在時間</td><td>UI改善</td></tr>
                                <tr><td>クリックログ</td><td>クリック箇所、順序</td><td>導線最適化</td></tr>
                                <tr><td>コンバージョン</td><td>購入、申込</td><td>効果測定</td></tr>
                            </table>

                            <div class="diagram">
┌─────────────────────────────────────────────────────────┐
│                   Webサイト/アプリ                       │
│  ユーザー行動 → Google Analytics / Adobe Analytics     │
│              → カスタムログ収集基盤                     │
└─────────────────────────────────────────────────────────┘
                       ↓
              Chapter 2「収集」へ
                            </div>

                            <div class="info-box">
                                <div class="info-box-title">🔗 データの行き先</div>
                                <p>WebログはChapter 2でETLまたはストリーミング処理され、Chapter 3のDWHに格納。Chapter 4のBIでマーケティング分析に活用されます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "Webアクセスログの活用例として適切なものはどれですか？",
                            options: [
                                { text: "給与計算の自動化", explanation: "給与計算は人事システムの役割です。" },
                                { text: "ユーザー行動分析とUI改善", explanation: "正解！アクセスログを分析することで、ユーザー行動を理解しUI/UX改善に活かせます。" },
                                { text: "在庫の自動発注", explanation: "在庫管理は在庫管理システムの役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 2,
            title: "収集と集約",
            subtitle: "データを集める仕組み",
            description: "散らばったデータを集めて、次のステージに送る「配送システム」を学びます",
            icon: "🚚",
            intro: "Chapter 1で見た「源流」のデータは、そのままでは活用できません。ETL、API、メッセージキューなど、データを集めて届ける仕組みを学びましょう。",
            topics: [
                {
                    id: "etl",
                    title: "ETL",
                    content: `
                        <div class="section">
                            <h3>🎯 データ収集の主役：ETL</h3>
                            <p>ETL（Extract, Transform, Load）は、複数のデータソースからデータを抽出し、変換・加工して、DWH等に格納する処理です。</p>

                            <div class="diagram">
┌─────────┐  ┌─────────┐  ┌─────────┐
│  ERP    │  │  CRM    │  │ Webログ │
└────┬────┘  └────┬────┘  └────┬────┘
     │           │           │
     └───────────┼───────────┘
                 ▼
        ┌─────────────────┐
        │    Extract      │ ← データを抽出
        ├─────────────────┤
        │   Transform     │ ← 変換・クレンジング
        ├─────────────────┤
        │     Load        │ ← DWHに格納
        └────────┬────────┘
                 ▼
        ┌─────────────────┐
        │      DWH        │ → Chapter 3へ
        └─────────────────┘
                            </div>

                            <h4>代表的なETLツール</h4>
                            <table class="comparison-table">
                                <tr><th>ツール</th><th>特徴</th></tr>
                                <tr><td>Informatica</td><td>エンタープライズ向け、機能豊富</td></tr>
                                <tr><td>Talend</td><td>オープンソースベース</td></tr>
                                <tr><td>AWS Glue</td><td>AWSネイティブ、サーバーレス</td></tr>
                                <tr><td>Azure Data Factory</td><td>Azure環境向け</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データの流れの中心</div>
                                <p>ETLは「源流」と「貯蔵」をつなぐ重要な役割。Chapter 1のシステムからChapter 3のDWHへ、データの橋渡しをします。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "ETLの「T」は何を意味しますか？",
                            options: [
                                { text: "Transfer（転送）", explanation: "Transferではありません。TはTransform（変換）を意味します。" },
                                { text: "Transform（変換）", explanation: "正解！ETLはExtract（抽出）、Transform（変換）、Load（格納）の略です。" },
                                { text: "Time（時間）", explanation: "Timeではありません。TはTransform（変換）を意味します。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "eai",
                    title: "EAI",
                    content: `
                        <div class="section">
                            <h3>🎯 リアルタイム連携：EAI</h3>
                            <p>EAI（Enterprise Application Integration）は、企業内の複数システムをリアルタイムで連携させる仕組みです。</p>

                            <h4>ETLとEAIの違い</h4>
                            <table class="comparison-table">
                                <tr><th>観点</th><th>ETL</th><th>EAI</th></tr>
                                <tr><td>目的</td><td>分析用データ統合</td><td>業務システム連携</td></tr>
                                <tr><td>タイミング</td><td>バッチ（定期実行）</td><td>リアルタイム</td></tr>
                                <tr><td>データの流れ</td><td>一方向</td><td>双方向</td></tr>
                            </table>

                            <div class="diagram">
    ┌─────────┐       ┌─────────┐       ┌─────────┐
    │   ERP   │ ←───→ │   EAI   │ ←───→ │   CRM   │
    └─────────┘       │  ハブ   │       └─────────┘
                      └────┬────┘
                           ↕
                      ┌─────────┐
                      │ 在庫管理 │
                      └─────────┘
                            </div>

                            <h4>代表的なEAI製品</h4>
                            <ul>
                                <li>MuleSoft（Salesforce傘下）</li>
                                <li>IBM App Connect</li>
                                <li>ASTERIA Warp（国産）</li>
                            </ul>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "EAIの特徴として正しいものはどれですか？",
                            options: [
                                { text: "バッチ処理で夜間にデータを移動", explanation: "バッチ処理はETLの特徴です。EAIはリアルタイム連携が特徴です。" },
                                { text: "リアルタイムでシステム間を双方向連携", explanation: "正解！EAIはリアルタイムで複数システムを双方向に連携させます。" },
                                { text: "主にBI向けのデータ統合", explanation: "BI向けのデータ統合はETLの役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "api",
                    title: "API連携",
                    content: `
                        <div class="section">
                            <h3>🎯 軽量な連携：API</h3>
                            <p>API（Application Programming Interface）は、システム間でデータや機能をやり取りする「窓口」です。</p>

                            <h4>REST APIの基本</h4>
                            <table class="comparison-table">
                                <tr><th>HTTPメソッド</th><th>操作</th><th>例</th></tr>
                                <tr><td>GET</td><td>取得</td><td>顧客一覧を取得</td></tr>
                                <tr><td>POST</td><td>作成</td><td>新規顧客を登録</td></tr>
                                <tr><td>PUT</td><td>更新</td><td>顧客情報を更新</td></tr>
                                <tr><td>DELETE</td><td>削除</td><td>顧客を削除</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 APIの活用場面</div>
                                <p>Chapter 5で学ぶSalesforce連携やServiceNow連携でも、APIが重要な役割を果たします。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "REST APIで新しいデータを作成する際に使用するHTTPメソッドはどれですか？",
                            options: [
                                { text: "GET", explanation: "GETはデータの取得に使用します。" },
                                { text: "POST", explanation: "正解！POSTメソッドは新しいリソースを作成する際に使用します。" },
                                { text: "DELETE", explanation: "DELETEはデータの削除に使用します。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "batch",
                    title: "バッチ処理",
                    content: `
                        <div class="section">
                            <h3>🎯 まとめて処理：バッチ</h3>
                            <p>一定量のデータをまとめて処理する方式。ETLもバッチ処理の一種です。</p>

                            <h4>典型的なバッチ処理</h4>
                            <table class="comparison-table">
                                <tr><th>業務</th><th>内容</th><th>タイミング</th></tr>
                                <tr><td>売上集計</td><td>日次データを集計</td><td>毎晩</td></tr>
                                <tr><td>給与計算</td><td>全社員分を一括計算</td><td>月次</td></tr>
                                <tr><td>請求書発行</td><td>当月分をまとめて作成</td><td>月次</td></tr>
                            </table>

                            <div class="info-box warning">
                                <div class="info-box-title">⚠️ 設計のポイント</div>
                                <p>・バッチウィンドウ（処理可能時間）内に終わるか<br>・失敗時のリラン（再実行）設計<br>・オンライン処理との排他制御</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "バッチ処理の特徴として正しいものはどれですか？",
                            options: [
                                { text: "ユーザーの操作にリアルタイムで応答", explanation: "リアルタイム応答はオンライン処理の特徴です。" },
                                { text: "大量のデータをまとめて処理", explanation: "正解！バッチ処理は大量のデータをまとめて処理する方式です。" },
                                { text: "24時間常に稼働している必要がある", explanation: "バッチ処理は通常、夜間などの特定時間に実行されます。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "data-lake",
                    title: "データレイク",
                    content: `
                        <div class="section">
                            <h3>🎯 生データの貯蔵庫：データレイク</h3>
                            <p>構造化データも非構造化データも、加工せずにそのまま貯める「湖」です。</p>

                            <div class="diagram">
         様々な形式のデータ
    ┌─────────────────────────────────┐
    │ CSV  JSON  画像  動画  ログ  ... │
    └────────────┬────────────────────┘
                 ↓
    ┌─────────────────────────────────┐
    │        データレイク              │
    │  （S3, Azure Data Lake等）       │
    │    そのままの形式で保存          │
    └────────────┬────────────────────┘
                 ↓ 必要に応じて加工
    ┌─────────────────────────────────┐
    │      DWH / データマート          │
    └─────────────────────────────────┘
                            </div>

                            <h4>DWHとの違い</h4>
                            <table class="comparison-table">
                                <tr><th>観点</th><th>データレイク</th><th>DWH</th></tr>
                                <tr><td>データ形式</td><td>生データそのまま</td><td>構造化済み</td></tr>
                                <tr><td>用途</td><td>将来の分析用に蓄積</td><td>即時の分析・レポート</td></tr>
                                <tr><td>コスト</td><td>低い</td><td>高い</td></tr>
                            </table>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "データレイクの特徴として正しいものはどれですか？",
                            options: [
                                { text: "構造化データのみを扱う", explanation: "データレイクは非構造化データも扱えます。" },
                                { text: "データを加工せずそのまま保存", explanation: "正解！データレイクは様々な形式のデータを生のまま保存します。" },
                                { text: "リアルタイム分析に特化", explanation: "リアルタイム分析はストリーミング処理の役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "message-queue",
                    title: "メッセージキュー",
                    content: `
                        <div class="section">
                            <h3>🎯 リアルタイムデータの配送：メッセージキュー</h3>
                            <p>システム間でメッセージを非同期でやり取りする仕組みです。IoTデータやイベント処理で活躍します。</p>

                            <div class="diagram">
    ┌─────────┐     ┌─────────────────┐     ┌─────────┐
    │ Producer │ → │  Message Queue   │ → │ Consumer │
    │（送信側）│     │ ・メッセージを保持 │     │（受信側）│
    │         │     │ ・順序を保証     │     │         │
    └─────────┘     └─────────────────┘     └─────────┘
                            </div>

                            <h4>代表的なサービス</h4>
                            <table class="comparison-table">
                                <tr><th>サービス</th><th>特徴</th></tr>
                                <tr><td>Apache Kafka</td><td>大規模ストリーミング、高スループット</td></tr>
                                <tr><td>Amazon SQS</td><td>AWSマネージド、シンプル</td></tr>
                                <tr><td>Azure Event Hubs</td><td>Azure環境向け、IoT対応</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 IoTデータの受け皿</div>
                                <p>Chapter 1で学んだIoTセンサーからの大量データは、Kafkaなどで受け取り、リアルタイム処理されます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "メッセージキューの特徴として正しいものはどれですか？",
                            options: [
                                { text: "同期処理で即座に応答を返す", explanation: "メッセージキューは非同期処理が特徴です。" },
                                { text: "非同期でメッセージを受け渡し", explanation: "正解！メッセージキューは非同期でシステム間のメッセージを受け渡します。" },
                                { text: "バッチ処理専用", explanation: "メッセージキューはリアルタイム処理にも使われます。" }
                            ],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 3,
            title: "貯蔵と整理",
            subtitle: "データウェアハウスの世界",
            description: "集めたデータを整理して保管する「倉庫」を学びます",
            icon: "🏛️",
            intro: "Chapter 2で集めたデータは、ここで整理・保管されます。DWH、データマート、マスタデータ管理など、データを「使える状態」にする仕組みを学びましょう。",
            topics: [
                {
                    id: "dwh",
                    title: "DWH（データウェアハウス）",
                    content: `
                        <div class="section">
                            <h3>🎯 分析用データの倉庫：DWH</h3>
                            <p>DWH（Data Warehouse）は、分析用にデータを整理して蓄積する「倉庫」です。</p>

                            <div class="diagram">
    Chapter 2「収集」から
           ↓
┌─────────────────────────────────────────────────────────┐
│                    DWH（データウェアハウス）              │
│  ┌─────────────────────────────────────────────────┐   │
│  │           統合・クレンジング済みデータ            │   │
│  │   ・名寄せ、重複排除                            │   │
│  │   ・履歴データの保持                            │   │
│  │   ・分析しやすい形式に構造化                     │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
           ↓
    Chapter 4「可視化」へ
                            </div>

                            <h4>主要なDWH製品</h4>
                            <table class="comparison-table">
                                <tr><th>製品</th><th>特徴</th></tr>
                                <tr><td>Snowflake</td><td>クラウドネイティブ、マルチクラウド対応</td></tr>
                                <tr><td>Google BigQuery</td><td>サーバーレス、大規模データに強い</td></tr>
                                <tr><td>Amazon Redshift</td><td>AWSエコシステムとの連携</td></tr>
                                <tr><td>Azure Synapse</td><td>Microsoft環境との親和性</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データの旅の中継点</div>
                                <p>DWHは「収集」と「可視化」をつなぐ重要な中継点。ここでデータが「分析可能な状態」に整えられます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "DWHの主な目的はどれですか？",
                            options: [
                                { text: "業務処理（トランザクション）を高速に実行", explanation: "業務処理は基幹系システムの役割です。" },
                                { text: "分析用にデータを整理・蓄積", explanation: "正解！DWHは分析用にデータを整理して蓄積する「倉庫」です。" },
                                { text: "リアルタイムでシステム間を連携", explanation: "リアルタイム連携はEAIの役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "data-mart",
                    title: "データマート",
                    content: `
                        <div class="section">
                            <h3>🎯 部門別の小さな倉庫：データマート</h3>
                            <p>DWHから特定の部門や用途向けに切り出した、小規模なデータの集まりです。</p>

                            <div class="diagram">
┌─────────────────────────────────────────────────────────┐
│                     DWH（全社データ）                    │
└────────────────────────┬────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        ↓                ↓                ↓
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│ 営業データ   │  │ 財務データ   │  │ 人事データ   │
│   マート    │  │   マート    │  │   マート    │
└─────────────┘  └─────────────┘  └─────────────┘
        ↓                ↓                ↓
   営業部門が        経理部門が       人事部門が
   直接分析          直接分析         直接分析
                            </div>

                            <h4>データマートのメリット</h4>
                            <ul>
                                <li>部門のニーズに最適化された構造</li>
                                <li>DWH全体へのアクセス権限を与えなくて済む</li>
                                <li>クエリが高速（データ量が小さい）</li>
                            </ul>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "データマートの特徴として正しいものはどれですか？",
                            options: [
                                { text: "全社の全データを格納", explanation: "全社データはDWHの役割です。データマートは部門向けに切り出したものです。" },
                                { text: "特定部門向けにDWHから切り出したデータ", explanation: "正解！データマートはDWHから特定部門や用途向けに切り出した小規模なデータです。" },
                                { text: "生データをそのまま保存", explanation: "生データの保存はデータレイクの役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "mdm",
                    title: "マスタデータ管理（MDM）",
                    content: `
                        <div class="section">
                            <h3>🎯 データの「正」を定義：MDM</h3>
                            <p>MDM（Master Data Management）は、顧客マスタ、商品マスタなどの「正」を一元管理する仕組みです。</p>

                            <div class="diagram">
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│    ERP     │  │    CRM     │  │   EC サイト  │
│ 顧客ID:001 │  │ 顧客ID:A01 │  │ 顧客ID:C-1 │
└──────┬──────┘  └──────┬──────┘  └──────┬──────┘
       │               │               │
       └───────────────┼───────────────┘
                       ↓
              ┌─────────────────┐
              │    MDM基盤      │
              │  名寄せ・統合    │
              │  「正」を定義    │
              └─────────────────┘
                       ↓
              統合顧客ID: CUST-00001
                            </div>

                            <h4>MDMがないとどうなる？</h4>
                            <ul>
                                <li>同じ顧客が別々のIDで管理され、正確な分析ができない</li>
                                <li>システムごとに「真実」が異なり、混乱が生じる</li>
                                <li>DMの送付先が重複するなどの実害が発生</li>
                            </ul>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 DWHとの関係</div>
                                <p>MDMで統一されたマスタを使うことで、DWHでの分析精度が大幅に向上します。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "MDM（マスタデータ管理）の主な目的はどれですか？",
                            options: [
                                { text: "データの暗号化", explanation: "暗号化はセキュリティの領域です。" },
                                { text: "マスタデータの一元管理と「正」の定義", explanation: "正解！MDMは企業内のマスタデータを一元管理し、データの「正」を定義します。" },
                                { text: "バッチ処理のスケジュール管理", explanation: "スケジュール管理はジョブ管理ツールの役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "data-modeling",
                    title: "データモデリング",
                    content: `
                        <div class="section">
                            <h3>🎯 分析しやすい形に設計：データモデリング</h3>
                            <p>DWHのデータをどう構造化するかを設計する技法です。</p>

                            <h4>スタースキーマ</h4>
                            <p>中心に「ファクトテーブル（事実）」、周りに「ディメンションテーブル（軸）」を配置する設計です。</p>

                            <div class="diagram">
              ┌─────────────┐
              │  日付DIM    │
              └──────┬──────┘
                     │
┌─────────────┐     │     ┌─────────────┐
│  商品DIM    │─────┼─────│  店舗DIM    │
└─────────────┘     │     └─────────────┘
                    │
              ┌─────┴─────┐
              │  売上FACT  │
              │ ・金額     │
              │ ・数量     │
              └───────────┘
                    │
              ┌─────────────┐
              │  顧客DIM    │
              └─────────────┘
                            </div>

                            <h4>なぜスタースキーマ？</h4>
                            <ul>
                                <li>直感的で理解しやすい</li>
                                <li>BIツールとの相性が良い</li>
                                <li>クエリがシンプルで高速</li>
                            </ul>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "スタースキーマの中心にあるテーブルは何ですか？",
                            options: [
                                { text: "ディメンションテーブル", explanation: "ディメンションは周りに配置される「軸」のテーブルです。" },
                                { text: "ファクトテーブル", explanation: "正解！ファクトテーブル（事実テーブル）が中心に配置され、売上などの数値データを持ちます。" },
                                { text: "マスタテーブル", explanation: "マスタテーブルという概念はスタースキーマでは使われません。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "web-ap-db",
                    title: "Web/AP/DBサーバ",
                    content: `
                        <div class="section">
                            <h3>🎯 データを支えるインフラ</h3>
                            <p>データの保管・処理を支える3つのサーバの役割を理解しましょう。</p>

                            <div class="diagram">
ユーザー
   │
   ▼
┌──────────────────┐
│   Webサーバ       │  Apache, Nginx
│   (HTTP処理)      │  静的コンテンツ配信
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│   APサーバ        │  Tomcat, WebLogic
│   (業務処理)      │  ビジネスロジック実行
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│   DBサーバ        │  Oracle, PostgreSQL
│   (データ管理)    │  データの永続化
└──────────────────┘
                            </div>

                            <div class="info-box">
                                <div class="info-box-title">🔗 DWHとの関係</div>
                                <p>DWHもDBサーバの一種ですが、分析に特化した設計になっています。業務用DBとは異なる最適化がされています。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "ビジネスロジック（業務処理）を実行するのはどのサーバですか？",
                            options: [
                                { text: "Webサーバ", explanation: "Webサーバは主にHTTPリクエストの受付と静的コンテンツの配信を担当します。" },
                                { text: "APサーバ", explanation: "正解！APサーバ（アプリケーションサーバ）がビジネスロジックを実行します。" },
                                { text: "DBサーバ", explanation: "DBサーバはデータの保存・取得を担当します。" }
                            ],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 4,
            title: "可視化と洞察",
            subtitle: "データから価値を引き出す",
            description: "貯蔵されたデータを「宝の地図」として読み解きます",
            icon: "📊",
            intro: "Chapter 3で整理されたデータを、いよいよ「見える化」します。BIツール、ダッシュボード、KPIなど、データを経営判断に活かす方法を学びましょう。",
            topics: [
                {
                    id: "bi-analytics",
                    title: "BI / データ分析基盤",
                    content: `
                        <div class="section">
                            <h3>🎯 データを可視化：BI</h3>
                            <p>BI（Business Intelligence）は、データを分析・可視化し、経営判断を支援するツールです。</p>

                            <div class="diagram">
    Chapter 3「DWH」から
           ↓
┌─────────────────────────────────────────────────────────┐
│                    BIツール                             │
│  ┌─────────────────────────────────────────────────┐   │
│  │  📈 グラフ  📊 表  🗺️ マップ  ⚡ KPI        │   │
│  │          ダッシュボードで一覧表示               │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
           ↓
    経営者・現場が意思決定に活用
                            </div>

                            <h4>主要なBIツール</h4>
                            <table class="comparison-table">
                                <tr><th>ツール</th><th>特徴</th></tr>
                                <tr><td>Tableau</td><td>直感的操作、美しいビジュアル</td></tr>
                                <tr><td>Power BI</td><td>Microsoft連携、コスパ良好</td></tr>
                                <tr><td>Looker</td><td>Google Cloud連携、データモデリング重視</td></tr>
                                <tr><td>Amazon QuickSight</td><td>AWS連携、従量課金</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データの旅のゴール</div>
                                <p>BIはデータの旅の「ゴール」の一つ。しかし、Chapter 5で学ぶように、分析結果を業務に「還元」することで、さらに価値が生まれます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "BIツールの主な役割はどれですか？",
                            options: [
                                { text: "データベースのバックアップ", explanation: "バックアップは運用管理の領域です。" },
                                { text: "データの可視化と経営判断の支援", explanation: "正解！BIツールはデータを分析・可視化し、経営判断を支援します。" },
                                { text: "システム間のデータ連携", explanation: "データ連携はETLやEAIの役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "dashboard-design",
                    title: "ダッシュボード設計",
                    content: `
                        <div class="section">
                            <h3>🎯 効果的な可視化：ダッシュボード</h3>
                            <p>重要な指標を一画面で俯瞰できるダッシュボードの設計原則を学びます。</p>

                            <div class="diagram">
┌─────────────────────────────────────────────────────────┐
│  📊 経営ダッシュボード                                   │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
│  │ 売上推移     │ │ 顧客数推移   │ │ 利益率      │       │
│  │ 📈 折線     │ │ 📈 折線     │ │  ⚡ 45%    │       │
│  └─────────────┘ └─────────────┘ └─────────────┘       │
│  ┌─────────────────────────────┐ ┌─────────────┐       │
│  │ 地域別売上ヒートマップ      │ │ 商品別TOP10 │       │
│  │ 🗺️                         │ │ 棒グラフ    │       │
│  └─────────────────────────────┘ └─────────────┘       │
└─────────────────────────────────────────────────────────┘
                            </div>

                            <h4>ダッシュボード設計の原則</h4>
                            <ul>
                                <li><strong>目的を明確に</strong>：誰が、何の判断に使うか</li>
                                <li><strong>情報の優先順位</strong>：重要KPIを目立つ位置に</li>
                                <li><strong>シンプルに</strong>：1画面に詰め込みすぎない</li>
                                <li><strong>アクションにつなげる</strong>：見て終わりではなく、次の行動を促す</li>
                            </ul>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "ダッシュボード設計で最も重要なことは何ですか？",
                            options: [
                                { text: "できるだけ多くのグラフを配置", explanation: "情報の詰め込みすぎは逆効果です。" },
                                { text: "目的と利用者を明確にする", explanation: "正解！誰が何の判断に使うかを明確にすることが、効果的なダッシュボード設計の出発点です。" },
                                { text: "派手なアニメーションを追加", explanation: "見た目の派手さより、情報の伝わりやすさが重要です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "kpi-design",
                    title: "KPI設計",
                    content: `
                        <div class="section">
                            <h3>🎯 測るべき指標：KPI</h3>
                            <p>KPI（Key Performance Indicator：重要業績評価指標）は、目標達成度を測る数値です。</p>

                            <h4>良いKPIの条件（SMART）</h4>
                            <table class="comparison-table">
                                <tr><th>要素</th><th>意味</th><th>例</th></tr>
                                <tr><td>Specific</td><td>具体的</td><td>「売上」ではなく「新規顧客売上」</td></tr>
                                <tr><td>Measurable</td><td>測定可能</td><td>数値で表現できる</td></tr>
                                <tr><td>Achievable</td><td>達成可能</td><td>現実的な目標</td></tr>
                                <tr><td>Relevant</td><td>関連性</td><td>事業目標と連動</td></tr>
                                <tr><td>Time-bound</td><td>期限付き</td><td>月次、四半期など</td></tr>
                            </table>

                            <h4>KPIツリーの例</h4>
                            <div class="diagram">
              売上（KGI）
                  │
        ┌────────┼────────┐
        ↓        ↓        ↓
    顧客数   × 購入頻度  × 客単価
     (KPI)    (KPI)      (KPI)
                            </div>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 BIとの関係</div>
                                <p>設計したKPIをBIダッシュボードで可視化し、日々モニタリングすることで、早期の問題発見と対策が可能になります。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "KPIの条件「SMART」の「M」は何を意味しますか？",
                            options: [
                                { text: "Minimal（最小限）", explanation: "SMARTの「M」はMinimalではありません。" },
                                { text: "Measurable（測定可能）", explanation: "正解！Measurableは「数値で測定できること」を意味します。曖昧な指標ではKPIとして機能しません。" },
                                { text: "Maximum（最大）", explanation: "SMARTの「M」はMaximumではありません。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "self-service-bi",
                    title: "セルフサービスBI",
                    content: `
                        <div class="section">
                            <h3>🎯 現場が自ら分析：セルフサービスBI</h3>
                            <p>IT部門に頼らず、現場のユーザーが自らデータを分析できる仕組みです。</p>

                            <h4>従来型 vs セルフサービスBI</h4>
                            <table class="comparison-table">
                                <tr><th>観点</th><th>従来型</th><th>セルフサービス</th></tr>
                                <tr><td>レポート作成</td><td>IT部門が作成</td><td>現場が自分で</td></tr>
                                <tr><td>リードタイム</td><td>数日〜数週間</td><td>数分〜数時間</td></tr>
                                <tr><td>柔軟性</td><td>固定レポート</td><td>自由に探索</td></tr>
                            </table>

                            <div class="info-box warning">
                                <div class="info-box-title">⚠️ 注意点</div>
                                <p>・データガバナンス（誰が何を見て良いか）の設計が必要<br>・教育・トレーニングのコスト<br>・「同じ数字が違って見える」問題（計算定義の統一）</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "セルフサービスBIの特徴は何ですか？",
                            options: [
                                { text: "IT部門のみが使用できる", explanation: "逆です。セルフサービスBIは現場ユーザーが自ら分析できることが特徴です。" },
                                { text: "現場ユーザーが自ら分析できる", explanation: "正解！セルフサービスBIはIT部門に頼らず、現場が直接データを分析できます。" },
                                { text: "プログラミングが必須", explanation: "セルフサービスBIはノーコード/ローコードで操作できるのが特徴です。" }
                            ],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 5,
            title: "活用と還元",
            subtitle: "業務システムへの組み込み",
            description: "分析結果を業務に「還元」して価値を生みます",
            icon: "🎯",
            intro: "データの旅の最終章。分析結果を見るだけでなく、Salesforce、ServiceNow、RPAなどを通じて業務に「還元」することで、真の価値が生まれます。",
            topics: [
                {
                    id: "salesforce-integration",
                    title: "Salesforceへの組み込み",
                    content: `
                        <div class="section">
                            <h3>🎯 CRMへのデータ還元</h3>
                            <p>分析結果をSalesforceに戻し、営業活動に直接活かします。</p>

                            <div class="diagram">
┌─────────────────────────────────────────────────────────┐
│                    データの循環                          │
│                                                         │
│   Salesforce  →  ETL  →  DWH  →  BI分析               │
│       ↑                              │                  │
│       │         分析結果を還元        │                  │
│       └──────────────────────────────┘                  │
└─────────────────────────────────────────────────────────┘
                            </div>

                            <h4>Salesforceへの還元例</h4>
                            <table class="comparison-table">
                                <tr><th>還元データ</th><th>活用シーン</th></tr>
                                <tr><td>顧客スコア</td><td>優先アプローチ先の判断</td></tr>
                                <tr><td>解約リスク</td><td>フォローアップの優先度付け</td></tr>
                                <tr><td>クロスセル提案</td><td>営業担当への推奨商品表示</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データの循環</div>
                                <p>Chapter 1で始まったデータの旅が、ここで「循環」します。還元されたデータが新たな活動を生み、また新しいデータが生まれます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "Salesforceへのデータ還元の目的は何ですか？",
                            options: [
                                { text: "データを保存するため", explanation: "保存はDWHの役割です。還元は活用のためです。" },
                                { text: "分析結果を営業活動に直接活かすため", explanation: "正解！分析結果をSalesforceに戻すことで、営業担当が日常業務の中で活用できます。" },
                                { text: "データをバックアップするため", explanation: "バックアップは運用管理の領域です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "servicenow-integration",
                    title: "ServiceNowへの組み込み",
                    content: `
                        <div class="section">
                            <h3>🎯 ITSMへのデータ還元</h3>
                            <p>ServiceNow（IT Service Management）にデータを連携し、運用改善に活かします。</p>

                            <h4>ServiceNowとは</h4>
                            <p>ITサービス管理（インシデント管理、変更管理、問題管理など）を行うクラウドプラットフォームです。</p>

                            <h4>ServiceNowへの還元例</h4>
                            <table class="comparison-table">
                                <tr><th>還元データ</th><th>活用シーン</th></tr>
                                <tr><td>障害予兆</td><td>予防保守チケットの自動起票</td></tr>
                                <tr><td>パフォーマンス分析</td><td>改善施策の優先度付け</td></tr>
                                <tr><td>コスト分析</td><td>IT投資の最適化</td></tr>
                            </table>

                            <div class="info-box">
                                <div class="info-box-title">📝 ServiceNowの特徴</div>
                                <p>ワークフロー機能が強力で、分析結果に基づいた自動アクション（チケット起票、通知など）を設定できます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "ServiceNowの主な用途はどれですか？",
                            options: [
                                { text: "営業活動の管理", explanation: "営業活動管理はSalesforce/SFAの役割です。" },
                                { text: "ITサービス管理（ITSM）", explanation: "正解！ServiceNowはITサービス管理（インシデント管理、変更管理など）を行うプラットフォームです。" },
                                { text: "会計処理", explanation: "会計処理は会計システムやERPの役割です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "rpa",
                    title: "RPA",
                    content: `
                        <div class="section">
                            <h3>🎯 自動化による業務効率化：RPA</h3>
                            <p>RPA（Robotic Process Automation）は、人間のPC操作をソフトウェアロボットで自動化する技術です。</p>

                            <h4>RPAが得意な業務</h4>
                            <table class="comparison-table">
                                <tr><th>業務</th><th>自動化例</th></tr>
                                <tr><td>経理</td><td>請求書処理、経費精算チェック</td></tr>
                                <tr><td>人事</td><td>入退社手続き、勤怠データ集計</td></tr>
                                <tr><td>営業</td><td>顧客データ入力、レポート作成</td></tr>
                            </table>

                            <h4>主なRPAツール</h4>
                            <ul>
                                <li><strong>UiPath</strong>：世界シェアNo.1、機能豊富</li>
                                <li><strong>Power Automate</strong>：Microsoft製品連携</li>
                                <li><strong>WinActor</strong>：国産、日本語サポート充実</li>
                            </ul>

                            <div class="info-box warning">
                                <div class="info-box-title">⚠️ 注意点</div>
                                <p>・画面レイアウト変更で動かなくなるリスク<br>・「野良ロボット」の乱立に注意</p>
                            </div>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データ活用との関係</div>
                                <p>BIで発見した「異常値」をRPAが自動検知し、担当者に通知するといった連携が可能です。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "RPAが最も得意とする業務はどれですか？",
                            options: [
                                { text: "創造性が求められる企画業務", explanation: "創造的な業務はRPAには向いていません。" },
                                { text: "定型的で繰り返しの多いPC作業", explanation: "正解！RPAは定型的で繰り返しの多い作業の自動化に最適です。" },
                                { text: "対面での顧客対応", explanation: "対面対応はRPAでは自動化できません。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "alerts",
                    title: "アラート・通知",
                    content: `
                        <div class="section">
                            <h3>🎯 異常を即座に検知：アラート</h3>
                            <p>設定した閾値を超えた時に自動で通知する仕組みです。「見に行く」から「知らせてくれる」へ。</p>

                            <div class="diagram">
┌─────────────────────────────────────────────────────────┐
│                    アラートの流れ                        │
│                                                         │
│   DWH/BI  →  閾値監視  →  異常検知  →  通知            │
│                                     │                   │
│                        ┌────────────┴───────────┐       │
│                        ↓            ↓           ↓       │
│                     メール       Slack       Teams      │
└─────────────────────────────────────────────────────────┘
                            </div>

                            <h4>アラート設定の例</h4>
                            <table class="comparison-table">
                                <tr><th>監視対象</th><th>閾値</th><th>通知先</th></tr>
                                <tr><td>売上</td><td>前日比-20%</td><td>営業部長</td></tr>
                                <tr><td>在庫</td><td>安全在庫以下</td><td>物流担当</td></tr>
                                <tr><td>解約率</td><td>月間5%超過</td><td>CS部門</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 アクションへつなげる</div>
                                <p>アラートは「気づき」を提供するだけでなく、ServiceNowでの自動チケット起票や、RPAでの自動対応につなげることで真価を発揮します。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "アラート機能の主な目的は何ですか？",
                            options: [
                                { text: "データを保存する", explanation: "データ保存はDWHの役割です。" },
                                { text: "異常を自動検知して通知する", explanation: "正解！アラートは閾値を超えた時に自動で通知し、迅速な対応を可能にします。" },
                                { text: "レポートを作成する", explanation: "レポート作成はBIの機能です。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "recommendation",
                    title: "レコメンデーション",
                    content: `
                        <div class="section">
                            <h3>🎯 AIによる提案：レコメンデーション</h3>
                            <p>機械学習を活用して、次のアクションを自動で提案する仕組みです。</p>

                            <h4>レコメンデーションの適用例</h4>
                            <table class="comparison-table">
                                <tr><th>場面</th><th>レコメンド内容</th></tr>
                                <tr><td>営業</td><td>次にアプローチすべき顧客</td></tr>
                                <tr><td>EC</td><td>この商品を買った人はこれも買っています</td></tr>
                                <tr><td>CS</td><td>解約しそうな顧客への介入提案</td></tr>
                            </table>

                            <div class="diagram">
┌─────────────────────────────────────────────────────────┐
│                 レコメンデーションの流れ                  │
│                                                         │
│   過去データ  →  機械学習モデル  →  スコアリング        │
│                                     │                   │
│                                     ▼                   │
│                             Salesforce/業務システムへ    │
│                             レコメンド情報を還元         │
└─────────────────────────────────────────────────────────┘
                            </div>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データの旅の集大成</div>
                                <p>レコメンデーションは、Chapter 1-4で蓄積・分析されたデータの「集大成」。データが自ら「次のアクション」を提案してくれます。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "レコメンデーションの特徴として正しいものはどれですか？",
                            options: [
                                { text: "過去のルールに基づいて固定の提案をする", explanation: "固定ルールではなく、機械学習でデータに基づいた提案をします。" },
                                { text: "機械学習でデータに基づいた提案をする", explanation: "正解！レコメンデーションは機械学習を活用して、データに基づいた最適な提案を自動で行います。" },
                                { text: "手動で提案内容を設定する", explanation: "レコメンデーションは自動でデータから学習して提案します。" }
                            ],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 6,
            title: "設計思想",
            subtitle: "より良い旅路をデザインする",
            description: "旅全体を俯瞰し、最適な設計判断を学びます",
            icon: "💡",
            intro: "データの旅を終えた今、全体を俯瞰してみましょう。コスト、可用性、セキュリティ、ガバナンス...より良い旅路をデザインするための設計思想を学びます。",
            topics: [
                {
                    id: "cost-availability",
                    title: "コストと可用性",
                    content: `
                        <div class="section">
                            <h3>🎯 トレードオフの理解</h3>
                            <p>システムの可用性を高めるほど、コストは増加します。適切なバランスを見極めることが重要です。</p>

                            <h4>可用性レベル別の構成</h4>
                            <table class="comparison-table">
                                <tr><th>稼働率</th><th>年間停止</th><th>構成例</th></tr>
                                <tr><td>99%</td><td>約3.65日</td><td>シングル構成</td></tr>
                                <tr><td>99.9%</td><td>約8.76時間</td><td>ホットスタンバイ</td></tr>
                                <tr><td>99.99%</td><td>約52分</td><td>Active-Active + DR</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">💡 判断のポイント</div>
                                <p>「このシステムが1時間止まると、どれくらいの損失がありますか？」という問いかけから適切なレベルを考えましょう。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "可用性とコストの関係について正しいものはどれですか？",
                            options: [
                                { text: "可用性を上げてもコストはほぼ変わらない", explanation: "可用性を上げるにはリソースが必要で、コストは増加します。" },
                                { text: "可用性を1桁上げるとコストは数倍になる", explanation: "正解！可用性を99%から99.9%、99.99%と上げるごとに、コストは大幅に増加します。" },
                                { text: "コストを下げると可用性も上がる", explanation: "逆です。可用性を上げるにはコストがかかります。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "flexibility-standardization",
                    title: "柔軟性と標準化",
                    content: `
                        <div class="section">
                            <h3>🎯 カスタマイズ vs 標準</h3>
                            <p>柔軟なカスタマイズと、保守しやすい標準化はトレードオフの関係にあります。</p>

                            <h4>「Fit to Standard」の考え方</h4>
                            <p>ERPなどのパッケージ導入では、業務をパッケージ標準に合わせる「Fit to Standard」が推奨されています。</p>

                            <h4>カスタマイズのリスク</h4>
                            <ul>
                                <li>保守コストの増大</li>
                                <li>バージョンアップ時の大規模改修</li>
                                <li>ベンダーロックイン</li>
                            </ul>

                            <div class="info-box">
                                <div class="info-box-title">🔗 データの旅との関係</div>
                                <p>DWHやBIも同様です。標準的なデータモデル（スタースキーマ等）に従うことで、将来の拡張や他ツールとの連携が容易になります。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "「Fit to Standard」とはどのようなアプローチですか？",
                            options: [
                                { text: "パッケージを業務に合わせてカスタマイズ", explanation: "これは逆のアプローチです。" },
                                { text: "業務をパッケージの標準機能に合わせる", explanation: "正解！Fit to Standardは業務をパッケージ標準に合わせることで、保守性を高めるアプローチです。" },
                                { text: "スクラッチで独自開発する", explanation: "スクラッチ開発はFit to Standardとは異なるアプローチです。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "security-operations",
                    title: "セキュリティと運用",
                    content: `
                        <div class="section">
                            <h3>🎯 データを守る・システムを維持する</h3>

                            <h4>セキュリティの多層防御</h4>
                            <ul>
                                <li><strong>ネットワーク分離</strong>：DMZでWebサーバを隔離</li>
                                <li><strong>アクセス制御</strong>：認証・認可の徹底</li>
                                <li><strong>暗号化</strong>：通信（TLS）とデータ（保存時）</li>
                            </ul>

                            <h4>運用の3本柱</h4>
                            <table class="comparison-table">
                                <tr><th>要素</th><th>内容</th></tr>
                                <tr><td>監視</td><td>CPU、メモリ、ディスク、HTTP応答</td></tr>
                                <tr><td>バックアップ</td><td>フル、差分、増分バックアップ</td></tr>
                                <tr><td>障害対応</td><td>RTO/RPOに基づく復旧計画</td></tr>
                            </table>

                            <div class="info-box warning">
                                <div class="info-box-title">⚠️ ゼロトラストの考え方</div>
                                <p>「社内ネットワークだから安全」という前提を捨て、すべてのアクセスを検証する設計が求められています。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "障害発生からシステム復旧までの目標時間を表す指標は何ですか？",
                            options: [
                                { text: "RPO", explanation: "RPOは「どの時点まで復旧できるか」を表す指標です。" },
                                { text: "RTO", explanation: "正解！RTO（Recovery Time Objective）は復旧までの目標時間を表します。" },
                                { text: "SLA", explanation: "SLAはサービス品質全般の保証内容を定めたものです。" }
                            ],
                            correct: 1
                        }
                    ]
                },
                {
                    id: "data-governance",
                    title: "データガバナンス",
                    content: `
                        <div class="section">
                            <h3>🎯 データを正しく管理する</h3>
                            <p>データガバナンスは、データの品質、セキュリティ、利用ルールを組織的に管理する取り組みです。</p>

                            <h4>データガバナンスの要素</h4>
                            <table class="comparison-table">
                                <tr><th>要素</th><th>内容</th></tr>
                                <tr><td>データ品質</td><td>正確性、完全性、一貫性の維持</td></tr>
                                <tr><td>データセキュリティ</td><td>アクセス制御、暗号化</td></tr>
                                <tr><td>データプライバシー</td><td>個人情報保護、GDPR対応</td></tr>
                                <tr><td>データカタログ</td><td>どこにどんなデータがあるか</td></tr>
                            </table>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 全Chapterに関わる横断テーマ</div>
                                <p>データガバナンスはChapter 1の「源流」からChapter 5の「活用」まで、すべてのフェーズに関わる横断的なテーマです。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "データガバナンスに含まれない要素はどれですか？",
                            options: [
                                { text: "データ品質の管理", explanation: "データ品質はガバナンスの重要な要素です。" },
                                { text: "データのアクセス制御", explanation: "アクセス制御もガバナンスの要素です。" },
                                { text: "プログラミング言語の選定", explanation: "正解！プログラミング言語の選定は技術選定の領域で、データガバナンスには含まれません。" }
                            ],
                            correct: 2
                        }
                    ]
                },
                {
                    id: "poc-production",
                    title: "PoCから本番へ",
                    content: `
                        <div class="section">
                            <h3>🎯 実証から実装へ</h3>
                            <p>PoC（Proof of Concept：概念実証）は成功しても、本番化には別の課題があります。</p>

                            <h4>PoCで見落としがちな観点</h4>
                            <ul>
                                <li><strong>非機能要件</strong>：性能、セキュリティ、運用</li>
                                <li><strong>スケール</strong>：ユーザー数、データ量の増加</li>
                                <li><strong>例外処理</strong>：エラー時の対応</li>
                            </ul>

                            <div class="info-box warning">
                                <div class="info-box-title">⚠️ PoCの成功 ≠ 本番の成功</div>
                                <p>「PoCで動いた！」と喜んでも、本番環境では全く別の問題が発生することが多いです。本番化に必要な追加投資も含めて計画しましょう。</p>
                            </div>

                            <div class="info-box tip">
                                <div class="info-box-title">🔗 データの旅でも同じ</div>
                                <p>DWH構築やBI導入でも、小規模なPoCから始めて、段階的に本番展開するアプローチが有効です。</p>
                            </div>
                        </div>
                    `,
                    quiz: [
                        {
                            question: "PoCで成功しても本番で問題になりやすいのはどれですか？",
                            options: [
                                { text: "主要機能の動作確認", explanation: "主要機能はPoCで確認できます。" },
                                { text: "少人数での基本テスト", explanation: "少人数テストはPoCで実施できます。" },
                                { text: "非機能要件（性能・セキュリティ・運用）", explanation: "正解！非機能要件は本番規模で初めて顕在化することが多いです。" }
                            ],
                            correct: 2
                        }
                    ]
                }
            ]
        }
    ],
    appendix: [
        {
            id: "aws-basics",
            title: "AWS基礎",
            content: `
                <div class="section">
                    <h3>📚 付録：AWSの基礎知識</h3>
                    <p>Amazon Web Services。世界最大のクラウドプラットフォームです。</p>

                    <h4>主要サービス</h4>
                    <table class="comparison-table">
                        <tr><th>サービス</th><th>用途</th></tr>
                        <tr><td>EC2</td><td>仮想サーバー</td></tr>
                        <tr><td>S3</td><td>オブジェクトストレージ</td></tr>
                        <tr><td>RDS</td><td>マネージドDB</td></tr>
                        <tr><td>Lambda</td><td>サーバーレス関数</td></tr>
                        <tr><td>Redshift</td><td>DWH</td></tr>
                        <tr><td>Glue</td><td>ETL</td></tr>
                    </table>
                </div>
            `
        },
        {
            id: "azure-basics",
            title: "Azure基礎",
            content: `
                <div class="section">
                    <h3>📚 付録：Azureの基礎知識</h3>
                    <p>Microsoft Azure。Microsoft製品との親和性が高いクラウドです。</p>

                    <h4>AWSとの対応</h4>
                    <table class="comparison-table">
                        <tr><th>用途</th><th>AWS</th><th>Azure</th></tr>
                        <tr><td>仮想サーバー</td><td>EC2</td><td>Virtual Machines</td></tr>
                        <tr><td>ストレージ</td><td>S3</td><td>Blob Storage</td></tr>
                        <tr><td>マネージドDB</td><td>RDS</td><td>Azure SQL Database</td></tr>
                        <tr><td>サーバーレス</td><td>Lambda</td><td>Azure Functions</td></tr>
                        <tr><td>DWH</td><td>Redshift</td><td>Azure Synapse</td></tr>
                    </table>
                </div>
            `
        }
    ]
};
