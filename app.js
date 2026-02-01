// アプリケーションのメインロジック

class LearningApp {
    constructor() {
        this.currentView = 'home';
        this.currentPhase = null;
        this.currentTopic = null;
        this.progress = this.loadProgress();
        this.mascotMessages = [
            "がんばってるね！🎉",
            "その調子！💪",
            "すごい進歩だよ！✨",
            "一歩ずつ前進！🚀",
            "知識が増えてきた！📚",
            "いい感じ！👍",
            "休憩も大事だよ！☕",
            "君ならできる！🌟"
        ];
        this.init();
    }

    init() {
        this.renderHome();
        this.initMascot();
    }

    // マスコットの初期化
    initMascot() {
        const mascot = document.getElementById('mascot');
        if (mascot) {
            mascot.addEventListener('click', () => this.mascotSpeak());
        }
    }

    // マスコットが話す
    mascotSpeak() {
        const mascot = document.getElementById('mascot');
        const message = this.mascotMessages[Math.floor(Math.random() * this.mascotMessages.length)];

        // 既存の吹き出しを削除
        const existingBubble = document.querySelector('.speech-bubble');
        if (existingBubble) existingBubble.remove();

        // 吹き出しを作成
        const bubble = document.createElement('div');
        bubble.className = 'speech-bubble';
        bubble.textContent = message;
        bubble.style.cssText = `
            position: fixed;
            bottom: 6rem;
            right: 2rem;
            background: white;
            padding: 0.8rem 1.2rem;
            border-radius: 16px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            font-size: 0.9rem;
            animation: fadeIn 0.3s ease;
            z-index: 101;
        `;
        document.body.appendChild(bubble);

        mascot.style.transform = 'scale(1.2) rotate(10deg)';
        setTimeout(() => {
            mascot.style.transform = '';
        }, 300);

        // 3秒後に吹き出しを消す
        setTimeout(() => {
            bubble.style.opacity = '0';
            bubble.style.transition = 'opacity 0.3s';
            setTimeout(() => bubble.remove(), 300);
        }, 3000);
    }

    // 進捗の読み込み
    loadProgress() {
        const saved = localStorage.getItem('architecture-learning-progress');
        return saved ? JSON.parse(saved) : {};
    }

    // 進捗の保存
    saveProgress() {
        localStorage.setItem('architecture-learning-progress', JSON.stringify(this.progress));
    }

    // トピック完了をマーク
    markTopicComplete(phaseId, topicId) {
        const key = `${phaseId}-${topicId}`;
        this.progress[key] = true;
        this.saveProgress();
    }

    // トピックが完了しているか確認
    isTopicComplete(phaseId, topicId) {
        const key = `${phaseId}-${topicId}`;
        return this.progress[key] === true;
    }

    // フェーズの進捗率を計算
    getPhaseProgress(phaseId) {
        const phase = LEARNING_DATA.phases.find(p => p.id === phaseId);
        if (!phase) return 0;
        const total = phase.topics.length;
        const completed = phase.topics.filter(t => this.isTopicComplete(phaseId, t.id)).length;
        return Math.round((completed / total) * 100);
    }

    // 全体の進捗率を計算
    getTotalProgress() {
        let total = 0;
        let completed = 0;
        LEARNING_DATA.phases.forEach(phase => {
            total += phase.topics.length;
            completed += phase.topics.filter(t => this.isTopicComplete(phase.id, t.id)).length;
        });
        return Math.round((completed / total) * 100);
    }

    // パンくずリストを更新
    updateBreadcrumb(items) {
        const breadcrumb = document.getElementById('breadcrumb');
        if (items.length === 0) {
            breadcrumb.innerHTML = '';
            return;
        }

        const html = items.map((item, index) => {
            if (index === items.length - 1) {
                return `<span style="color: #fff;">${item.text}</span>`;
            }
            return `<a href="#" onclick="app.${item.action}(); return false;">${item.text}</a><span> / </span>`;
        }).join('');

        breadcrumb.innerHTML = html;
    }

