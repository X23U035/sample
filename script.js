// ===================================
// 1. DOM要素の取得
// ===================================
// 各画面の要素を取得し、名前をつけて管理しやすくする
const screens = {
    home: document.getElementById('home-screen'),             // ホーム画面
    cardMenu: document.getElementById('card-menu-screen'), // ★ 追加 ★
    deckList: document.getElementById('deck-list-screen'),   // デッキ一覧画面
    deckEdit: document.getElementById('deck-edit-screen'),   // デッキ編集画面
    cardList: document.getElementById('card-list-screen'),   // カード一覧/強化画面
    dungeonSelect: document.getElementById('dungeon-select-screen'), // ダンジョン選択画面
    battle: document.getElementById('battle-screen'),       // バトル画面
    result: document.getElementById('result-screen')        // リザルト画面
};
// デッキ一覧画面のデッキ表示エリア
const deckListContainerEl = document.getElementById('deck-list-container');
// デッキ編集画面のタイトル表示要素
const deckEditTitleEl = document.getElementById('deck-edit-title');
// デッキ編集画面のデッキ名入力欄
const deckNameInputEl = document.getElementById('deck-name-input');
// デッキ編集画面のアバター選択ドロップダウン
const avatarSelectEl = document.getElementById('avatar-select');
// ダンジョン突入時のデッキ選択モーダル
const dungeonDeckSelectModal = document.getElementById('dungeon-deck-select-modal');
// デッキ選択モーダル内のデッキリスト表示エリア
const dungeonDeckListEl = document.getElementById('dungeon-deck-list');
// ダンジョン選択画面のダンジョンリスト表示エリア
const dungeonListEl = document.getElementById('dungeon-list');
// --- バトル画面の要素 ---
// トップバー
const floorIndicatorEl = document.getElementById('battle-floor-indicator'); // ★ ID変更 (旧 floor-indicator)
const settingsBtnEl = document.getElementById('battle-settings-btn');
const settingsMenuEl = document.getElementById('battle-settings-menu');
const surrenderBtnEl = document.getElementById('battle-surrender-btn');
// 敵エリア
const enemyInfoAreaEl = document.getElementById('battle-enemy-area'); // ★ ID変更 (旧 enemy-info)
const enemyNameEl = document.getElementById('enemy-name');
const enemyHpEl = document.getElementById('enemy-hp');
const enemyHpBarEl = document.getElementById('enemy-hp-bar'); // ★ HPバー本体を追加
const enemyEffectsEl = document.getElementById('enemy-effects');
// プレイヤーエリア
const playerInfoAreaEl = document.getElementById('battle-player-area'); 
const playerHpTextEl = document.getElementById('player-hp-text'); // ★ ID変更 (旧 playerHpEl)
const playerHpBarEl = document.getElementById('player-hp-bar'); 
const playerManaTextEl = document.getElementById('player-mana-text'); // ★ ID変更 (旧 playerManaEl)
const playerManaBarEl = document.getElementById('player-mana-bar'); // ★ マナバー本体を追加 ★
const playerEffectsEl = document.getElementById('player-effects');
// 中央・下部
const playerHandEl = document.getElementById('player-hand');
const deckCountEl = document.getElementById('deck-count');
const graveyardCountEl = document.getElementById('graveyard-count');
const endTurnButton = document.getElementById('end-turn-button');
const logArea = document.getElementById('log-area');
// 必殺技ゲージ
const specialSkillGaugeEl = document.getElementById('special-skill-gauge');
const specialSkillChargeTextEl = document.getElementById('special-skill-charge-text');
const specialSkillButton = document.getElementById('special-skill-button'); // ★ ID変更

// リザルト画面のタイトル表示要素
const resultTitleEl = document.getElementById('result-title');
// リザルト画面の報酬表示エリア
const resultRewardsEl = document.getElementById('result-rewards');
// カード一覧画面の所持アイテム表示エリア
const userItemListEl = document.getElementById('user-item-list');
// カード一覧画面の所持カード表示エリア
const userCardListEl = document.getElementById('user-card-list');
// カード強化モーダル
const enhanceModal = document.getElementById('enhance-modal');
// 強化モーダルのカード名表示要素
const enhanceCardNameEl = document.getElementById('enhance-card-name');
// 強化モーダルの現在レベル表示要素
const currentLevelEl = document.getElementById('current-level');
// 強化モーダルの強化実行ボタン (letで再代入可能に)
let enhanceButton = document.getElementById('enhance-button');
// 強化モーダルのキャンセルボタン
const enhanceCancelButton = document.getElementById('enhance-cancel-button');
// デッキ編集画面の所持カード表示エリア
const deckCardCollectionEl = document.getElementById('deck-card-collection');
// デッキ編集画面の現在のデッキ表示エリア
const currentDeckEl = document.getElementById('current-deck');
// デッキ編集画面のデッキ枚数表示要素
const deckCardCountEl = document.getElementById('deck-card-count');
// カード詳細表示モーダル
const cardDetailModal = document.getElementById('card-detail-modal');
// 詳細モーダルのカード名
const detailCardNameEl = document.getElementById('detail-card-name');
// 詳細モーダルのカードレベル
const detailCardLevelEl = document.getElementById('detail-card-level');
// 詳細モーダルのカード説明文
const detailCardDescEl = document.getElementById('detail-card-desc');
// 詳細モーダルのスキル1表示ボックス
const detailSkill1Box = document.getElementById('detail-skill-1');
// 詳細モーダルのスキル1の名前
const detailSkill1NameEl = document.getElementById('detail-skill-1-name');
// 詳細モーダルのスキル1のコスト
const detailSkill1CostEl = document.getElementById('detail-skill-1-cost');
// 詳細モーダルのスキル1の属性
const detailSkill1ElementEl = document.getElementById('detail-skill-1-element');
// 詳細モーダルのスキル1の説明文
const detailSkill1DescEl = document.getElementById('detail-skill-1-desc');
// 詳細モーダルのスキル2表示ボックス
const detailSkill2Box = document.getElementById('detail-skill-2');
// 詳細モーダルのスキル2の名前
const detailSkill2NameEl = document.getElementById('detail-skill-2-name');
// 詳細モーダルのスキル2のコスト
const detailSkill2CostEl = document.getElementById('detail-skill-2-cost');
// 詳細モーダルのスキル2の属性
const detailSkill2ElementEl = document.getElementById('detail-skill-2-element');
// 詳細モーダルのスキル2の説明文
const detailSkill2DescEl = document.getElementById('detail-skill-2-desc');
// 必殺技確認モーダル
const specialSkillConfirmModal = document.getElementById('special-skill-confirm-modal');
// 必殺技確認モーダルのテキスト
const specialSkillConfirmText = document.getElementById('special-skill-confirm-text');
// 必殺技確認モーダルの「はい」ボタン
const specialSkillConfirmYes = document.getElementById('special-skill-confirm-yes');
// 必殺技確認モーダルの「いいえ」ボタン
const specialSkillConfirmNo = document.getElementById('special-skill-confirm-no');
// デッキ詳細表示モーダル
const deckDetailModal = document.getElementById('deck-detail-modal');
// デッキ詳細モーダルのデッキ名
const detailDeckNameEl = document.getElementById('detail-deck-name');
// デッキ詳細モーダルのアバター情報
const detailDeckAvatarInfoEl = document.getElementById('detail-deck-avatar-info');
// デッキ詳細モーダルのカード枚数
const detailDeckCardCountEl = document.getElementById('detail-deck-card-count');
// デッキ詳細モーダルのカードリスト
const detailDeckCardListEl = document.getElementById('detail-deck-card-list');
// デッキ編集画面のアバター表示エリア
const avatarDisplayArea = document.getElementById('avatar-display-area');
// アバター詳細表示モーダル
const avatarDetailModal = document.getElementById('avatar-detail-modal');
// アバター詳細モーダルの名前
const detailAvatarNameEl = document.getElementById('detail-avatar-name');
// アバター詳細モーダルの説明文
const detailAvatarDescEl = document.getElementById('detail-avatar-desc');
// アバター詳細モーダルのステータス
const detailAvatarStatsEl = document.getElementById('detail-avatar-stats');
// アバター詳細モーダルの必殺技表示エリア
const detailAvatarSkillBoxEl = document.getElementById('detail-avatar-skill-box');
// 墓地選択モーダル
const graveyardModal = document.getElementById('graveyard-modal');
// 墓地選択モーダルのタイトル
const graveyardModalTitle = document.getElementById('graveyard-modal-title');
// 墓地選択モーダルのカードリスト表示エリア
const graveyardCardListEl = document.getElementById('graveyard-card-list');
// 墓地選択モーダルの決定ボタン
const graveyardConfirmBtn = document.getElementById('graveyard-confirm-btn');
// 墓地選択モーダルのキャンセルボタン
let graveyardCancelBtn = document.getElementById('graveyard-cancel-btn');
// ★★★ 追加 ★★★
const viewGraveyardBtn = document.getElementById('view-graveyard-btn');
const graveyardActionButtons = document.getElementById('graveyard-action-buttons'); // 確認ボタンのspan
// --- 新しいモーダル ---
const surrenderConfirmModal = document.getElementById('surrender-confirm-modal');
const surrenderConfirmYes = document.getElementById('surrender-confirm-yes');
const surrenderConfirmNo = document.getElementById('surrender-confirm-no');

const effectDetailModal = document.getElementById('effect-detail-modal');
const effectDetailName = document.getElementById('effect-detail-name');
const effectDetailDesc = document.getElementById('effect-detail-desc');
const effectDetailDuration = document.getElementById('effect-detail-duration');
const effectDetailCloseBtn = document.getElementById('effect-detail-close-btn');
// 手札破棄選択モーダル
const discardModal = document.getElementById('discard-modal');
// 手札破棄選択モーダルのタイトル
const discardModalTitle = document.getElementById('discard-modal-title');
// 手札破棄選択モーダルのカードリスト表示エリア
const discardCardListEl = document.getElementById('discard-card-list');
// 手札破棄選択モーダルの決定ボタン
const discardConfirmBtn = document.getElementById('discard-confirm-btn');
// 手札破棄選択モーダルのキャンセルボタン
const discardCancelBtn = document.getElementById('discard-cancel-btn');
// 山札検索モーダル
const deckSearchModal = document.getElementById('deck-search-modal');
// 山札検索モーダルのタイトル
const deckSearchModalTitle = document.getElementById('deck-search-modal-title');
// 山札検索モーダルのカードリスト表示エリア
const deckSearchCardListEl = document.getElementById('deck-search-card-list');
// 山札検索モーダルの決定ボタン
const deckSearchConfirmBtn = document.getElementById('deck-search-confirm-btn');
// 山札検索モーダルのキャンセルボタン
const deckSearchCancelBtn = document.getElementById('deck-search-cancel-btn');
// マリガン（手札交換）モーダル
const mulliganModal = document.getElementById('mulligan-modal');
// マリガンモーダルのタイトル
const mulliganModalTitle = document.getElementById('mulligan-modal-title');
// マリガンモーダルのカードリスト表示エリア
const mulliganCardListEl = document.getElementById('mulligan-card-list');
// マリガンモーダルの決定ボタン
const mulliganConfirmBtn = document.getElementById('mulligan-confirm-btn');
// マリガンモーダルのキャンセルボタン
const mulliganCancelBtn = document.getElementById('mulligan-cancel-btn');
// ★ ソート・フィルター用UI要素 ★
const deckEditFilterNameEl = document.getElementById('deck-edit-filter-name');
const deckEditFilterElementEl = document.getElementById('deck-edit-filter-element');
const deckEditSortEl = document.getElementById('deck-edit-sort');
const cardListFilterNameEl = document.getElementById('card-list-filter-name');
const cardListFilterElementEl = document.getElementById('card-list-filter-element');
const cardListSortEl = document.getElementById('card-list-sort');

// ===================================
// 2. マスターデータとユーザーデータ
// ===================================
let masterData = {}; let userData = {}; let gameState = {};
let generatedCardCounter = 0; // 生成カード用の一意なIDカウンター

// ===================================
// 3. ゲームの初期化
// ===================================
// ★ loadMasterData に skillLevelScaling を追加 ★
async function loadMasterData() {
    // 並行してJSONファイルを読み込む
    const [cards, skills, monsters, dungeons, items, decks, avatars, elements, skillLevelScaling] = await Promise.all([
        fetch('data/cards.json').then(res => res.json()),
        fetch('data/skills.json').then(res => res.json()),
        fetch('data/monsters.json').then(res => res.json()),
        fetch('data/dungeons.json').then(res => res.json()),
        fetch('data/items.json').then(res => res.json()),
        fetch('data/decks.json').then(res => res.json()),
        fetch('data/avatars.json').then(res => res.json()),
        fetch('data/elements.json').then(res => res.json()), // 色情報が追加されている想定
        fetch('data/skill_level_scaling.json').then(res => res.json()), // ★ スキルレベルデータ読み込み
    ]);
    // 読み込んだデータをmasterDataオブジェクトにまとめる
    masterData = { cards, skills, monsters, dungeons, items, decks, avatars, elements, skillLevelScaling };

    // ★ 属性フィルターのドロップダウンを生成 (elements読み込み後) ★
    populateElementFilter(deckEditFilterElementEl);
    populateElementFilter(cardListFilterElementEl);
}

// ローカルストレージからユーザーデータを読み込む (変更なし)
async function loadUserData() {
    const savedData = localStorage.getItem('card_game_user_data');
    if (savedData) {
        userData = JSON.parse(savedData);
        if (userData.deck && !userData.decks) {
            userData.decks = [{ deck_id: 1, deck_name: "マイデッキ", avatar_id: 1, cards: userData.deck }];
            delete userData.deck;
        }
        if (!userData.decks || userData.decks.length === 0) {
             const initialDeckData = await fetch('data/decks.json').then(res => res.json());
             userData.decks = [{ deck_id: 1, deck_name: "初期デッキ", avatar_id: 1, cards: initialDeckData.user_deck }];
        }
    } else {
        const [userCards, userItems, initialDeckData] = await Promise.all([
            fetch('data/user_cards.json').then(res => res.json()),
            fetch('data/user_items.json').then(res => res.json()),
            fetch('data/decks.json').then(res => res.json()),
        ]);
        userData = { userCards, userItems, decks: [{ deck_id: 1, deck_name: "初期デッキ", avatar_id: 1, cards: initialDeckData.user_deck }] };
    }
    saveUserData();
}

// ユーザーデータをローカルストレージに保存する (変更なし)
function saveUserData() {
    localStorage.setItem('card_game_user_data', JSON.stringify(userData));
}

// ★ 属性フィルターのドロップダウン選択肢を生成するヘルパー関数 ★
function populateElementFilter(selectElement) {
    // 必要なデータがなければ処理中断
    if (!masterData.elements || !selectElement) return;
    // 既存の選択肢をクリア (最初の「属性で絞り込み」は残す)
    while (selectElement.options.length > 1) {
        selectElement.remove(1);
    }
    // masterData.elements をループして選択肢を追加
    masterData.elements.forEach(element => {
        const option = document.createElement('option');
        // 無属性(element_id: null) は value="null" とする
        option.value = element.element_id === null ? 'null' : element.element_id;
        option.textContent = element.element_name;
        selectElement.appendChild(option);
    });
}