    // 紙吹雪アニメーション
    showConfetti() {
        const colors = ['#667eea', '#764ba2', '#4caf50', '#ff9800', '#e91e63', '#ffd700'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}vw;
                top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                z-index: 1000;
                pointer-events: none;
            `;
            document.body.appendChild(confetti);

            const animation = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: 2000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            animation.onfinish = () => confetti.remove();
        }
    }

    // ホーム画面を表示
    renderHome() {
        this.currentView = 'home';
        this.currentPhase = null;
        this.currentTopic = null;
        this.updateBreadcrumb([]);

        const totalProgress = this.getTotalProgress();

        // 励ましメッセージ
        let encouragement = '';
        if (totalProgress === 0) {
            encouragement = '🎯 さあ、学習をはじめよう！';
        } else if (totalProgress < 30) {
            encouragement = '🌱 いいスタートだね！';
        } else if (totalProgress < 60) {
            encouragement = '🔥 半分近くまできた！';
        } else if (totalProgress < 100) {
            encouragement = '🚀 ゴールが見えてきた！';
        } else {
            encouragement = '🎉 すべて完了！おめでとう！';
        }

        let html = `
            <div class="progress-overview fade-in">
                <div>
                    <span class="progress-text">全体の進捗</span>
                    <div style="font-size: 0.85rem; color: #888; margin-top: 0.3rem;">${encouragement}</div>
                </div>
                <span class="progress-percentage">${totalProgress}%</span>
            </div>
            <div class="phase-grid">
        `;

        const phaseEmojis = ['🌟', '🔧', '☁️', '🏢', '💡'];

        LEARNING_DATA.phases.forEach((phase, index) => {
            const progress = this.getPhaseProgress(phase.id);
            const isComplete = progress === 100;
            const topicTags = phase.topics.slice(0, 4).map(t => {
                const done = this.isTopicComplete(phase.id, t.id);
                return `<span class="topic-tag">${done ? '✓ ' : ''}${t.title}</span>`;
            }).join('');
            const moreCount = phase.topics.length - 4;
            const moreTag = moreCount > 0 ? `<span class="topic-tag">+${moreCount}more</span>` : '';

            html += `
                <div class="phase-card phase-${phase.id} fade-in" onclick="app.showPhase(${phase.id})" style="animation-delay: ${index * 0.1}s">
                    <h2>
                        <span class="phase-number">${phaseEmojis[phase.id]} Phase ${phase.id}</span>
                        ${phase.title}
                        ${isComplete ? '<span style="margin-left: auto;">🏆</span>' : ''}
                    </h2>
                    <p>${phase.description}</p>
                    <div class="phase-topics">
                        ${topicTags}
                        ${moreTag}
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        document.getElementById('app').innerHTML = html;
    }

    // フェーズ詳細画面を表示
    showPhase(phaseId) {
        this.currentView = 'phase';
        this.currentPhase = phaseId;
        this.currentTopic = null;

        const phase = LEARNING_DATA.phases.find(p => p.id === phaseId);
        if (!phase) return;

        this.updateBreadcrumb([
            { text: '🏠 ホーム', action: 'renderHome' },
            { text: `Phase ${phase.id}: ${phase.title}`, action: null }
        ]);

        const progress = this.getPhaseProgress(phaseId);
        const completedCount = phase.topics.filter(t => this.isTopicComplete(phaseId, t.id)).length;

        let html = `
            <div class="progress-overview fade-in">
                <div>
                    <span class="progress-text">Phase ${phase.id} の進捗</span>
                    <div style="font-size: 0.85rem; color: #888; margin-top: 0.3rem;">
                        ${completedCount} / ${phase.topics.length} トピック完了
                    </div>
                </div>
                <span class="progress-percentage">${progress}%</span>
            </div>
            <div class="topic-list">
        `;

        phase.topics.forEach((topic, index) => {
            const isComplete = this.isTopicComplete(phaseId, topic.id);
            const statusIcon = isComplete
                ? '<span class="status-icon completed">✓</span>'
                : '<span class="status-icon incomplete">' + (index + 1) + '</span>';

            html += `
                <div class="topic-card fade-in phase-${phaseId}" onclick="app.showTopic(${phaseId}, '${topic.id}')" style="animation-delay: ${index * 0.05}s">
                    <h3>${isComplete ? '✅ ' : '📖 '}${topic.title}</h3>
                    <div class="topic-status">
                        ${statusIcon}
                    </div>
                </div>
            `;
        });

        html += `
            </div>
            <div class="navigation-buttons fade-in">
                <button class="btn btn-secondary" onclick="app.renderHome()">← ホームに戻る</button>
            </div>
        `;

        document.getElementById('app').innerHTML = html;
    }