// ===================================
// 4. 画面描画ロジック
// ===================================
// ホーム画面を表示する (変更なし)
function renderHomeScreen() {
    if (gameState && gameState.hasOwnProperty('isTransitioning')) { gameState.isTransitioning = false; }
    if (gameState && gameState.floorTransitionTimeoutId) { clearTimeout(gameState.floorTransitionTimeoutId); gameState.floorTransitionTimeoutId = null; }
    switchScreen('home');
}

// ★ renderCardListScreen にソート・フィルター処理追加 ★
function renderCardListScreen() {
    // アイテム表示 (変更なし)
    userItemListEl.innerHTML = '';
    userData.userItems.forEach(userItem => { const item = findDataById('items', userItem.item_id); if (item) userItemListEl.innerHTML += `<p>${item.item_name}: ${userItem.quantity}個</p>`; });

    // --- カードリスト取得 ---
    let displayCards = [...userData.userCards]; // コピーを作成

    // --- フィルター適用 ---
    const filterName = cardListFilterNameEl.value.toLowerCase();
    const filterElement = cardListFilterElementEl.value; // string or "null"

    displayCards = displayCards.filter(userCard => {
        const card = findDataById('cards', userCard.card_id);
        if (!card) return false;

        // 名前フィルター
        const nameMatch = filterName === '' || card.card_name.toLowerCase().includes(filterName);

        // 属性フィルター
        let elementMatch = filterElement === '';
        if (!elementMatch) {
            const skill1 = findDataById('skills', card.skill_id_1);
            const skill2 = findDataById('skills', card.skill_id_2);
            const el1 = skill1 ? (skill1.element_id === null ? 'null' : String(skill1.element_id)) : undefined;
            const el2 = skill2 ? (skill2.element_id === null ? 'null' : String(skill2.element_id)) : undefined;
            elementMatch = el1 === filterElement || el2 === filterElement;
        }

        return nameMatch && elementMatch;
    });

    // --- ソート適用 ---
    const sortType = cardListSortEl.value;
    displayCards.sort((a, b) => {
        switch (sortType) {
            case 'card-id-asc': // ★ ここから追加 ★
                // card_id (図鑑ID) 昇順。同じIDなら user_card_id (入手順) 昇順
                return a.card_id - b.card_id || a.user_card_id - b.user_card_id;
            case 'level-desc': // レベル降順
                return b.level - a.level || a.user_card_id - b.user_card_id; // レベル同じならID昇順
            case 'element-asc': // 属性昇順 (スキル1優先)
                const cardA = findDataById('cards', a.card_id);
                const cardB = findDataById('cards', b.card_id);
                const skillA1 = findDataById('skills', cardA?.skill_id_1);
                const skillB1 = findDataById('skills', cardB?.skill_id_1);
                // nullを大きな値として扱う
                const elemA = skillA1?.element_id ?? Infinity;
                const elemB = skillB1?.element_id ?? Infinity;
                return elemA - elemB || a.user_card_id - b.user_card_id; // 属性同じならID昇順
            case 'id-asc': // 入手順 (user_card_id昇順)
            default:
                return a.user_card_id - b.user_card_id;
        }
    });

    // --- カードリスト描画 ---
    userCardListEl.innerHTML = '';
    displayCards.forEach(userCard => {
        // ★★★ 修正: clickAction に openEnhanceModal を渡す ★★★
        const cardDiv = createCardElement(userCard.user_card_id, 'enhance', () => openEnhanceModal(userCard.user_card_id));
        if (cardDiv) userCardListEl.appendChild(cardDiv);
    });

    switchScreen('cardList');
}

// ダンジョン選択画面を表示する (変更なし)
function renderDungeonSelectScreen() {
    dungeonListEl.innerHTML = '';
    masterData.dungeons.forEach(dungeon => {
        const div = document.createElement('div');
        div.className = 'dungeon-item';
        div.textContent = `${dungeon.dungeon_name} (全${dungeon.floors.length}階層)`;
        div.onclick = () => openDungeonDeckSelectModal(dungeon.dungeon_id);
        dungeonListEl.appendChild(div);
    });
    switchScreen('dungeonSelect');
}

// デッキ一覧画面を表示する (変更なし)
function renderDeckListScreen() {
    deckListContainerEl.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
        const deckData = userData.decks.find(d => d.deck_id === i);
        const card = document.createElement('div'); card.className = 'deck-summary-card';
        if (deckData) { const avatar = findDataById('avatars', deckData.avatar_id); card.innerHTML = `<h3>${deckData.deck_name}</h3><p>アバター: ${avatar?.avatar_name || '?'}</p><p>カード枚数: ${deckData.cards.length}枚</p>`; addPressAndClick(card, () => renderDeckEditScreen(i), () => showDeckDetails(i)); }
        else { card.innerHTML = `<h3>デッキ ${i} (空)</h3><p>クリックして作成</p>`; card.onclick = () => createNewDeck(i); }
        deckListContainerEl.appendChild(card);
    }
    switchScreen('deckList');
}

// ★ デッキ編集画面を表示する (ソート・フィルター処理追加) ★
function renderDeckEditScreen(deckId) {
    const deck = userData.decks.find(d => d.deck_id === deckId);
    if (!deck) return;
    if (!gameState) gameState = {};
    gameState.editingDeckId = deckId;
    // デッキメタデータ表示 (変更なし)
    deckEditTitleEl.textContent = `デッキ ${deckId} の編成`; deckNameInputEl.value = deck.deck_name;
    avatarSelectEl.innerHTML = ''; masterData.avatars.forEach(avatar => { const option = document.createElement('option'); option.value = avatar.avatar_id; option.textContent = avatar.avatar_name; if (avatar.avatar_id === deck.avatar_id) option.selected = true; avatarSelectEl.appendChild(option); }); updateAvatarDisplay(deck.avatar_id); addPressAndClick(avatarDisplayArea, null, () => showAvatarDetails(parseInt(avatarSelectEl.value)));

    const deckCardIds = deck.cards; // 現在デッキに入っているカードIDリスト

    // --- 所持カードリスト取得 (デッキに入っていないもの) ---
    let collectionCards = userData.userCards.filter(userCard => !deckCardIds.includes(userCard.user_card_id));

    // --- フィルター適用 ---
    const filterName = deckEditFilterNameEl.value.toLowerCase();
    const filterElement = deckEditFilterElementEl.value;
    collectionCards = collectionCards.filter(userCard => {
        const card = findDataById('cards', userCard.card_id); if (!card) return false;
        const nameMatch = filterName === '' || card.card_name.toLowerCase().includes(filterName);
        let elementMatch = filterElement === '';
        if (!elementMatch) {
            const skill1 = findDataById('skills', card.skill_id_1); const skill2 = findDataById('skills', card.skill_id_2);
            const el1 = skill1 ? (skill1.element_id === null ? 'null' : String(skill1.element_id)) : undefined;
            const el2 = skill2 ? (skill2.element_id === null ? 'null' : String(skill2.element_id)) : undefined;
            elementMatch = el1 === filterElement || el2 === filterElement;
        }
        return nameMatch && elementMatch;
    });

    // --- ソート適用 ---
    const sortType = deckEditSortEl.value;
    collectionCards.sort((a, b) => {
        switch (sortType) {
            case 'card-id-asc': // ★ ここから追加 ★
                // card_id (図鑑ID) 昇順。同じIDなら user_card_id (入手順) 昇順
                return a.card_id - b.card_id || a.user_card_id - b.user_card_id;
            case 'level-desc': return b.level - a.level || a.user_card_id - b.user_card_id;
            case 'element-asc':
                const cardA = findDataById('cards', a.card_id); const cardB = findDataById('cards', b.card_id);
                const skillA1 = findDataById('skills', cardA?.skill_id_1); const skillB1 = findDataById('skills', cardB?.skill_id_1);
                const elemA = skillA1?.element_id ?? Infinity; const elemB = skillB1?.element_id ?? Infinity;
                return elemA - elemB || a.user_card_id - b.user_card_id;
            case 'id-asc': default: return a.user_card_id - b.user_card_id;
        }
    });

    // --- 所持カードリスト描画 ---
    deckCardCollectionEl.innerHTML = '';
    collectionCards.forEach(userCard => {
        const card = findDataById('cards', userCard.card_id); if (!card) return;
        const cardInDeckCount = deckCardIds.map(id => findUserCardById(id)?.card_id).filter(cId => cId === userCard.card_id).length;
        const isDeckFull = deckCardIds.length >= 40;
        const isCardLimitReached = card.deck_limit === 0 || cardInDeckCount >= card.deck_limit;
        let clickAction = null;
        if (!isDeckFull && !isCardLimitReached && card.deck_limit > 0) { clickAction = () => addCardToDeck(userCard.user_card_id); }
        const cardDiv = createCardElement(userCard.user_card_id, 'collection', clickAction); // Pass ID
        if (cardDiv) { if (!clickAction) { cardDiv.classList.add('disabled'); } deckCardCollectionEl.appendChild(cardDiv); }
    });

    // --- 現在のデッキ描画 (変更なし) ---
    currentDeckEl.innerHTML = '';
    deckCardIds.forEach(userCardId => {
        const cardDiv = createCardElement(userCardId, 'deck', () => removeCardFromDeck(userCardId)); // Pass ID
        if(cardDiv) currentDeckEl.appendChild(cardDiv);
    });
    deckCardCountEl.textContent = `${deckCardIds.length}/40`; // デッキ枚数更新

    switchScreen('deckEdit'); // 画面表示
}

// ===================================
// 5. ゲーム進行
// ===================================
// ゲーム開始処理 (変更なし)
function startGame(dungeonId, deckId) {
     const deck = userData.decks.find(d => d.deck_id === deckId); if (!deck) return; if (deck.cards.length < 20) { alert(`デッキは20枚以上必要です (現在: ${deck.cards.length}枚)`); return; }
     const dungeon = findDataById('dungeons', dungeonId); const avatar = findDataById('avatars', deck.avatar_id); generatedCardCounter = 0;
     gameState = { player: { ...avatar, hp: avatar.base_hp, maxHp: avatar.base_hp, mana: avatar.base_mp, maxMana: avatar.base_mp, effects: [], chargeCount: 0 }, enemy: {}, dungeon: dungeon, currentFloorIndex: 0, deck: shuffleArray([...deck.cards]), hand: [], graveyard: [], isPlayerTurn: true, defeatedMonsters: [], isTransitioning: false, floorTransitionTimeoutId: null, selectedCardIdentifier: null };
     logArea.innerHTML = ''; addLog("ゲーム開始！"); setupFloor(); switchScreen('battle');
}
// 階層セットアップ処理 (変更なし)
function setupFloor() {
    /* if (gameState.isTransitioning || screens.result.classList.contains('active')) return; */
    gameState.isTransitioning = true;
    endTurnButton.disabled = true;
    if(specialSkillButton) specialSkillButton.disabled = true;
    if (gameState.floorTransitionTimeoutId) {
        clearTimeout(gameState.floorTransitionTimeoutId);
        gameState.floorTransitionTimeoutId = null;
    }
    const floor = gameState.dungeon.floors[gameState.currentFloorIndex];
    if (!floor) { console.error(`Invalid floor index: ${gameState.currentFloorIndex}`); gameState.isTransitioning = false; endGame(true); return; }
    // ★★★ 階層表示を更新 ★★★
    if (floorIndicatorEl) {
        const totalFloors = gameState.dungeon.floors.length;
        floorIndicatorEl.textContent = `階層: ${gameState.currentFloorIndex + 1} / ${totalFloors}`;
    }
    // ★★★ 更新ここまで ★★★
    const enemyInfo = floor.monsters[Math.floor(Math.random() * floor.monsters.length)]; const enemyMaster = findDataById('monsters', enemyInfo.monster_id); const enemyCurrentHp = enemyMaster.base_hp + enemyInfo.hp_boost; gameState.enemy = { ...enemyMaster, hp: enemyCurrentHp, maxHp: enemyCurrentHp, effects: [] };
    gameState.deck.push(...gameState.hand.filter(item => typeof item === 'number')); gameState.deck.push(...gameState.graveyard.filter(item => typeof item === 'number')); gameState.hand = []; gameState.graveyard = []; gameState.player.effects = [];
    shuffleArray(gameState.deck); addLog(`--- ${gameState.currentFloorIndex + 1}階層 ---`); addLog(`${gameState.enemy.monster_name} が現れた！`);
    gameState.isTransitioning = false; startPlayerTurn();
}
// プレイヤーターン開始処理 (変更なし)
function startPlayerTurn() {
    if (gameState.isTransitioning) return; gameState.isPlayerTurn = true; gameState.player.mana = gameState.player.maxMana; processEffects(gameState.player, 'start'); if (checkGameOver() || gameState.isTransitioning) return;
    while (gameState.hand.length < 5 && gameState.deck.length > 0) drawCard();
    if (!gameState.isTransitioning) { endTurnButton.disabled = false; if(specialSkillButton) specialSkillButton.disabled = gameState.player.chargeCount < 10; }
    updateUI(); addLog("あなたのターンです。");
}
// ターン終了処理 (変更なし)
function endTurn() {
    if (!gameState.isPlayerTurn || gameState.isTransitioning) return; gameState.isPlayerTurn = false; endTurnButton.disabled = true; if(specialSkillButton) specialSkillButton.disabled = true; addLog("あなたのターンは終了しました。"); processEffects(gameState.player, 'end'); if (checkGameOver()) return;
    if (!gameState.isTransitioning) { setTimeout(enemyTurn, 1000); }
}
// 敵ターン処理 (変更なし)
function enemyTurn() {
    if (gameState.isTransitioning || screens.result.classList.contains('active')) return; processEffects(gameState.enemy, 'start'); if (checkGameOver() || gameState.isTransitioning) return;
    const enemy = gameState.enemy; const skillId = enemy.skill_ids[Math.floor(Math.random() * enemy.skill_ids.length)]; const skill = findDataById('skills', skillId); addLog(`敵の ${enemy.monster_name} は「${skill.skill_name}」を使った！`); executeSkill(skill, gameState.enemy, gameState.player); updateUI(); if (checkGameOver() || gameState.isTransitioning) return;
    processEffects(gameState.enemy, 'end'); if (!gameState.isTransitioning) { startPlayerTurn(); }
}
// ===================================
// 6. デッキ編成ロジック
// ===================================
// 新規デッキ作成 (変更なし)
function createNewDeck(deckId) { const newDeck = { deck_id: deckId, deck_name: `マイデッキ ${deckId}`, avatar_id: 1, cards: [] }; userData.decks.push(newDeck); saveUserData(); renderDeckEditScreen(deckId); }
// デッキにカード追加 (変更なし)
function addCardToDeck(userCardId) { const deck = userData.decks.find(d => d.deck_id === gameState.editingDeckId); if (!deck) return; if (deck.cards.length >= 40) { alert("デッキは40枚までです。"); return; } const userCard = findUserCardById(userCardId); if(!userCard) return; const card = findDataById('cards', userCard.card_id); if(!card) return; const count = deck.cards.filter(id => findUserCardById(id)?.card_id === userCard.card_id).length; if (card.deck_limit === 0 || count >= card.deck_limit) { alert(`このカードはデッキに${card.deck_limit}枚までしか入れられません。`); return; } deck.cards.push(userCardId); saveUserData(); renderDeckEditScreen(gameState.editingDeckId); }
// デッキからカード削除 (変更なし)
function removeCardFromDeck(userCardId) { const deck = userData.decks.find(d => d.deck_id === gameState.editingDeckId); if (!deck) return; const index = deck.cards.findIndex(id => id === userCardId); if (index > -1) { deck.cards.splice(index, 1); saveUserData(); renderDeckEditScreen(gameState.editingDeckId); } }
// デッキメタデータ更新 (変更なし)
function updateDeckMetadata() { const deck = userData.decks.find(d => d.deck_id === gameState.editingDeckId); if (!deck) return; deck.deck_name = deckNameInputEl.value; deck.avatar_id = parseInt(avatarSelectEl.value); updateAvatarDisplay(deck.avatar_id); saveUserData(); }