    // トピック詳細画面を表示
    showTopic(phaseId, topicId) {
        this.currentView = 'topic';
        this.currentPhase = phaseId;
        this.currentTopic = topicId;

        const phase = LEARNING_DATA.phases.find(p => p.id === phaseId);
        if (!phase) return;

        const topic = phase.topics.find(t => t.id === topicId);
        if (!topic) return;

        const topicIndex = phase.topics.findIndex(t => t.id === topicId);

        this.updateBreadcrumb([
            { text: '🏠 ホーム', action: 'renderHome' },
            { text: `Phase ${phase.id}`, action: `showPhase(${phaseId})` },
            { text: topic.title, action: null }
        ]);

        let quizHtml = '';
        if (topic.quiz && topic.quiz.length > 0) {
            quizHtml = `
                <div class="quiz-section">
                    <h3>確認クイズ</h3>
                    ${topic.quiz.map((q, qIndex) => `
                        <div class="quiz-question" id="quiz-${qIndex}">
                            <p>Q${qIndex + 1}. ${q.question}</p>
                            <div class="quiz-options">
                                ${q.options.map((opt, optIndex) => `
                                    <div class="quiz-option" onclick="app.checkAnswer(${qIndex}, ${optIndex}, ${q.correct})">
                                        ${opt}
                                    </div>
                                `).join('')}
                            </div>
                            <div class="quiz-feedback" id="feedback-${qIndex}">
                                <p>${q.explanation}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        // 前後のトピックを取得
        const prevTopic = topicIndex > 0 ? phase.topics[topicIndex - 1] : null;
        const nextTopic = topicIndex < phase.topics.length - 1 ? phase.topics[topicIndex + 1] : null;
        const isComplete = this.isTopicComplete(phaseId, topicId);

        let navButtons = '<div class="navigation-buttons fade-in">';
        if (prevTopic) {
            navButtons += `<button class="btn btn-secondary" onclick="app.showTopic(${phaseId}, '${prevTopic.id}')">← 前へ</button>`;
        } else {
            navButtons += `<button class="btn btn-secondary" onclick="app.showPhase(${phaseId})">← 一覧へ</button>`;
        }

        if (isComplete) {
            navButtons += `<span class="badge-earned">学習済み</span>`;
        } else {
            navButtons += `<button class="btn btn-complete" onclick="app.completeTopic(${phaseId}, '${topicId}')">学習完了！</button>`;
        }

        if (nextTopic) {
            navButtons += `<button class="btn" onclick="app.showTopic(${phaseId}, '${nextTopic.id}')">次へ →</button>`;
        } else {
            navButtons += `<button class="btn" onclick="app.showPhase(${phaseId})">Phase完了 🎉</button>`;
        }
        navButtons += '</div>';

        const html = `
            <div class="learning-content phase-${phaseId} fade-in">
                <h2>${topic.title}</h2>
                ${topic.content}
                ${quizHtml}
                ${navButtons}
            </div>
        `;

        document.getElementById('app').innerHTML = html;
        window.scrollTo(0, 0);
    }

    // クイズの回答をチェック
    checkAnswer(questionIndex, selectedIndex, correctIndex) {
        const quizElement = document.getElementById(`quiz-${questionIndex}`);
        const options = quizElement.querySelectorAll('.quiz-option');
        const feedback = document.getElementById(`feedback-${questionIndex}`);

        // すべてのオプションの状態をリセット
        options.forEach((opt, index) => {
            opt.classList.remove('selected', 'correct', 'incorrect');
            opt.style.pointerEvents = 'none'; // 再クリック防止
            if (index === correctIndex) {
                opt.classList.add('correct');
            } else if (index === selectedIndex && index !== correctIndex) {
                opt.classList.add('incorrect');
            }
        });

        // フィードバックを表示
        feedback.classList.add('show');
        if (selectedIndex === correctIndex) {
            feedback.classList.remove('incorrect');
            feedback.classList.add('correct');
        } else {
            feedback.classList.remove('correct');
            feedback.classList.add('incorrect');
        }
    }

    // トピックを完了としてマーク
    completeTopic(phaseId, topicId) {
        const wasPhaseComplete = this.getPhaseProgress(phaseId) === 100;

        this.markTopicComplete(phaseId, topicId);

        const phase = LEARNING_DATA.phases.find(p => p.id === phaseId);
        const topicIndex = phase.topics.findIndex(t => t.id === topicId);
        const isPhaseNowComplete = this.getPhaseProgress(phaseId) === 100;

        // フェーズ完了時は紙吹雪
        if (!wasPhaseComplete && isPhaseNowComplete) {
            this.showConfetti();
            this.mascotMessages.push(`Phase ${phaseId} 完了おめでとう！🎊`);
        }

        // マスコットが反応
        const mascot = document.getElementById('mascot');
        mascot.textContent = '🎉';
        mascot.style.transform = 'scale(1.3)';
        setTimeout(() => {
            mascot.textContent = '🦉';
            mascot.style.transform = '';
        }, 1000);

        if (topicIndex < phase.topics.length - 1) {
            // 次のトピックへ
            const nextTopic = phase.topics[topicIndex + 1];
            this.showTopic(phaseId, nextTopic.id);
        } else {
            // Phase一覧に戻る
            if (isPhaseNowComplete) {
                setTimeout(() => this.showPhase(phaseId), 500);
            } else {
                this.showPhase(phaseId);
            }
        }
    }

    // 進捗をリセット
    resetProgress() {
        if (confirm('学習進捗をすべてリセットしますか？')) {
            this.progress = {};
            this.saveProgress();
            this.renderHome();
        }
    }
}

// アプリケーションの初期化
const app = new LearningApp();