// ===================================
// 7. コアロジック (カード、スキル)
// ===================================
// カードを引く (変更なし)
function drawCard(count = 1) { let drawnCount = 0; for (let i = 0; i < count; i++) { if (gameState.deck.length > 0) { const drawnItem = gameState.deck.pop(); gameState.hand.push(drawnItem); drawnCount++; } else { addLog("山札がありません！"); break; } } return drawnCount; }
// スキル使用 (選択モーダル判定部分を修正)
function useSkill(skillId) {
    // ★★★ ログ追加 (呼び出し確認) ★★★
    console.log(`useSkill called for skill ${skillId}. Current charge: ${gameState.player.chargeCount}`);
    if (gameState.isTransitioning || !gameState.isPlayerTurn) return;
    hideCardDetails(); // 先に詳細を閉じる

    const skill = findDataById('skills', skillId);
    if (!skill) {
        console.error("Skill definition not found:", skillId);
        return;
    }
    const selectedCardIdentifier = gameState.selectedCardIdentifier; // どのカードから使われたか

    // --- マナコストチェック ---
    if (gameState.player.mana < skill.mana_cost) {
        addLog("マナが足りません！");
        return;
    }

    // --- HPコストチェック ---
    const hpCost = skill.costs?.find(cost => cost.type === 'CONSUME_HP');
    if (hpCost && gameState.player.hp <= hpCost.value) {
        addLog(`HPが足りません！ (残りHP: ${gameState.player.hp}, 必要HP: ${hpCost.value})`);
        return;
    }

    // --- 手札破棄コストチェック & モーダル表示 ---
    const discardCost = skill.costs?.find(cost => cost.type === 'DISCARD');
    if (discardCost) {
        const availableCardsToDiscard = gameState.hand.filter(item => item !== selectedCardIdentifier);
        if (availableCardsToDiscard.length < discardCost.count) {
            addLog(`コストとして捨てる手札が足りません (${discardCost.count}枚必要)`);
            return; // Not enough cards, stop
        }
        openDiscardModal(discardCost, skillId); // << モーダルを開く
        return; // << モーダルを開いたらここで処理中断
    }

    // --- 墓地回収 (選択式) チェック & モーダル表示 ---
    // ★★★ 修正: effect_type -> type に ★★★
    const recoverEffect = skill.effects?.find(e => e.type === 'RECOVER_FROM_GRAVEYARD');
    if (recoverEffect) {
        // 墓地のカード枚数チェック (ランダムでも選択でも必要)
        if (gameState.graveyard.length < recoverEffect.count) {
            addLog("墓地のカードが足りません。");
            // ★ 回収対象がなくてもスキル自体は発動させる場合もあるので、return しない方が自然かも？
            // ★ いったん return せずに次に進むように変更。payCostsAndExecuteSkill側で0枚なら何もしない。
            // return;
        }
        // 選択式の場合のみモーダルを開く
        if (recoverEffect.selection === 'CHOICE') {
            // 選択可能なカードが実際に必要枚数あるか再確認 (なくてもスキルは発動する)
            if (gameState.graveyard.length >= recoverEffect.count) {
                openGraveyardModal(recoverEffect, skillId); // << モーダルを開く
                return; // << モーダルを開いたらここで処理中断
            } else {
                 addLog("墓地のカードが必要枚数に満たないため、選択できません。");
                 // モーダルは開かずに payCostsAndExecuteSkill へ (0枚回収として処理される)
            }
        }
    }

    // --- 山札検索 (選択式) チェック & モーダル表示 ---
    // ★★★ 修正: effect_type -> type に ★★★
    const drawEffect = skill.effects?.find(e => e.type === 'DRAW_CARD' && e.selection === 'CHOICE');
    if (drawEffect) {
        const searchableCards = gameState.deck.filter(item => typeof item === 'number' && checkCardAgainstFilter(item, drawEffect.filter));
        if (searchableCards.length === 0) {
            addLog("山札に対象となるカードがありません。");
            // 対象がなくてもスキル自体は発動させる (例: 他の効果がある場合)
            // モーダルは開かずに payCostsAndExecuteSkill へ
        } else {
            openDeckSearchModal(drawEffect, skillId); // << モーダルを開く
            return; // << モーダルを開いたらここで処理中断
        }
    }

    // --- マリガン (手札交換) チェック & モーダル表示 ---
    // ★★★ 修正: effect_type -> type に ★★★
    const mulliganEffect = skill.effects?.find(e => e.type === 'MULLIGAN');
    if (mulliganEffect) {
        const availableCards = gameState.hand.filter(item => item !== selectedCardIdentifier);
        if (mulliganEffect.selection === 'CHOICE') {
            if (availableCards.length < mulliganEffect.count) {
                addLog(`交換に出せる手札が足りません (${mulliganEffect.count}枚必要)`);
                return; // 交換できない場合はスキル自体を中止
            }
            openMulliganModal(mulliganEffect, skillId); // << モーダルを開く
            return; // << モーダルを開いたらここで処理中断
        } else if (mulliganEffect.count === 'ALL') {
            if (availableCards.length === 0) {
                addLog("交換に出せる手札がありません。");
                 // 交換対象なくてもスキルは発動させる（0枚交換として処理）
                 // モーダルは開かずに payCostsAndExecuteSkill へ
            }
            // ALL の場合は選択不要なので、そのまま payCostsAndExecuteSkill へ
        }
    }
    // ★★★ ログ追加 (payCostsAndExecuteSkill 呼び出し直前) ★★★
    console.log(`Calling payCostsAndExecuteSkill from useSkill for skill ${skillId}.`);
    // --- 上記のいずれにも該当しない (モーダル不要な) 場合 ---
    payCostsAndExecuteSkill(skillId); // 通常通りスキル実行へ
}// コスト支払いとスキル実行 (変更なし)
function payCostsAndExecuteSkill(skillId, selectedDiscardItems = [], selectedGraveyardItems = [], selectedDeckCardIds = [], selectedMulliganItems = []) {
    if (gameState.isTransitioning) return;
        const skill = findDataById('skills', skillId);
        const selectedCardIdentifier = gameState.selectedCardIdentifier;
        let cardLevel = 1;
        let cardToMoveToGraveyard = selectedCardIdentifier;
        if (typeof selectedCardIdentifier === 'number') { const userCard = findUserCardById(selectedCardIdentifier);
        if(userCard) cardLevel = userCard.level;
    }
    gameState.player.mana -= skill.mana_cost;
    if (selectedDiscardItems.length > 0) {
        selectedDiscardItems.forEach(item => {
            const index = gameState.hand.indexOf(item);
            if (index > -1) gameState.graveyard.push(gameState.hand.splice(index, 1)[0]);
        });
        addLog(`コストとして手札を ${selectedDiscardItems.length} 枚捨てた。`);
    }
    const hpCost = skill.costs?.find(cost => cost.type === 'CONSUME_HP');
    if (hpCost) { gameState.player.hp = Math.max(0, gameState.player.hp - hpCost.value); addLog(`コストとしてHPを ${hpCost.value} 消費した。`); if (checkGameOver()) return; }
    addLog(`あなたは「${skill.skill_name}」を使った！`);
    // ★★★ 修正箇所 (チャージ増加 + console.log 追加) ★★★
    console.log(`payCostsAndExecuteSkill called for skill ${skillId}. Current charge: ${gameState.player.chargeCount}`); // ★ 呼び出し確認ログ
    if (gameState.player.chargeCount < 10) {
        gameState.player.chargeCount++;
        console.log(`Charge incremented to: ${gameState.player.chargeCount}`); // ★ 増加確認ログ

        // ゲージを即時更新 (オプション)
        if (specialSkillGaugeEl) {
             const charge = gameState.player.chargeCount;
             specialSkillGaugeEl.dataset.charge = charge;
             specialSkillChargeTextEl.textContent = `${charge}/10`;
             specialSkillButton.disabled = charge < 10 || gameState.isTransitioning || !gameState.isPlayerTurn;
        }
    } else {
        console.log(`Charge not incremented (already ${gameState.player.chargeCount})`); // ★ 増加しなかった場合のログ
    }
    // ★★★ 修正箇所ここまで ★★★
    const mulliganEffect = skill.effects?.find(e => e.type === 'MULLIGAN');
    if (mulliganEffect) {
        let itemsToMulligan = [];
        let countToDraw = 0;
        if (mulliganEffect.count === 'ALL') {
            itemsToMulligan = gameState.hand.filter(item => item !== selectedCardIdentifier);
        } else if (mulliganEffect.selection === 'CHOICE') {
            itemsToMulligan = selectedMulliganItems;
        }
        countToDraw = itemsToMulligan.length;
        if (itemsToMulligan.length > 0) {
            const itemsKeptInHand = [];
            gameState.hand.forEach(item => {
                if (itemsToMulligan.includes(item)) {
                    gameState.deck.push(item);
                } else {
                    itemsKeptInHand.push(item);
                }
            });
            gameState.hand = itemsKeptInHand;
            shuffleArray(gameState.deck);
            addLog(`手札から ${countToDraw} 枚を山札に戻しシャッフルした。`);
            const actuallyDrawn = drawCard(countToDraw);
            if (actuallyDrawn > 0) addLog(`カードを ${actuallyDrawn} 枚引いた。`);
            if (itemsToMulligan.includes(selectedCardIdentifier)) cardToMoveToGraveyard = null;
        }
    }
    executeSkill(skill, gameState.player, gameState.enemy, cardLevel, selectedGraveyardItems, selectedDeckCardIds);
    if (cardToMoveToGraveyard) {
        const cardIndex = gameState.hand.indexOf(cardToMoveToGraveyard);
        if (cardIndex > -1) gameState.graveyard.push(gameState.hand.splice(cardIndex, 1)[0]);
    }
    updateUI();
    if (checkGameOver()) return;
}

// ★★★ executeSkill 関数 (全面的な修正) ★★★
function executeSkill(skill, caster, initialTarget, casterCardLevel = 1, selectedGraveyardItems = [], selectedDeckCardIds = []) {
    if (gameState.isTransitioning) return;

    // ヒット回数を取得 (hitsはスケーリングしない想定)
    const hitsEffect = skill.effects?.find(e => (e.type === 'ATTACK' || e.effect_type === 'ATTACK') && e.hits);
    const hits = hitsEffect ? hitsEffect.hits : 1;
    let totalDamageDealt = 0; // カウンター処理用

    for (let i = 0; i < hits; i++) {
        if (gameState.isTransitioning) break;
        if (i > 0) addLog(`${i + 1}ヒット目！`);

        (skill.effects || []).forEach((baseEffect, effectIndex) => {
            // Mulligan効果は payCostsAndExecuteSkill で処理済みなのでスキップ
            if (baseEffect.type === 'MULLIGAN' || baseEffect.effect_type === 'MULLIGAN') return;
            if (gameState.isTransitioning) return;

            // --- 1. スケーリング後の効果オブジェクトを作成 ---
            // ディープコピーして、スケーリング計算用の effect オブジェクトを作成
            const effect = JSON.parse(JSON.stringify(baseEffect));
            
            // スケーリング対象の全パラメータを計算し、effect オブジェクトに反映
            if (caster === gameState.player && casterCardLevel > 1) {
                // value, duration, min_value, max_value, lifesteal, weakness_bonus, ...
                // sub_effect.value, sub_effect.duration, ...
                const paramsToScale = Object.keys(baseEffect); // 基本パラメータ
                if (baseEffect.sub_effect) { // 遅延効果の中身
                    Object.keys(baseEffect.sub_effect).forEach(subKey => {
                        paramsToScale.push(`sub_effect.${subKey}`);
                    });
                }
                
                paramsToScale.forEach(paramName => {
                    // getScaledSkillParamValue を呼び出し、スケーリング後の値を取得
                    const scaledValue = getScaledSkillParamValue(skill, effectIndex, paramName, casterCardLevel);
                    
                    // 値が数値として計算された場合のみ、effect オブジェクトの値を更新
                    if (typeof scaledValue === 'number') {
                        // ネストされたプロパティに値を設定
                        setNestedPropertyValue(effect, paramName, scaledValue);
                    }
                });
            }
            
            // --- 2. 効果の対象 (target) を決定 ---
            // effect.target (SELF/ENEMY) に基づき、実際の対象 (caster/target) を決定
            let actualTarget, actualCaster;
            if (effect.target === 'SELF') {
                actualTarget = caster;
                actualCaster = initialTarget; // (例: 相手にデバフをかける場合、相手が術者になる)
            } else if (effect.target === 'ENEMY') {
                actualTarget = initialTarget;
                actualCaster = caster;
            } else {
                // モンスターが使う場合、ENEMY はプレイヤー(initialTarget) を指す
                if (caster === gameState.enemy) {
                    actualTarget = initialTarget; // Player
                    actualCaster = caster;       // Enemy
                } else {
                // プレイヤーが使う場合、ENEMY はモンスター(initialTarget) を指す
                    actualTarget = initialTarget; // Enemy
                    actualCaster = caster;       // Player
                }
            }

            // --- 3. 効果タイプに基づき処理を実行 (スケーリング後の effect 変数を使用) ---
            const effectType = effect.type || effect.effect_type; // 旧IDも一応考慮
            let finalValue = effect.value; // スケーリング後の値

            if (effect.min_value !== undefined && effect.max_value !== undefined) {
                finalValue = Math.floor(Math.random() * (effect.max_value - effect.min_value + 1)) + effect.min_value;
            }

            switch (effectType) {
                case 'ATTACK':
                    let attackPower = finalValue;
                    if (!effect.ignore_effects) { attackPower += (getEffectValue(actualCaster, 'BUFF_ATK') || 0) - (getEffectValue(actualCaster, 'DEBUFF_ATK') || 0); }
                    attackPower = Math.max(1, attackPower);
                    let elementalMultiplier = 1.0; let isWeakness = false;
                    if (!effect.ignore_effects) { const skillElementId = skill.element_id; const targetElementId = actualTarget.element_id; elementalMultiplier = getElementalMultiplier(skillElementId, targetElementId); if (elementalMultiplier > 1.0) isWeakness = true; }
                    attackPower = Math.round(attackPower * elementalMultiplier);
                    if (isWeakness && effect.weakness_bonus) { attackPower += effect.weakness_bonus; }
                    let reductionRate = 0;
                    if (!effect.ignore_effects) { reductionRate = getEffectValue(actualTarget, 'DAMAGE_REDUCTION') || 0; reductionRate = Math.min(reductionRate, 80); }
                    const finalDamage = Math.round(attackPower * (1 - reductionRate / 100));
                    actualTarget.hp = Math.max(0, actualTarget.hp - finalDamage); 
                    // 攻撃対象が initialTarget (敵) の場合のみ totalDamageDealt に加算
                    if (actualTarget === initialTarget) {
                        totalDamageDealt += finalDamage; 
                    }
                    let logMessage = `${actualTarget === gameState.player ? 'あなた' : '敵'}に ${finalDamage} のダメージ！`;
                    if (elementalMultiplier > 1.0) logMessage += " (効果はばつぐんだ！)"; if (elementalMultiplier < 1.0) logMessage += " (効果はいまひとつのようだ...)"; if (reductionRate > 0) logMessage += ` (${reductionRate}% 軽減)`; addLog(logMessage);

                    // ★★★ 攻撃アニメーション処理 START ★★★
                    const targetElement = (actualTarget === gameState.player) ? playerInfoAreaEl : enemyInfoAreaEl;
                    if (targetElement) {
                        const element = findDataById('elements', skill.element_id);
                        const elementName = element ? element.element_name : "無";
                        let animationClass = 'attack-none-animation';
                        switch(elementName) {
                            case '火': animationClass = 'attack-fire-animation'; break;
                            case '水': animationClass = 'attack-water-animation'; break;
                            case '木': animationClass = 'attack-wood-animation'; break;
                            case '光': animationClass = 'attack-light-animation'; break;
                            case '闇': animationClass = 'attack-dark-animation'; break;
                        }
                        // 既存のアニメーションクラスを削除 (複数属性に対応するためリストで指定)
                        targetElement.classList.remove(
                            'attack-fire-animation', 'attack-water-animation', 'attack-wood-animation',
                            'attack-light-animation', 'attack-dark-animation', 'attack-none-animation',
                            'attack-animation'
                        );
                        // クラスを追加してアニメーション開始
                        targetElement.classList.add('attack-animation', animationClass);
                        // アニメーション後にクラス削除
                        setTimeout(() => {
                            targetElement.classList.remove('attack-animation', animationClass);
                        }, 300); // CSSの animation-duration に合わせる
                    }
                    // ★★★ 攻撃アニメーション処理 END ★★★

                    if (effect.lifesteal) { const healedAmount = Math.round(finalDamage * (effect.lifesteal / 100)); actualCaster.hp = Math.min(actualCaster.maxHp, actualCaster.hp + healedAmount); addLog(`${actualCaster === gameState.player ? 'あなた' : '敵'}はHPを ${healedAmount} 吸収した。`); }
                    break;
                case 'HEAL':
                    actualTarget.hp = Math.min(actualTarget.maxHp, actualTarget.hp + finalValue);
                    addLog(`${actualTarget === gameState.player ? 'あなた' : '敵'}のHPが ${finalValue} 回復した。`);
                    // ★★★ 回復アニメーション処理 START ★★★
                    const healTargetElement = (actualTarget === gameState.player) ? playerInfoAreaEl : enemyInfoAreaEl;
                    if (healTargetElement) {
                         healTargetElement.classList.remove('heal-animation'); // 連続実行時のリセット
                         healTargetElement.classList.add('heal-animation');
                         setTimeout(() => {
                             healTargetElement.classList.remove('heal-animation');
                         }, 400); // CSSの animation-duration に合わせる
                    }
                    // ★★★ 回復アニメーション処理 END ★★★
                    break;
            // 持続効果付与 (対象は actualTarget)
                case 'BUFF_ATK': actualTarget.effects.push({ type: 'BUFF_ATK', value: effect.value, duration: effect.duration }); addLog(`${actualTarget === gameState.player ? 'あなた' : '敵'}の攻撃力が ${effect.duration} ターン上昇！`); break;
                case 'DEBUFF_ATK': actualTarget.effects.push({ type: 'DEBUFF_ATK', value: effect.value, duration: effect.duration }); addLog(`${actualTarget === gameState.player ? 'あなた' : '敵'}の攻撃力が ${effect.duration} ターン減少！`); break;
                case 'DAMAGE_REDUCTION': actualTarget.effects.push({ type: 'DAMAGE_REDUCTION', value: effect.value, duration: effect.duration }); addLog(`${actualTarget === gameState.player ? 'あなた' : '敵'}のダメージ軽減率が ${effect.duration} ターン上昇！`); break;
                case 'DOT': actualTarget.effects.push({ type: 'DOT', value: effect.value, duration: effect.duration }); addLog(`${actualTarget === gameState.player ? 'あなた' : '敵'}は ${effect.duration} ターンの間、毒のダメージ！`); break;
                case 'HOT': actualTarget.effects.push({ type: 'HOT', value: effect.value, duration: effect.duration }); addLog(`${actualTarget === gameState.player ? 'あなた' : '敵'}は ${effect.duration} ターンの間、HPが回復！`); break;
                case 'COUNTER': actualTarget.effects.push({ type: 'COUNTER', mode: effect.mode, value: effect.value, duration: effect.duration }); addLog(`${actualTarget === gameState.player ? 'あなた' : '敵'}は ${effect.duration} ターンの間、反撃態勢！`); break;
            // 遅延効果 (対象は actualTarget)
                case 'DELAYED_EFFECT': 
                    // ★ スケーリング済みの sub_effect を渡す ★
                    actualTarget.effects.push({ type: 'DELAYED_EFFECT', delay: effect.delay, target: effect.target, sub_effect: effect.sub_effect }); 
                    addLog(`${actualTarget === gameState.player ? 'あなた' : '敵'}は ${effect.delay} ターン後に効果準備！`); 
                    break;
            // その他 (対象は caster 基準のまま)
                case 'RECOVER_MANA': let recMana = effect.value; if (effect.value === 'ALL') recMana = caster.maxMana - caster.mana; caster.mana = Math.min(caster.maxMana, caster.mana + recMana); addLog(`${caster === gameState.player ? 'あなた' : '敵'}のマナが ${recMana} 回復。`); break;
                case 'MILL_DECK': let millCount = 0; for(let j=0; j < effect.count && gameState.deck.length > 0; j++) { gameState.graveyard.push(gameState.deck.pop()); millCount++; } addLog(`山札が ${millCount} 枚墓地へ。`); break;
                case 'RECOVER_FROM_GRAVEYARD': let recItems = []; if (effect.selection === 'RANDOM') { const c = Math.min(effect.count, gameState.graveyard.length); for(let j=0; j < c; j++) { const rIdx = Math.floor(Math.random() * gameState.graveyard.length); recItems.push(gameState.graveyard.splice(rIdx, 1)[0]); }} else if (effect.selection === 'CHOICE' && selectedGraveyardItems.length > 0) { selectedGraveyardItems.forEach(item => { const idx = gameState.graveyard.indexOf(item); if (idx > -1) recItems.push(gameState.graveyard.splice(idx, 1)[0]); }); } if (recItems.length > 0) { if (effect.destination === 'DECK') { gameState.deck.push(...recItems); shuffleArray(gameState.deck); addLog(`墓地から ${recItems.length} 枚山札へ。`); } else { gameState.hand.push(...recItems); addLog(`墓地から ${recItems.length} 枚手札へ。`); } } break;
                case 'DRAW_CARD': if (effect.selection === 'CHOICE' && selectedDeckCardIds.length > 0) { selectedDeckCardIds.forEach(id => { const idx = gameState.deck.findIndex(item => item === id); if (idx > -1) gameState.hand.push(gameState.deck.splice(idx, 1)[0]); }); addLog(`山札から選択した ${selectedDeckCardIds.length} 枚を手札へ。`); shuffleArray(gameState.deck); } else if (!effect.selection) { const drawn = drawCard(effect.count); if (drawn > 0) addLog(`カードを ${drawn} 枚引いた。`); } break;
                case 'ADD_CARD_TO_DECK': 
                    // card_id を使って cards.json から定義を探す
                    const cardToAdd = findDataById('cards', effect.card_id); 
                    if (cardToAdd) { 
                        let added = 0; 
                        for (let j = 0; j < effect.count; j++) { 
                            generatedCardCounter++; 
                            // ★ 一意なID (例: "generated_101_1") を生成
                            const genId = `generated_${effect.card_id}_${generatedCardCounter}`; 
                            // ★ gameState.deck (山札配列) にIDを追加
                            gameState.deck.push(genId); 
                            added++; 
                        } 
                        if (added > 0) { 
                            // ★ 山札をシャッフル
                            shuffleArray(gameState.deck); 
                            addLog(`『${cardToAdd.card_name}』を ${added} 枚山札へ。`); 
                        } 
                    } else { 
                        console.error(`Card id ${effect.card_id} not found.`); 
                    } 
                    break;
            }
        });
    } // End hits loop

    // Counter logic (変更なし、ただし対象を initialTarget に修正)
    if (!gameState.isTransitioning && totalDamageDealt > 0 && initialTarget.effects) { 
        initialTarget.effects.filter(eff => eff.type === 'COUNTER' && (eff.duration === undefined || eff.duration >= 0)).forEach(counterEffect => { 
            let counterDamage = 0; 
            if (counterEffect.mode === 'REFLECT') { counterDamage = totalDamageDealt; } 
            else if (counterEffect.mode === 'FIXED') { counterDamage = counterEffect.value; } 
            if (counterDamage > 0) { 
                addLog(`${initialTarget === gameState.player ? 'あなた' : '敵'}の反撃！`); 
                caster.hp = Math.max(0, caster.hp - counterDamage); 
                addLog(`${caster === gameState.player ? 'あなた' : '敵'}に ${counterDamage} の反撃ダメージ！`); 
            } 
        }); 
    }
}

// ★★★ processEffects 関数 (ユーザー指定要件・確定版) ★★★
function processEffects(character, timing) {
    // キャラクター情報がない、効果がない、遷移中なら何もしない
    if (!character || !character.effects || gameState.isTransitioning) return;

    // --- ターン開始時の処理 ('start') ---
    if (timing === 'start') {
        let gameEndedInLoop = false; // ループ中ゲーム終了フラグ
        // 処理前の効果リストをコピー (削除による影響を防ぐため)
        const currentEffects = [...character.effects];
        let effectsToRemove = []; // このターン開始時に削除する効果リスト

        // --- 1. 開始時 Duration 減少 & 削除判定 (DAMAGE_REDUCTION, COUNTER, HOT) ---
        currentEffects.forEach(effect => {
            if (gameEndedInLoop) return;

            // DAMAGE_REDUCTION, COUNTER, HOT はターン開始時に duration 減少
            if (['DAMAGE_REDUCTION', 'COUNTER', 'HOT'].includes(effect.type) && effect.duration !== undefined) {
                effect.duration--;
                // duration が 0 未満になったら削除リストへ
                if (effect.duration <= 0) {
                    effectsToRemove.push(effect);
                }
            }
        });

        // --- 2. 遅延効果 (DELAYED_EFFECT) の発動判定と実行 ---
        const effectsToTrigger = []; // 発動する遅延効果リスト
        // *削除判定前* のリストで発動判定を行う
        currentEffects.forEach(effect => {
            if (gameEndedInLoop) return;
            if (effect.type === 'DELAYED_EFFECT') {
                // delay <= 0 なら発動 (delay 減少は 'end' で行う)
                if (effect.delay <= 0) {
                    effectsToTrigger.push(effect);
                }
            }
        });

        // 遅延効果を発動
        if (effectsToTrigger.length > 0) {
            effectsToTrigger.forEach(delayedEffect => {
                 if (screens.result.classList.contains('active') || gameState.isTransitioning) return;
                addLog(`${character === gameState.player ? 'あなた' : '敵'}の遅延効果！`);
                // ★★★ 修正箇所 START ★★★
                // 遅延効果を発動する際の「相手」を決定する
                const opponent = (character === gameState.player) ? gameState.enemy : gameState.player;
                // executeSkill に (術者=character, 相手=opponent) を渡す
                // sub_effect 側の target ("SELF" / "ENEMY") は executeSkill 側が正しく解釈する
                executeSkill({ effects: [delayedEffect.sub_effect] }, character, opponent, 1, [], []);
                // ★★★ 修正箇所 END ★★★
                 if (checkGameOver()) { gameEndedInLoop = true; return; }
            });
            if (gameEndedInLoop) return; // ゲーム終了なら中断
            // 発動した遅延効果を削除リストに追加
            effectsToRemove.push(...effectsToTrigger);
        }

        // --- 3. 開始時に削除する効果を実際に削除 ---
        if (effectsToRemove.length > 0) {
            character.effects = character.effects.filter(effect => !effectsToRemove.includes(effect));
        }

        // --- 4. その他のターン開始時効果 (現在はなし) ---
        // (もしあればここに追加)

    // --- ターン終了時の処理 ('end') ---
    } else if (timing === 'end') {
        let gameEndedInLoop = false; // ループ中ゲーム終了フラグ
        // 処理前の効果リストをコピー
        const currentEffects = [...character.effects];
        let effectsToRemove = []; // このターン終了時に削除する効果リスト

        // --- 1. 終了時 効果発動 (DOT, HOT) ---
        currentEffects.forEach(effect => {
             if (gameEndedInLoop) return;
             // 効果がまだ有効か (duration >= 0) チェック
             if (effect.duration === undefined || effect.duration >= 0) {
                 if (effect.type === 'DOT') {
                     character.hp = Math.max(0, character.hp - effect.value);
                     addLog(`${character === gameState.player ? 'あなた' : '敵'}は毒のダメージ ${effect.value}。`);
                     if (checkGameOver()) { gameEndedInLoop = true; return; }
                 } else if (effect.type === 'HOT') {
                     character.hp = Math.min(character.maxHp, character.hp + effect.value);
                     addLog(`${character === gameState.player ? 'あなた' : '敵'}は再生でHP ${effect.value} 回復。`);
                     if (checkGameOver()) { gameEndedInLoop = true; return; } // 一応チェック
                 }
             }
        });
        if (gameEndedInLoop) return; // ゲーム終了なら中断

        // --- 2. 終了時 Duration 減少 & 削除判定 (BUFF_ATK, DEBUFF_ATK, DOT) ---
        // HOT は開始時減少なのでここでは減らさない
        currentEffects.forEach(effect => {
            if (gameEndedInLoop) return;

            // BUFF_ATK, DEBUFF_ATK, DOT はターン終了時に duration 減少
            if (['BUFF_ATK', 'DEBUFF_ATK', 'DOT'].includes(effect.type) && effect.duration !== undefined) {
                 // DOT/HOT発動後に減少させる
                effect.duration--;
                // duration が 0 未満になったら削除リストへ
                if (effect.duration <= 0) {
                    effectsToRemove.push(effect);
                }
            }
        });

        // --- 3. 遅延効果 (DELAYED_EFFECT) の delay 減少 ---
        currentEffects.forEach(effect => {
            if (gameEndedInLoop) return;
            if (effect.type === 'DELAYED_EFFECT') {
                effect.delay--;
                // delay が負になってもここでは削除しない (開始時に発動・削除)
            }
        });

        // --- 4. 終了時に削除する効果を実際に削除 ---
        // (遅延効果は発動時に削除されるので、ここでは duration < 0 のものだけ)
        if (effectsToRemove.length > 0) {
             // 削除リストに含まれて *いない* ものだけ残す
            character.effects = character.effects.filter(effect => !effectsToRemove.includes(effect));
        }
    }

    // --- 効果処理後にUI更新 (タイミングに関わらず) ---
    // Note: executeSkill 内でも updateUI は呼ばれるが、
    // processEffects の結果だけを反映したい場合もあるため、ここでも呼ぶ
    // ただし、遷移中は呼ばないようにする
    if (!gameState.isTransitioning) {
        updateUI();
    }
}


// ===================================
// 8. ゲーム状態のチェックと更新
// ===================================
// ゲーム終了チェック (変更なし)
function checkGameOver() {
    if (gameState.isTransitioning || screens.result.classList.contains('active')) return false;
    if (gameState.enemy.hp <= 0) {
        addLog(`${gameState.enemy.monster_name}撃破！`);
        gameState.defeatedMonsters.push(gameState.enemy);
        gameState.currentFloorIndex++;
        if (gameState.currentFloorIndex >= gameState.dungeon.floors.length) {
            endGame(true);
        } else {
            removeGeneratedCards();
            gameState.isTransitioning = true;
            addLog("次階層へ...");
            if (gameState.floorTransitionTimeoutId) clearTimeout(gameState.floorTransitionTimeoutId);
            gameState.floorTransitionTimeoutId = setTimeout(setupFloor, 1500);
        }
        return true;
    }
    if (gameState.player.hp <= 0) {
        addLog("あなたは倒れた...");
        endGame(false); return true;
    } if (gameState.deck.length === 0 && gameState.hand.length === 0 && !screens.result.classList.contains('active') ) {
        addLog("山札と手札が尽きた...");
        endGame(false); return true;
    }
    return false;
}
// ゲーム終了処理 (変更なし)
function endGame(isWin) {
    if (screens.result.classList.contains('active')) return;
    removeGeneratedCards();
    if (gameState.floorTransitionTimeoutId) {
        clearTimeout(gameState.floorTransitionTimeoutId);
        gameState.floorTransitionTimeoutId = null;
    }
    if (isWin) {
        resultTitleEl.textContent = "クリア！";
        let rewardsHTML = "<h3>報酬</h3>";
        gameState.dungeon.rewards.forEach(r => {
            const item = findDataById('items', r.item_id);
            const q = Math.floor(Math.random() * (r.max - r.min + 1)) + r.min;
            if (item) {
                rewardsHTML += `<p>${item.item_name} x${q}</p>`;
                const ui = userData.userItems.find(i => i.item_id === r.item_id);
                if (ui) ui.quantity += q; else userData.userItems.push({ item_id: r.item_id, quantity: q });
            }
        });
        gameState.defeatedMonsters.forEach(m => {
            if (m.card_drops) {
                m.card_drops.forEach(d => {
                    if (Math.random() * 100 < d.rate) {
                        const c = findDataById('cards', d.card_id);
                        rewardsHTML += `<p>カード「${c.card_name}」獲得！</p>`;
                        const maxId = Math.max(0, ...userData.userCards.map(uc => uc.user_card_id));
                        userData.userCards.push({ user_card_id: maxId + 1, card_id: d.card_id, level: 1 });
                    }
                });
            }
        });
        resultRewardsEl.innerHTML = rewardsHTML; saveUserData();
    } else {
        resultTitleEl.textContent = "ゲームオーバー";
        resultRewardsEl.innerHTML = '';
    }
    switchScreen('result');
    if (gameState) gameState.isTransitioning = false;
}
// ★ UI更新 (新レイアウト対応版) ★
function updateUI() {
    if (!gameState || !gameState.player || !gameState.enemy) return;
    
    // 属性名を取得
    const pElem = findDataById('elements', gameState.player.element_id);
    const eElem = findDataById('elements', gameState.enemy.element_id);

    // --- プレイヤー情報 (★ 修正 ★) ---
    // (※ DOM取得で変数名を変更しなかった場合は、ここは playerHpEl, playerManaEl のままでOK)
    playerHpTextEl.textContent = `${gameState.player.hp} / ${gameState.player.maxHp} (${pElem?.element_name || '無'})`; // ★ 属性をHPに追加
    playerHpBarEl.style.width = `${(gameState.player.hp / gameState.player.maxHp) * 100}%`;
    playerManaTextEl.textContent = `${gameState.player.mana} / ${gameState.player.maxMana}`; // ★ 属性をマナから削除
    playerManaBarEl.style.width = `${(gameState.player.mana / gameState.player.maxMana) * 100}%`; // ★ マナバーの幅を更新
    updateEffectsUI(playerEffectsEl, gameState.player.effects, 'PLAYER');

    // --- 敵情報 ---
    enemyNameEl.textContent = gameState.enemy.monster_name;
    enemyHpEl.textContent = `${gameState.enemy.hp} / ${gameState.enemy.maxHp} (${eElem?.element_name || '無'})`;
    enemyHpBarEl.style.width = `${(gameState.enemy.hp / gameState.enemy.maxHp) * 100}%`;
    updateEffectsUI(enemyEffectsEl, gameState.enemy.effects, 'ENEMY'); // ★ 'ENEMY' 側と明記

    // --- ボトムバー ---
    deckCountEl.textContent = gameState.deck.length;
    graveyardCountEl.textContent = gameState.graveyard.length;

    // --- 必殺技ゲージ ---
    if (gameState.player?.special_skill_id) {
        specialSkillGaugeEl.style.display = 'block';
        const charge = Math.min(gameState.player.chargeCount, 10); // 10を上限
        specialSkillGaugeEl.dataset.charge = charge;
        specialSkillChargeTextEl.textContent = `${charge}/10`;
        specialSkillButton.disabled = charge < 10 || gameState.isTransitioning || !gameState.isPlayerTurn;
    } else {
        specialSkillGaugeEl.style.display = 'none';
    }

    // --- その他 ---
    endTurnButton.disabled = !gameState.isPlayerTurn || gameState.isTransitioning;
    
    // --- 手札 (変更なし) ---
    playerHandEl.innerHTML = '';
    gameState.hand.forEach(id => {
        const cardDiv = createCardElement(id, 'battle');
        if (cardDiv) playerHandEl.appendChild(cardDiv);
    });
}

// ★ 効果アイコン表示更新 (表示ターン数を duration/delay + 1 に) ★
// ★ 効果アイコン表示更新 (クリックイベントとオーナー情報を追加 - 再修正版) ★
function updateEffectsUI(element, effects, owner) { // 'PLAYER' or 'ENEMY'
    element.innerHTML = ''; // 表示エリアをクリア

    (effects || []).forEach(effect => {
        // duration/delayが負になった効果は表示しない
        if (effect.duration !== undefined && effect.duration < 0) return;
        if (effect.type === 'DELAYED_EFFECT' && effect.delay < 0) return;

        const badge = document.createElement('span');
        badge.className = 'effect-badge';
        let effectName = effect.type;
        let durationText = "";

        // 表示する残りターン数を計算
        if(effect.duration !== undefined && effect.type !== 'DELAYED_EFFECT') {
            durationText = `(${effect.duration}T)`;
        } else if (effect.type === 'DELAYED_EFFECT') {
            durationText = `(あと${effect.delay}T)`;
        }

        // 効果名とクラスを設定
        if(effectName.startsWith('BUFF_')) { effectName = effectName.replace('BUFF_', ''); }
        else if (effectName.startsWith('DEBUFF_') || effectName === 'DOT') { effectName = effectName.replace('DEBUFF_', ''); badge.classList.add('debuff'); }
        else if (effectName === 'DAMAGE_REDUCTION') { effectName = '軽減'; }
        else if (effectName === 'HOT') { effectName = '再生'; }
        else if (effectName === 'COUNTER') { effectName = '反撃'; }
        else if (effectName === 'DELAYED_EFFECT') { effectName = '遅延'; }

        badge.textContent = `${effectName} ${durationText}`; // テキスト設定

        // ★★★ クリックで詳細表示 (変数キャプチャ) ★★★
        const currentEffect = effect; // ループ中の effect をキャプチャ
        const currentOwner = owner;   // ループ中の owner をキャプチャ (引数なので必ず存在するはず)
        badge.onclick = (e) => {
            e.stopPropagation(); // 親要素へのイベント伝播を停止
            // キャプチャした変数を渡す
            showEffectDetails(currentEffect, currentOwner);
        };
        // ★★★ 修正ここまで ★★★

        element.appendChild(badge); // 表示エリアに追加
    });
}

// ===================================
// 9. カード強化ロジック (タスク2修正版)
// ===================================

/**
 * カードとレベルから、必要なアイテムIDと名前を取得するヘルパー関数
 * @param {object} card - カードマスターデータ (cards.json の要素)
 * @param {number} level - 現在のレベル
 * @returns {object} - { id: number, name: string } (例: { id: 1001, name: '銅レベルアップストーン' })
 */
function getRequiredLevelUpItem(card, level) {
    const limit = card.deck_limit;
    let requiredItemId = 1001; // デフォルト (銅)

    if (limit === 1) {
        requiredItemId = 1003; // 金
    } else if (limit === 2) {
        requiredItemId = 1002; // 銀
    } else { // limit >= 3 または 0 (生成カードなど)
        requiredItemId = 1001; // 銅
    }

    const item = findDataById('items', requiredItemId);
    return {
        id: requiredItemId,
        name: item ? item.item_name : "不明なアイテム"
    };
}

// ★ 強化モーダル表示 (必要アイテム表示ロジック追加) ★
function openEnhanceModal(userCardId) {
    if (typeof userCardId !== 'number') return;
    const userCard = findUserCardById(userCardId);
    if (!userCard) return;
    const card = findDataById('cards', userCard.card_id);
    if (!card) return;

    enhanceCardNameEl.textContent = card.card_name;
    currentLevelEl.textContent = userCard.level;

    // --- 必要アイテム表示ロジック ---
    const requiredItemInfoEl = document.getElementById('enhance-required-item'); // <p> タグをHTMLに追加する必要がある
    
    // HTML側で、既存の <p>レベルアップストーンが必要です。</p> を以下のように変更（またはIDを追加）してください
    // <p id="enhance-required-item">レベルアップストーンが必要です。</p>
    const enhanceMessageEl = document.getElementById('enhance-required-item'); 
    
    if (userCard.level >= 10) {
        if(enhanceMessageEl) enhanceMessageEl.textContent = "このカードは最大レベルです。";
    } else {
        const requiredItem = getRequiredLevelUpItem(card, userCard.level);
        const userItem = userData.userItems.find(i => i.item_id === requiredItem.id) || { quantity: 0 };
        // 上位互換アイテムの所持数もチェック
        const silverItem = userData.userItems.find(i => i.item_id === 1002) || { quantity: 0 };
        const goldItem = userData.userItems.find(i => i.item_id === 1003) || { quantity: 0 };

        let possessionText = "";
        if (requiredItem.id === 1001) { // 銅が必要
             possessionText = `(所持数: 銅${userItem.quantity}個, 銀${silverItem.quantity}個, 金${goldItem.quantity}個)`;
        } else if (requiredItem.id === 1002) { // 銀が必要
             possessionText = `(所持数: 銀${userItem.quantity}個, 金${goldItem.quantity}個)`;
        } else { // 金が必要
             possessionText = `(所持数: 金${userItem.quantity}個)`;
        }
        
        if(enhanceMessageEl) {
             enhanceMessageEl.textContent = `必要アイテム: ${requiredItem.name} x1 ${possessionText}`;
        }
    }
    // --- 表示ロジックここまで ---

    // 既存の enhanceButton イベントリスナーを付け替える (変更なし)
    const newEnhanceButton = enhanceButton.cloneNode(true);
    enhanceButton.parentNode.replaceChild(newEnhanceButton, enhanceButton);
    enhanceButton = newEnhanceButton;
    
    // 最大レベルならボタンを無効化
    if (userCard.level >= 10) {
        enhanceButton.disabled = true;
    } else {
        enhanceButton.disabled = false;
        enhanceButton.onclick = () => levelUpCard(userCardId);
    }
    
    enhanceModal.classList.remove('hidden');
}

// ★ レベルアップ処理 (アイテム消費ロジック修正) ★
function levelUpCard(userCardId) {
    const userCard = findUserCardById(userCardId);
    if (!userCard || userCard.level >= 10) {
        alert("最大レベルです。");
        return;
    }
    const card = findDataById('cards', userCard.card_id);
    if (!card) return;

    // 1. 必要なアイテムIDを取得
    const requiredItem = getRequiredLevelUpItem(card, userCard.level);

    // 2. 消費するアイテムを決定 (上位互換チェック)
    let itemToConsumeId = null;
    const userGold = userData.userItems.find(i => i.item_id === 1003);
    const userSilver = userData.userItems.find(i => i.item_id === 1002);
    const userCopper = userData.userItems.find(i => i.item_id === 1001);

    if (requiredItem.id === 1001) { // 銅が必要
        if (userCopper && userCopper.quantity > 0) itemToConsumeId = 1001;
        else if (userSilver && userSilver.quantity > 0) itemToConsumeId = 1002; // 銀で代用
        else if (userGold && userGold.quantity > 0) itemToConsumeId = 1003; // 金で代用
    } else if (requiredItem.id === 1002) { // 銀が必要
        if (userSilver && userSilver.quantity > 0) itemToConsumeId = 1002;
        else if (userGold && userGold.quantity > 0) itemToConsumeId = 1003; // 金で代用
    } else { // 金が必要
        if (userGold && userGold.quantity > 0) itemToConsumeId = 1003;
    }

    // 3. アイテムを消費してレベルアップ
    if (itemToConsumeId) {
        const consumedItem = userData.userItems.find(i => i.item_id === itemToConsumeId);
        consumedItem.quantity--;
        userCard.level++;
        
        addLog(`${card.card_name} が Lv ${userCard.level} にレベルアップ！ (${masterData.items.find(i => i.item_id === itemToConsumeId).item_name} 消費)`);
        saveUserData();
        
        // カード一覧画面とモーダルを再描画
        renderCardListScreen(); 
        openEnhanceModal(userCardId); // モーダル内の情報を更新
    } else {
        alert(`${requiredItem.name} が不足しています！`);
    }
}
// ===================================
// 10. ユーティリティ
// ===================================
// 画面切り替え (変更なし)
function switchScreen(screenName) { Object.values(screens).forEach(screen => screen.classList.remove('active')); screens[screenName].classList.add('active'); }
// ログエリアにメッセージを追加する関数
function addLog(message) {
    const p = document.createElement('p'); // p要素作成
    p.textContent = `> ${message}`; // メッセージ設定
    // ★★★ appendChild の代わりに prepend を使用 ★★★
    logArea.prepend(p); // ログエリアの先頭に追加
    // ★★★ スクロール位置を一番上にリセット ★★★
    logArea.scrollTop = 0;
}
// IDでマスターデータ検索 (変更なし)
function findDataById(type, id) { if (!masterData[type]) return null; const key = type.slice(0, -1) + '_id'; return masterData[type].find(item => item[key] === id); }
// IDでユーザーカード検索 (変更なし)
function findUserCardById(userCardId) { return userData.userCards.find(uc => uc.user_card_id === userCardId); }
// 配列シャッフル (変更なし)
function shuffleArray(array) { for (let i = array.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [array[i], array[j]] = [array[j], array[i]]; } return array; }


// ★★★ 追加: ネストされたオブジェクトのプロパティを取得するヘルパー ★★★
/**
 * オブジェクトとパス文字列（例: 'sub_effect.value'）を受け取り、
 * ネストされたプロパティの値を安全に取得します。
 * @param {object} obj - 対象のオブジェクト
 * @param {string} path - プロパティのパス (例: 'value', 'sub_effect.value')
 * @returns {*} - プロパティの値 (見つからない場合は undefined)
 */
function getNestedPropertyValue(obj, path) {
    if (typeof path !== 'string') return undefined;
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

// ★★★ 追加: ネストされたオブジェクトのプロパティを設定するヘルパー ★★★
/**
 * オブジェクトとパス文字列（例: 'sub_effect.value'）を受け取り、
 * ネストされたプロパティに値を設定します。
 * @param {object} obj - 対象のオブジェクト
 * @param {string} path - プロパティのパス
 * @param {*} value - 設定する値
 */
function setNestedPropertyValue(obj, path, value) {
    if (typeof path !== 'string') return;
    const parts = path.split('.');
    let current = obj;
    for (let i = 0; i < parts.length - 1; i++) {
        if (!current[parts[i]]) {
            current[parts[i]] = {};
        }
        current = current[parts[i]];
    }
    current[parts[parts.length - 1]] = value;
}

// ★★★ 追加: スキルパラメータのレベル補正値を計算するコア関数 ★★★
/**
 * スキルの基本パラメータとレベルを受け取り、スケーリング後の値を計算します。
 * @param {object} skill - スキルマスターデータ (skills.json の要素)
 * @param {number} effectIndex - スキル内の effects 配列のインデックス
 * @param {string} paramName - 'value', 'duration', 'sub_effect.value' などのパラメータ名
 * @param {number} cardLevel - カードの現在レベル (1～10)
 * @returns {*} - スケーリング後のパラメータ値 (スケーリング対象外なら基本値)
 */
function getScaledSkillParamValue(skill, effectIndex, paramName, cardLevel) {
    if (!skill || !skill.effects || !skill.effects[effectIndex]) {
        return undefined;
    }
    
    // 1. 基本値を取得 (ネスト対応)
    const baseEffect = skill.effects[effectIndex];
    let currentValue = getNestedPropertyValue(baseEffect, paramName);
    
    // スケーリングデータや基本値がなければ、基本値をそのまま返す
    if (cardLevel <= 1 || !masterData.skillLevelScaling || typeof currentValue !== 'number') {
        return currentValue;
    }

    // 2. skill_level_scaling.json からスケーリングデータを取得
    const scalingData = masterData.skillLevelScaling[String(skill.skill_id)];
    if (!scalingData) {
        return currentValue;
    }

    // 3. レベル2から現在のレベルまで上昇値を累積
    for (let lv = 2; lv <= cardLevel; lv++) {
        const levelUpgrades = scalingData[String(lv)];
        if (levelUpgrades) {
            levelUpgrades.forEach(upgrade => {
                // effectIndex と paramName が一致する場合のみ加算
                if (upgrade.effectIndex === effectIndex && upgrade.param === paramName) {
                    currentValue += upgrade.increase;
                }
            });
        }
    }
    
    return currentValue; // スケーリング後の値を返す
}


// ★ 効果値取得 (duration >= 0 チェック維持) ★
function getEffectValue(character, effectType) {
    return (character?.effects || [])
           .filter(e => e.type === effectType && (e.duration === undefined || e.duration >= 0)) // Check duration >= 0
           .reduce((sum, e) => sum + e.value, 0);
}
// 属性倍率取得 (変更なし)
function getElementalMultiplier(attackElementId, defenseElementId) { if (!attackElementId || !defenseElementId) return 1.0; const attackElement = findDataById('elements', attackElementId); if (!attackElement) return 1.0; if (attackElement.strong_against_id === defenseElementId) return 1.1; if (attackElement.weak_against_id === defenseElementId) return 0.9; return 1.0; }

// ★ createCardElement: 枠色と対角線グラデーション背景色クラスを追加 ★
function createCardElement(cardIdentifier, context, clickAction) {
    let cardData = {}; let isGenerated = false; let userCard = null;

    // --- 識別子からカード情報を特定 ---
    if (typeof cardIdentifier === 'number') { userCard = findUserCardById(cardIdentifier); if (!userCard) { console.error("User card not found:", cardIdentifier); return null; } cardData = { ...userCard, isGenerated: false }; isGenerated = false; }
    else if (typeof cardIdentifier === 'string' && cardIdentifier.startsWith('generated_')) { const parts = cardIdentifier.split('_'); const card_id = parseInt(parts[1]); if (isNaN(card_id)) { console.error("Invalid gen id:", cardIdentifier); return null; } cardData = { card_id: card_id, level: 1, isGenerated: true, user_card_id: null }; isGenerated = true; }
    else if(cardIdentifier && typeof cardIdentifier === 'object' && cardIdentifier.user_card_id) { userCard = cardIdentifier; cardIdentifier = userCard.user_card_id; cardData = { ...userCard, isGenerated: false }; isGenerated = false; }
    else { console.error("Invalid id type:", cardIdentifier); return null; }

    const card = findDataById('cards', cardData.card_id); if (!card) { console.error("Card def not found:", cardData.card_id); return null; }

    const cardDiv = document.createElement('div'); cardDiv.className = 'card';
    cardDiv.dataset.cardIdentifier = cardIdentifier; cardDiv.dataset.isGenerated = isGenerated; cardDiv.dataset.cardId = cardData.card_id;

    // --- 枠色クラス追加 ---
    if (!isGenerated) {
        if (card.deck_limit === 1) cardDiv.classList.add('card-border-gold');
        else if (card.deck_limit === 2) cardDiv.classList.add('card-border-silver');
        else if (card.deck_limit >= 3) cardDiv.classList.add('card-border-bronze');
    }

    // --- ★ 対角線グラデーション背景色クラス追加 ★ ---
    const skill1 = findDataById('skills', card.skill_id_1);
    const skill2 = findDataById('skills', card.skill_id_2);
    const elem1Id = skill1?.element_id;
    const elem2Id = skill2?.element_id;

    // 日本語属性名を英語クラス名部分に変換する関数
    const elementNameToClassNamePart = (jpName) => {
        switch (jpName) {
            case '火': return 'fire';
            case '水': return 'water';
            case '木': return 'wood';
            case '光': return 'light';
            case '闇': return 'dark';
            case '無': return 'none';
            default: return 'none';
        }
    };

    // スキル1, 2のクラス名部分を取得 ('none' も含む)
    const classNamePart1 = elementNameToClassNamePart(masterData.elements.find(e => e.element_id === elem1Id)?.element_name || '無');
    const classNamePart2 = elementNameToClassNamePart(masterData.elements.find(e => e.element_id === elem2Id)?.element_name || '無');

    let gradClass = 'card-grad-none'; // デフォルト

    if (classNamePart1 === 'none' && classNamePart2 === 'none') {
        gradClass = 'card-grad-none'; // 両方無属性
    } else if (classNamePart1 !== 'none' && classNamePart2 === 'none') {
        gradClass = `card-grad-${classNamePart1}`; // スキル1のみ (左上->右下白)
    } else if (classNamePart1 === 'none' && classNamePart2 !== 'none') {
        // スキル2のみの場合、CSSクラス `card-grad-none-{elem2}` を使う (左上白->右下色)
        gradClass = `card-grad-none-${classNamePart2}`;
    } else if (classNamePart1 === classNamePart2) { // 両方同じ属性
        gradClass = `card-grad-${classNamePart1}`; // 単色グラデ (左上->右下白)
    } else { // 異なる2属性
        // ★ 修正: ソート処理を削除し、スキル1(classNamePart1)とスキル2(classNamePart2)の順番を固定
        gradClass = `card-grad-${classNamePart1}-${classNamePart2}`;
    }

    // ★ 既存の card-bg-* クラスがあれば削除 (念のため) ★
    cardDiv.classList.forEach(className => {
        if (className.startsWith('card-bg-')) {
            cardDiv.classList.remove(className);
        }
    });
    // ★ 新しいグラデーションクラスを追加 ★
    cardDiv.classList.add(gradClass);


    // --- HTML構築 ---
    let innerHTML = `<div class="card-name">${card.card_name}</div>`;
    if (!isGenerated) { innerHTML += `<div class="card-level">Lv. ${cardData.level}</div>`; } else { innerHTML += `<div class="card-level gen-label">[生成]</div>`; }
    const iconElementData = findDataById('elements', elem1Id) || findDataById('elements', elem2Id); // Icon uses S1 > S2 > None
    if (iconElementData) { innerHTML += `<div class="card-element">${iconElementData.element_name}</div>`; }
    if (['battle', 'discard', 'graveyard', 'deck_search', 'mulligan'].includes(context)) { innerHTML += `<div class="battle-card-skills"><ul>`; if (skill1) innerHTML += `<li>${skill1.skill_name}(${skill1.mana_cost})</li>`; if (skill2) innerHTML += `<li>${skill2.skill_name}(${skill2.mana_cost})</li>`; innerHTML += `</ul></div>`; }
    cardDiv.innerHTML = innerHTML;

    // --- イベント設定 ---
    if (context === 'battle') { cardDiv.onclick = () => { if (!gameState.isTransitioning) showCardDetails(cardIdentifier, 'battle'); }; }
    else if (['collection', 'deck', 'enhance'].includes(context)) {
         if (context === 'collection' && !isGenerated && cardData.user_card_id) {
             const deck = userData.decks.find(d => d.deck_id === gameState.editingDeckId); if (deck) { const count = deck.cards.map(id => findUserCardById(id)?.card_id).filter(cid=>cid===cardData.card_id).length; innerHTML += `<div>(${count}/${card.deck_limit})</div>`; }
         }
        if(!isGenerated && cardData.user_card_id){ addPressAndClick(cardDiv, clickAction, () => showCardDetails(cardData.user_card_id)); } // clickAction を渡す
        else { cardDiv.classList.add('disabled'); }
    }
    else { cardDiv.onclick = clickAction ? () => clickAction(cardDiv, cardIdentifier) : null; }

    if (isGenerated) cardDiv.classList.add('generated-card');
    return cardDiv;
}

// クリック/長押しイベント (変更なし)
function addPressAndClick(element, clickAction, longPressAction) { let pressTimer, isLongPress = false, isScrolling = false; const hPS = (e) => { isLongPress = false; isScrolling = false; if (e.target.classList.contains('disabled') || e.target.closest('.disabled')) return; pressTimer = setTimeout(() => { if (!isScrolling) { isLongPress = true; if (longPressAction) longPressAction(); } }, 500); }; const hPE = (e) => { clearTimeout(pressTimer); if (e.target.classList.contains('disabled') || e.target.closest('.disabled')) return; if (isLongPress) e.preventDefault(); else if (!isScrolling && clickAction) clickAction(); }; const hPC = () => clearTimeout(pressTimer); const hS = () => { isScrolling = true; clearTimeout(pressTimer); }; element.addEventListener('contextmenu', e => e.preventDefault()); element.addEventListener('mousedown', hPS); element.addEventListener('mouseup', hPE); element.addEventListener('mouseleave', hPC); element.addEventListener('touchstart', hPS, { passive: true }); element.addEventListener('touchend', hPE); element.addEventListener('touchmove', hS); }
// アバター表示更新 (変更なし)
function updateAvatarDisplay(avatarId) { const avatar = findDataById('avatars', avatarId); const element = findDataById('elements', avatar?.element_id); if(avatar && element) { avatarDisplayArea.innerHTML = `<strong>${avatar.avatar_name}</strong> (${element.element_name})`; } else { avatarDisplayArea.innerHTML = 'アバター選択'; } }
// フィルターチェック (変更なし)
function checkCardAgainstFilter(userCardId, filter) { if (typeof userCardId !== 'number') return false; if (!filter || filter.type === 'ALL') return true; const userCard = findUserCardById(userCardId); if (!userCard) return false; const card = findDataById('cards', userCard.card_id); if (!card) return false; const skill1 = findDataById('skills', card.skill_id_1); const skill2 = findDataById('skills', card.skill_id_2); switch (filter.type) { case 'ELEMENT': return skill1?.element_id === filter.value || skill2?.element_id === filter.value; case 'MANA_COST': const cost1 = skill1?.mana_cost ?? Infinity; const cost2 = skill2?.mana_cost ?? Infinity; if (filter.max !== undefined) return cost1 <= filter.max || cost2 <= filter.max; if (filter.min !== undefined) return cost1 >= filter.min || cost2 >= filter.min; break; default: return false; } return false; }

/**
 * 山札・手札・墓地から生成カード (IDが文字列のもの) を削除する
 */
function removeGeneratedCards() {
    const deckBefore = gameState.deck.length;
    const handBefore = gameState.hand.length;
    const graveBefore = gameState.graveyard.length;

    // number 型の ID (通常のユーザーカード) のみ残す
    gameState.deck = gameState.deck.filter(id => typeof id === 'number');
    gameState.hand = gameState.hand.filter(id => typeof id === 'number');
    gameState.graveyard = gameState.graveyard.filter(id => typeof id === 'number');

    const deckAfter = gameState.deck.length;
    const handAfter = gameState.hand.length;
    const graveAfter = gameState.graveyard.length;

    const removedCount = (deckBefore - deckAfter) + (handBefore - handAfter) + (graveBefore - graveAfter);

    if (removedCount > 0) {
        addLog(`生成されたカード ${removedCount} 枚が消滅した。`);
        updateUI(); // デッキ枚数などをUIに反映
    }
}

// ===================================
// 11. イベントリスナーとモーダル処理
// ===================================

/**
 * ★★★ 効果詳細モーダルを表示する (追加) ★★★
 * @param {object} effect - 表示する効果オブジェクト
 * @param {string} owner - 'PLAYER' or 'ENEMY'
 */
function showEffectDetails(effect, owner) {
    let name = effect.type;
    let desc = "";
    let duration = "永続";

    // 効果名
    if (name === 'BUFF_ATK') name = '攻撃力上昇';
    else if (name === 'DEBUFF_ATK') name = '攻撃力低下';
    else if (name === 'DAMAGE_REDUCTION') name = 'ダメージ軽減';
    else if (name === 'DOT') name = '毒';
    else if (name === 'HOT') name = '再生';
    else if (name === 'COUNTER') name = '反撃';
    else if (name === 'DELAYED_EFFECT') name = '遅延効果';

    // 説明文
    if (effect.type === 'BUFF_ATK') desc = `攻撃力が ${effect.value} 上昇している。`;
    else if (effect.type === 'DEBUFF_ATK') desc = `攻撃力が ${effect.value} 低下している。`;
    else if (effect.type === 'DAMAGE_REDUCTION') desc = `受けるダメージが ${effect.value}% 軽減される。`;
    else if (effect.type === 'DOT') desc = `ターン終了時に ${effect.value} のダメージを受ける。`;
    else if (effect.type === 'HOT') desc = `ターン開始時にHPが ${effect.value} 回復する。`;
    else if (effect.type === 'COUNTER') desc = `ダメージを受けた際に ${effect.mode === 'REFLECT' ? '受けたダメージ' : effect.value} の反撃ダメージを与える。`;
    else if (effect.type === 'DELAYED_EFFECT') {
        const subEffect = effect.sub_effect;
        const subTarget = effect.target === 'SELF' ? owner : (owner === 'PLAYER' ? 'ENEMY' : 'PLAYER');
        desc = `ターン開始時に発動：[${subEffect.type}] を ${subTarget} に実行する。(値: ${subEffect.value || 'N/A'})`;
    }

    // ターン
    if (effect.duration !== undefined) {
        if (['DAMAGE_REDUCTION', 'COUNTER', 'HOT'].includes(effect.type)) {
             duration = `残り ${effect.duration} ターン (次の自分ターン開始時まで有効)`;
        } else if (['BUFF_ATK', 'DEBUFF_ATK', 'DOT'].includes(effect.type)) {
             duration = `残り ${effect.duration} ターン (次の自分ターン終了時まで有効)`;
        }
    } else if (effect.type === 'DELAYED_EFFECT') {
        duration = `あと ${effect.delay} ターンで発動`;
    }

    // モーダルに設定
    effectDetailName.textContent = name;
    effectDetailDesc.textContent = desc;
    effectDetailDuration.textContent = duration;
    effectDetailModal.classList.remove('hidden');
}

// ★ ソート・フィルターUIのイベントリスナーを追加 ★
deckEditFilterNameEl.addEventListener('input', () => renderDeckEditScreen(gameState.editingDeckId));
deckEditFilterElementEl.addEventListener('change', () => renderDeckEditScreen(gameState.editingDeckId));
deckEditSortEl.addEventListener('change', () => renderDeckEditScreen(gameState.editingDeckId));
cardListFilterNameEl.addEventListener('input', renderCardListScreen);
cardListFilterElementEl.addEventListener('change', renderCardListScreen);
cardListSortEl.addEventListener('change', renderCardListScreen);

// --- 既存のイベントリスナー ---
document.getElementById('goto-dungeon-btn').addEventListener('click', renderDungeonSelectScreen);
// --- 画面遷移ボタンのイベントリスナー (★ 修正・追加 ★) ---
document.getElementById('goto-dungeon-btn').addEventListener('click', renderDungeonSelectScreen);
document.getElementById('goto-card-menu-btn').addEventListener('click', () => switchScreen('cardMenu')); // ★ ホーム -> カード画面へ ★

// ★ カード画面内のボタン ★
document.getElementById('goto-deck-btn-from-card').addEventListener('click', renderDeckListScreen); // カード画面 -> デッキ一覧へ
document.getElementById('goto-cards-btn-from-card').addEventListener('click', renderCardListScreen); // カード画面 -> カード一覧へ

// ★ ホーム画面に戻るボタン (既存の .back-to-home-btn にカード画面のボタンも含まれる) ★
document.querySelectorAll('.back-to-home-btn').forEach(btn => btn.addEventListener('click', renderHomeScreen));

document.querySelectorAll('.back-to-home-btn').forEach(btn => btn.addEventListener('click', renderHomeScreen));
document.getElementById('return-to-home-btn').addEventListener('click', renderHomeScreen);
document.getElementById('back-to-deck-list-btn').addEventListener('click', renderDeckListScreen);
endTurnButton.addEventListener('click', endTurn);
enhanceCancelButton.addEventListener('click', () => { enhanceModal.classList.add('hidden'); });
deckNameInputEl.addEventListener('change', updateDeckMetadata);
avatarSelectEl.addEventListener('change', updateDeckMetadata);
document.getElementById('deck-select-cancel-btn').addEventListener('click', () => { dungeonDeckSelectModal.classList.add('hidden'); });
document.getElementById('export-save-data-btn').addEventListener('click', exportSaveData);
const importFileInput = document.getElementById('import-file-input');
document.getElementById('import-save-data-btn').addEventListener('click', () => importFileInput.click());
importFileInput.addEventListener('change', importSaveData);
document.getElementById('detail-close-btn').addEventListener('click', hideCardDetails);
cardDetailModal.addEventListener('click', (event) => { if (event.target === cardDetailModal) hideCardDetails(); });
specialSkillConfirmYes.addEventListener('click', executeSpecialSkill);
specialSkillConfirmNo.addEventListener('click', () => { specialSkillConfirmModal.classList.add('hidden'); });
specialSkillButton.addEventListener('click', useSpecialSkill);
document.getElementById('deck-detail-close-btn').addEventListener('click', hideDeckDetails);
deckDetailModal.addEventListener('click', (event) => { if (event.target === deckDetailModal) hideDeckDetails(); });
document.getElementById('avatar-detail-close-btn').addEventListener('click', hideAvatarDetails);
avatarDetailModal.addEventListener('click', (event) => { if (event.target === avatarDetailModal) hideAvatarDetails(); });
graveyardCancelBtn.addEventListener('click', () => { graveyardSelection.active = false; graveyardModal.classList.add('hidden'); });
graveyardConfirmBtn.addEventListener('click', confirmGraveyardSelection);
discardCancelBtn.addEventListener('click', () => { discardSelection.active = false; discardModal.classList.add('hidden'); });
discardConfirmBtn.addEventListener('click', confirmDiscardSelection);
deckSearchCancelBtn.addEventListener('click', () => { deckSearchSelection.active = false; deckSearchModal.classList.add('hidden'); });
deckSearchConfirmBtn.addEventListener('click', confirmDeckSearchSelection);
mulliganCancelBtn.addEventListener('click', () => { mulliganSelection.active = false; mulliganModal.classList.add('hidden'); });
mulliganConfirmBtn.addEventListener('click', confirmMulliganSelection);
// ★★★ 墓地表示クリック時のイベントリスナーを追加 ★★★
if (viewGraveyardBtn) {
    viewGraveyardBtn.addEventListener('click', openGraveyardViewModal);
}

// ★★★ 新しいモーダルとボタンのリスナー (追加) ★★★
// 設定ボタン (ドロップダウン開閉)
settingsBtnEl.addEventListener('click', () => {
    settingsMenuEl.classList.toggle('hidden');
});
// 設定外をクリックしたら閉じる (オプション)
document.addEventListener('click', (e) => {
    if (!settingsBtnEl.contains(e.target) && !settingsMenuEl.contains(e.target)) {
        settingsMenuEl.classList.add('hidden');
    }
});

// あきらめるボタン
surrenderBtnEl.addEventListener('click', () => {
    settingsMenuEl.classList.add('hidden'); // メニューを閉じる
    surrenderConfirmModal.classList.remove('hidden'); // 確認モーダルを開く
});
surrenderConfirmNo.addEventListener('click', () => {
    surrenderConfirmModal.classList.add('hidden');
});
surrenderConfirmYes.addEventListener('click', () => {
    surrenderConfirmModal.classList.add('hidden');
    addLog("ダンジョンをあきらめた...");
    endGame(false); // 敗北扱いでゲーム終了
});

// 効果詳細モーダル閉じるボタン
effectDetailCloseBtn.addEventListener('click', () => {
    effectDetailModal.classList.add('hidden');
});
effectDetailModal.addEventListener('click', (e) => {
    if (e.target === effectDetailModal) effectDetailModal.classList.add('hidden');
});

// ダンジョンデッキ選択モーダル表示 (変更なし)
function openDungeonDeckSelectModal(dungeonId) { dungeonDeckListEl.innerHTML = ''; const validDecks = userData.decks.filter(deck => deck.cards.length > 0); if (validDecks.length === 0) { alert("使用可能なデッキがありません。"); return; } validDecks.forEach(deck => { const avatar = findDataById('avatars', deck.avatar_id); const button = document.createElement('button'); button.innerHTML = `<strong>${deck.deck_name}</strong> (${avatar?.avatar_name||'?'}, ${deck.cards.length}枚)`; button.onclick = () => { dungeonDeckSelectModal.classList.add('hidden'); startGame(dungeonId, deck.deck_id); }; dungeonDeckListEl.appendChild(button); }); dungeonDeckSelectModal.classList.remove('hidden'); }
// ===================================
// 12. セーブデータのエクスポート/インポート機能
// ===================================
// エクスポート (変更なし)
function exportSaveData() { try { const dataStr = JSON.stringify(userData, null, 2); const blob = new Blob([dataStr], { type: "application/json" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = "card_game_save_data.json"; document.body.appendChild(link); link.click(); document.body.removeChild(link); URL.revokeObjectURL(url); addLog("セーブデータ出力完了。"); } catch (error) { console.error("エクスポート失敗:", error); alert("エクスポート失敗。"); } }
// インポート (変更なし)
function importSaveData(event) { const file = event.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = (e) => { try { const importedData = JSON.parse(e.target.result); if (importedData.userCards && importedData.userItems && importedData.decks) { userData = importedData; saveUserData(); alert("インポート成功！"); renderHomeScreen(); } else { alert("無効なファイルです。"); } } catch (error) { console.error("インポート失敗:", error); alert("読み込み失敗。"); } }; reader.readAsText(file); event.target.value = ''; /* Reset file input */ }
// ===================================
// 13. 必殺技・詳細表示・選択ロジック
// ===================================
// 必殺技使用確認 (変更なし)
function useSpecialSkill() { if (!gameState.isPlayerTurn || gameState.player.chargeCount < 10 || gameState.isTransitioning) return; const skill = findDataById('skills', gameState.player.special_skill_id); if (!skill) return; specialSkillConfirmText.textContent = `必殺技「${skill.skill_name}」を使いますか？`; specialSkillConfirmModal.classList.remove('hidden'); }
// 必殺技実行 (変更なし)
function executeSpecialSkill() { if (gameState.isTransitioning) return; specialSkillConfirmModal.classList.add('hidden'); const skill = findDataById('skills', gameState.player.special_skill_id); if (!skill) return; addLog(`必殺技「${skill.skill_name}」！`); executeSkill(skill, gameState.player, gameState.enemy, 1, [], []); gameState.player.chargeCount = 0; updateUI(); if (checkGameOver()) return; }

// ★★★ showCardDetails 関数 (プレースホルダー置換ロジックに全面修正) ★★★
function showCardDetails(cardIdentifier, context = 'default') {
    if (gameState.isTransitioning && context === 'battle') return;

    let cardData = {}; let isGenerated = false;

    // --- 1. 識別子からカード情報を取得 ---
    if (typeof cardIdentifier === 'number') { const userCard = findUserCardById(cardIdentifier); if (!userCard) return; cardData = { ...userCard, isGenerated: false }; isGenerated = false; }
    else if (typeof cardIdentifier === 'string' && cardIdentifier.startsWith('generated_')) { const parts = cardIdentifier.split('_'); const card_id = parseInt(parts[1]); if (isNaN(card_id)) return; cardData = { card_id: card_id, level: 1, isGenerated: true, user_card_id: null }; isGenerated = true; }
    else if(cardIdentifier && typeof cardIdentifier === 'object' && cardIdentifier.user_card_id) { const userCard = cardIdentifier; cardIdentifier = userCard.user_card_id; cardData = { ...userCard, isGenerated: false }; isGenerated = false; }
    else { console.error("Invalid id:", cardIdentifier); return; }

    const card = findDataById('cards', cardData.card_id); if (!card) return;
    const skill1 = findDataById('skills', card.skill_id_1); const skill2 = findDataById('skills', card.skill_id_2);
    const element1 = findDataById('elements', skill1?.element_id); const element2 = findDataById('elements', skill2?.element_id);
    const displayLevel = isGenerated ? 1 : cardData.level; // 生成カードはLv1

    // --- 2. スキル詳細文をプレースホルダー置換する内部関数 ---
      const getFormattedSkillDetail = (skill, level) => {
              if (!skill) return "";
              let detailText = skill.skill_detail; // "敵に{value}ダメージ"

        // プレースホルダーのパターン (例: {value}, {sub_effect.value})
        const placeholderRegex = /\{([\w\._]+)\}/g; 
        
        // テキスト内のすべてのプレースホルダーを置換
        detailText = detailText.replace(placeholderRegex, (match, paramPath) => {
            // paramPath は { } の中身 (例: 'value', 'sub_effect.value', 'sub_value')
            
            let targetEffectIndex = -1;
            let targetParamName = paramPath;

            // 1. {sub_value} のようなカスタムプレースホルダーか？
            //    (e.g., placeholder: "sub_value")
            targetEffectIndex = skill.effects?.findIndex(e => e.placeholder === paramPath);
            if (targetEffectIndex > -1) {
                // 'placeholder' に対応する実際のパラメータ名 ('value' or 'duration' etc.) を見つける
                targetParamName = skill.effects[targetEffectIndex].value !== undefined ? 'value' : 
                                  skill.effects[targetEffectIndex].duration !== undefined ? 'duration' : 'value'; // デフォルト
            }
            // 2. {sub_effect.value} のようなネストされたキーか？
            else if (paramPath.includes('.')) {
                const baseKey = paramPath.split('.')[0]; // 'sub_effect'
                targetEffectIndex = skill.effects?.findIndex(e => e.hasOwnProperty(baseKey));
                targetParamName = paramPath; // 'sub_effect.value' をそのまま渡す
            }
            // 3. {value}, {duration}, {delay}, {count} などの単純なキーか？
            else {
                targetEffectIndex = skill.effects?.findIndex(e => e.hasOwnProperty(paramPath));
                targetParamName = paramPath;
            }

            // 4. costs 配列の {count} などを参照しているか？
            if (targetEffectIndex === -1 && skill.costs) {
                const costEffect = skill.costs.find(c => c.hasOwnProperty(paramPath));
                if (costEffect) {
                    return costEffect[paramPath]; // costs の値はスケーリングしない
                }
            }

            if (targetEffectIndex === -1) {
                return match; // どのeffectにも該当しないキーならそのまま
            }

            // スケーリング後の値を取得
            const scaledValue = getScaledSkillParamValue(skill, targetEffectIndex, targetParamName, level);

            return (scaledValue !== undefined) ? scaledValue : match;
        });
        
        // コスト表示追加 (変更なし)
            if (skill.costs) { skill.costs.forEach(cost => { if (cost.type === 'DISCARD') detailText += ` (コスト: 手札${cost.count}枚)`; }); }
            return detailText;
      };

    // --- 3. モーダル内容設定 ---
    const calculatedSkill1Detail = getFormattedSkillDetail(skill1, displayLevel); 
    const calculatedSkill2Detail = getFormattedSkillDetail(skill2, displayLevel);
    
    detailCardLevelEl.style.display = isGenerated ? 'none' : 'inline'; 
    detailCardDescEl.style.display = 'block';
    detailSkill1Box.style.display = skill1 ? 'block' : 'none'; 
    detailSkill2Box.style.display = skill2 ? 'block' : 'none';
    detailCardNameEl.textContent = card.card_name; 
    detailCardLevelEl.textContent = `Lv. ${displayLevel}`; 
    detailCardDescEl.textContent = card.card_detail;
    
    if (skill1) { 
        detailSkill1NameEl.textContent = skill1.skill_name; 
        detailSkill1CostEl.textContent = skill1.mana_cost; 
        detailSkill1ElementEl.textContent = element1 ? element1.element_name : "無"; 
        detailSkill1DescEl.textContent = calculatedSkill1Detail; // 置換後のテキスト
    }
    if (skill2) { 
        detailSkill2NameEl.textContent = skill2.skill_name; 
        detailSkill2CostEl.textContent = skill2.mana_cost; 
        detailSkill2ElementEl.textContent = element2 ? element2.element_name : "無"; 
        detailSkill2DescEl.textContent = calculatedSkill2Detail; // 置換後のテキスト
    }
    
    detailSkill1Box.classList.remove('actionable', 'disabled'); 
    detailSkill2Box.classList.remove('actionable', 'disabled'); 
    detailSkill1Box.onclick = null; 
    detailSkill2Box.onclick = null;

    // --- 4. バトル中のスキル使用可否判定 (旧effect_typeをtypeに修正) ---
    if (context === 'battle' && gameState.isPlayerTurn && !gameState.isTransitioning) {
        gameState.selectedCardIdentifier = cardIdentifier;
        [detailSkill1Box, detailSkill2Box].forEach((box, index) => {
             const skill = index === 0 ? skill1 : skill2; if (skill) {
                 const canPayMana = gameState.player.mana >= skill.mana_cost;
                 const hpCost = skill.costs?.find(c=>c.type==='CONSUME_HP'); const canPayHp = !hpCost || gameState.player.hp > hpCost.value;
                 const dCost = skill.costs?.find(c=>c.type==='DISCARD'); const canPayD = !dCost || (gameState.hand.filter(item => item !== cardIdentifier).length >= dCost.count);
                // ★ effect_type -> type に修正 ★
                 const rEff = skill.effects?.find(e=>e.type==='RECOVER_FROM_GRAVEYARD'); const canRec = !rEff || gameState.graveyard.length >= rEff.count;
                 const drEff = skill.effects?.find(e=>e.type==='DRAW_CARD'&&e.selection==='CHOICE'); const canDr = !drEff || gameState.deck.some(item => typeof item ==='number' && checkCardAgainstFilter(item, drEff.filter));
                 const mEff = skill.effects?.find(e=>e.type==='MULLIGAN'); const availM = gameState.hand.filter(item => item !== cardIdentifier); const canM = !mEff || (mEff.count==='ALL' && availM.length > 0) || (mEff.selection==='CHOICE' && availM.length >= mEff.count);
                 
                if (canPayMana && canPayHp && canPayD && canRec && canDr && canM) { 
                    box.classList.add('actionable'); 
                    box.onclick = () => useSkill(skill.skill_id); 
                } else { 
                    box.classList.add('disabled'); 
                }
             }
        });
    }
    cardDetailModal.classList.remove('hidden'); // モーダル表示
}
// 詳細モーダル非表示 (変更なし)
function hideCardDetails() { cardDetailModal.classList.add('hidden'); }
// 必殺技詳細表示 (変更なし)
function showSpecialSkillDetails() { if (!gameState.player?.special_skill_id) return; const skill = findDataById('skills', gameState.player.special_skill_id); if (!skill) return; const element = findDataById('elements', skill.element_id); detailCardNameEl.textContent = "必殺技"; detailCardLevelEl.style.display = 'none'; detailCardDescEl.style.display = 'none'; detailSkill1Box.style.display = 'block'; detailSkill2Box.style.display = 'none'; detailSkill1NameEl.textContent = skill.skill_name; detailSkill1CostEl.textContent = skill.mana_cost; detailSkill1ElementEl.textContent = element ? element.element_name : "無"; detailSkill1DescEl.textContent = skill.skill_detail; cardDetailModal.classList.remove('hidden'); }
// デッキ詳細表示 (変更なし)
function showDeckDetails(deckId) { const deck = userData.decks.find(d => d.deck_id === deckId); if (!deck) return; const avatar = findDataById('avatars', deck.avatar_id); const element = findDataById('elements', avatar?.element_id); detailDeckNameEl.textContent = deck.deck_name; if (avatar && element) { detailDeckAvatarInfoEl.innerHTML = `<p><strong>アバター:</strong> ${avatar.avatar_name} (${element.element_name})</p><p>HP:${avatar.base_hp} / MP:${avatar.base_mp}</p>`; } else { detailDeckAvatarInfoEl.innerHTML = `<p>アバター不明</p>`; } detailDeckCardCountEl.textContent = deck.cards.length; detailDeckCardListEl.innerHTML = ''; const cardCounts = {}; deck.cards.forEach(id => { const uc = findUserCardById(id); if (uc) { const c = findDataById('cards', uc.card_id); if (c) { const key = `Lv.${uc.level} ${c.card_name}`; cardCounts[key] = (cardCounts[key] || 0) + 1; } } }); for (const [key, count] of Object.entries(cardCounts)) { const li = document.createElement('li'); li.textContent = `${key} x${count}`; detailDeckCardListEl.appendChild(li); } deckDetailModal.classList.remove('hidden'); }
// デッキ詳細非表示 (変更なし)
function hideDeckDetails() { deckDetailModal.classList.add('hidden'); }
// アバター詳細表示 (変更なし)
function showAvatarDetails(avatarId) { const avatar = findDataById('avatars', avatarId); if (!avatar) return; const element = findDataById('elements', avatar.element_id); if (!element) return; detailAvatarNameEl.textContent = avatar.avatar_name; detailAvatarDescEl.textContent = avatar.avatar_detail; detailAvatarStatsEl.innerHTML = `<p>属性: ${element.element_name}</p><p>HP:${avatar.base_hp} / MP:${avatar.base_mp}</p>`; if (avatar.special_skill_id) { const skill = findDataById('skills', avatar.special_skill_id); const skillElem = findDataById('elements', skill?.element_id); if (skill) { detailAvatarSkillBoxEl.innerHTML = `<strong>${skill.skill_name}</strong><p>${skill.skill_detail}</p><small>属性: ${skillElem ? skillElem.element_name : '無'}</small>`; } else { detailAvatarSkillBoxEl.innerHTML = `<p>必殺技不明</p>`; } } else { detailAvatarSkillBoxEl.innerHTML = `<p>必殺技なし</p>`; } avatarDetailModal.classList.remove('hidden'); }
// アバター詳細非表示 (変更なし)
function hideAvatarDetails() { avatarDetailModal.classList.add('hidden'); }

// --- 選択系モーダル (変更なし) ---
let graveyardSelection = { active: false, count: 0, destination: '', skillIdToExecute: null, selectedIds: [] };
function openGraveyardModal(effect, skillId) {
    graveyardSelection = {
        active: true, count: effect.count, destination: effect.destination, skillIdToExecute: skillId, selectedIds: []
    };
    graveyardModalTitle.textContent = `墓地から${effect.count}枚選択`;
    graveyardCardListEl.innerHTML = '';
    gameState.graveyard.forEach(id => {
        const cardDiv = createCardElement(id, 'graveyard', () => handleGraveyardCardClick(cardDiv, id));
        if(cardDiv) graveyardCardListEl.appendChild(cardDiv);
    });
    // ★ 表示を元に戻す処理 ★
    if (graveyardActionButtons) graveyardActionButtons.style.display = 'inline'; // 決定ボタンを表示
    graveyardConfirmBtn.disabled = true;
    graveyardCancelBtn.textContent = 'キャンセル'; // ボタンテキストを戻す

    // ★★★ 修正箇所 START ★★★
    // Reset Cancel button event listener (selection cancel logic)
    const newCancelButton = graveyardCancelBtn.cloneNode(true);
    graveyardCancelBtn.parentNode.replaceChild(newCancelButton, graveyardCancelBtn);
    graveyardCancelBtn = newCancelButton; // Reassign the variable to the new button
    graveyardCancelBtn.onclick = () => { // Original selection cancel logic
        graveyardSelection.active = false;
        graveyardModal.classList.add('hidden');
    };
    // ★★★ 修正箇所 END ★★★
    graveyardModal.classList.remove('hidden');
}
/**
 * 墓地の中身を表示するモーダルを開く (選択不可)
 */
function openGraveyardViewModal() {
    if (gameState.isTransitioning) return; // バトル遷移中は開かない

    graveyardModalTitle.textContent = `墓地 (${gameState.graveyard.length}枚)`; // タイトル変更
    graveyardCardListEl.innerHTML = ''; // リストをクリア

    if (gameState.graveyard.length === 0) {
        graveyardCardListEl.innerHTML = '<p style="text-align: center; color: #888;">墓地は空です。</p>';
    } else {
        gameState.graveyard.forEach(id => {
            // ★ clickAction に null を渡し、クリックしても選択状態にならないようにする ★
            const cardDiv = createCardElement(id, 'graveyard-view', null);
            if (cardDiv) graveyardCardListEl.appendChild(cardDiv);
        });
    }

    // ★ 決定ボタンを含むspanを非表示にする ★
    if (graveyardActionButtons) graveyardActionButtons.style.display = 'none';
    graveyardCancelBtn.textContent = '閉じる'; // キャンセルボタンのテキスト変更

    // ★★★ 修正箇所 START ★★★
    // Cancel button event listener (simple close)
    const newCancelButton = graveyardCancelBtn.cloneNode(true);
    graveyardCancelBtn.parentNode.replaceChild(newCancelButton, graveyardCancelBtn);
    graveyardCancelBtn = newCancelButton; // ★ 先に再代入
    graveyardCancelBtn.onclick = () => { // ★ 再代入後の変数に onclick を設定
        graveyardSelection.active = false;
        graveyardModal.classList.add('hidden');
    };
    // ★★★ 修正箇所 END ★★★

    graveyardModal.classList.remove('hidden'); // モーダル表示
}
function handleGraveyardCardClick(cardDiv, itemIdentifier) { if (!graveyardSelection.active) return; const index = graveyardSelection.selectedIds.indexOf(itemIdentifier); if (index > -1) { graveyardSelection.selectedIds.splice(index, 1); cardDiv.classList.remove('selected'); } else if (graveyardSelection.selectedIds.length < graveyardSelection.count) { graveyardSelection.selectedIds.push(itemIdentifier); cardDiv.classList.add('selected'); } graveyardConfirmBtn.disabled = graveyardSelection.selectedIds.length !== graveyardSelection.count; }
function confirmGraveyardSelection() { if (!graveyardSelection.active) return; const { selectedIds, skillIdToExecute } = graveyardSelection; if (selectedIds.length !== graveyardSelection.count) return; graveyardSelection.active = false; graveyardModal.classList.add('hidden'); payCostsAndExecuteSkill(skillIdToExecute, [], selectedIds); }
let discardSelection = { active: false, count: 0, skillIdToExecute: null, selectedIds: [] };
function openDiscardModal(cost, skillId) { discardSelection = { active: true, count: cost.count, skillIdToExecute: skillId, selectedIds: [] }; discardModalTitle.textContent = `コストとして ${cost.count} 枚捨てる`; discardCardListEl.innerHTML = ''; const availableItems = gameState.hand.filter(item => item !== gameState.selectedCardIdentifier); availableItems.forEach(id => { const cardDiv = createCardElement(id, 'discard', () => handleDiscardCardClick(cardDiv, id)); if(cardDiv) discardCardListEl.appendChild(cardDiv); }); discardConfirmBtn.disabled = true; discardModal.classList.remove('hidden'); }
function handleDiscardCardClick(cardDiv, itemIdentifier) { if (!discardSelection.active) return; const index = discardSelection.selectedIds.indexOf(itemIdentifier); if (index > -1) { discardSelection.selectedIds.splice(index, 1); cardDiv.classList.remove('selected'); } else if (discardSelection.selectedIds.length < discardSelection.count) { discardSelection.selectedIds.push(itemIdentifier); cardDiv.classList.add('selected'); } discardConfirmBtn.disabled = discardSelection.selectedIds.length !== discardSelection.count; }
function confirmDiscardSelection() { if (!discardSelection.active) return; const { selectedIds, skillIdToExecute } = discardSelection; if (selectedIds.length !== discardSelection.count) return; discardSelection.active = false; discardModal.classList.add('hidden'); payCostsAndExecuteSkill(skillIdToExecute, selectedIds); }
let deckSearchSelection = { active: false, count: 0, filter: null, skillIdToExecute: null, selectedId: null };
function openDeckSearchModal(effect, skillId) { deckSearchSelection = { active: true, count: effect.count, filter: effect.filter, skillIdToExecute: skillId, selectedId: null }; deckSearchModalTitle.textContent = `山札から ${effect.count} 枚選択 (${effect.filter?.type||'条件なし'})`; deckSearchCardListEl.innerHTML = ''; const searchableCards = gameState.deck.filter(item => typeof item === 'number' && checkCardAgainstFilter(item, effect.filter)); if (searchableCards.length === 0) { addLog("山札に対象カードなし。"); deckSearchSelection.active = false; return; } searchableCards.forEach(id => { const cardDiv = createCardElement(id, 'deck_search', () => handleDeckSearchCardClick(cardDiv, id)); if(cardDiv) deckSearchCardListEl.appendChild(cardDiv); }); deckSearchConfirmBtn.disabled = true; deckSearchModal.classList.remove('hidden'); }
function handleDeckSearchCardClick(cardDiv, userCardId) { if (!deckSearchSelection.active) return; const currentlySelected = deckSearchCardListEl.querySelector('.card.selected'); if (currentlySelected) currentlySelected.classList.remove('selected'); if (deckSearchSelection.selectedId === userCardId) { deckSearchSelection.selectedId = null; cardDiv.classList.remove('selected'); } else { deckSearchSelection.selectedId = userCardId; cardDiv.classList.add('selected'); } deckSearchConfirmBtn.disabled = deckSearchSelection.selectedId === null; }
function confirmDeckSearchSelection() { if (!deckSearchSelection.active) return; const { selectedId, skillIdToExecute } = deckSearchSelection; if (!selectedId) return; deckSearchSelection.active = false; deckSearchModal.classList.add('hidden'); payCostsAndExecuteSkill(skillIdToExecute, [], [], [selectedId]); }
let mulliganSelection = { active: false, count: 0, skillIdToExecute: null, selectedIds: [] };
function openMulliganModal(effect, skillId) {
    mulliganSelection = {
        active: true, count: effect.count, skillIdToExecute: skillId, selectedIds: []
    };
    mulliganModalTitle.textContent = `手札から交換するカードを ${effect.count} 枚選択`;
    mulliganCardListEl.innerHTML = '';
    const availableItems = gameState.hand.filter(item => item !== gameState.selectedCardIdentifier);
    availableItems.forEach(id => {
        const cardDiv = createCardElement(id, 'mulligan', () => handleMulliganCardClick(cardDiv, id));
        if(cardDiv) mulliganCardListEl.appendChild(cardDiv);
    });
    mulliganConfirmBtn.disabled = true;
    mulliganModal.classList.remove('hidden');
}
function handleMulliganCardClick(cardDiv, itemIdentifier) { if (!mulliganSelection.active) return; const index = mulliganSelection.selectedIds.indexOf(itemIdentifier); if (index > -1) { mulliganSelection.selectedIds.splice(index, 1); cardDiv.classList.remove('selected'); } else if (mulliganSelection.selectedIds.length < mulliganSelection.count) { mulliganSelection.selectedIds.push(itemIdentifier); cardDiv.classList.add('selected'); } mulliganConfirmBtn.disabled = mulliganSelection.selectedIds.length !== mulliganSelection.count; }
function confirmMulliganSelection() {
    if (!mulliganSelection.active) return;
    const { selectedIds, skillIdToExecute } = mulliganSelection;
    if (selectedIds.length !== mulliganSelection.count) return;
    mulliganSelection.active = false;
    mulliganModal.classList.add('hidden');
    payCostsAndExecuteSkill(skillIdToExecute, [], [], [], selectedIds);
}

// ===================================
// 14. ゲーム実行
// ===================================
// ページ読み込み完了時 (変更なし)
window.onload = async () => {
    await loadMasterData();
    await loadUserData();
    renderHomeScreen();
};