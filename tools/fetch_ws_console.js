/*
 * fetch_ws_console.js
 * 在 https://ws-tcg.com/cardlist/ 頁面的瀏覽器 Console 貼上執行，下載 ws_cards.json
 * 之後執行: node tools/build_card_info.js ws_cards.json ws_zh.json
 *
 * TITLES: 要收錄的タイトル名稱 (官網カードリスト「タイトル」選單的名稱)
 */
(async () => {
	const TITLES = ['GA文庫', '角川スニーカー文庫', 'BanG Dream!', 'ガールズ＆パンツァー', 'ステラソラ', 'anemoi',
		'勝利の女神：NIKKE', '葬送のフリーレン', '【推しの子】', 'Re:ゼロから始める異世界生活',
		'アイドルマスター シンデレラガールズ', 'ブラウンダスト2',
		'魔法少女ノ魔女裁判', '東方Project', 'ぼっち・ざ・ろっく！', '電撃文庫', '富士見ファンタジア文庫',
		// 2026-12-22 追加：近三年 (2023-12-22～) 有新商品的タイトル
		'ダ・カーポ＆Dal Segno', '魔法少女リリカルなのは', 'ご注文はうさぎですか？？', 'ペルソナ', 'アイドルマスター',
		'FAIRY TAIL', 'マクロスシリーズ', 'クレヨンしんちゃん', 'STAR WARS', 'Summer Pockets',
		'ソードアート・オンライン オルタナティブ ガンゲイル・オンライン', 'アイドルマスター ミリオンライブ！', 'オーバーロード', '「青春ブタ野郎」シリーズ', 'カードキャプターさくら',
		'グリザイアシリーズ', 'アサルトリリィ', 'Key', 'デート・ア・ライブ', '五等分の花嫁',
		'プリンセスコネクト！Re:Dive', '彼女、お借りします', 'アイドルマスター シャイニーカラーズ', 'ホロライブプロダクション', 'MARVEL',
		'プロジェクトセカイ カラフルステージ！ feat. 初音ミク', 'PIXAR', 'ヘブンバーンズレッド', 'アズールレーン', 'リコリス・リコイル',
		'ウマ娘 プリティーダービー', 'リアセカイ', 'ブルーアーカイブ', 'ミラー・ウォリアーズ', 'ゆるキャン△',
		'るろうに剣心 －明治剣客浪漫譚－', '『キャプテン翼』', 'ダンダダン', '学園アイドルマスター', 'ガールズバンドクライ',
		'甘神さんちの縁結び', 'ラブライブ！蓮ノ空女学院スクールアイドルクラブ', '負けヒロインが多すぎる！', 'あおぎり高校', '怪獣８号',
		'きんいろモザイク', '『テイルズ オブ』シリーズ', 'VIRTUAL GIRL @ WORLD’S END', 'グランブルーファンタジー', '超かぐや姫！',
		// 2026-12-22 追加：其餘已發售的タイトル
		'リトルバスターズ！', 'ゼロの使い魔', 'らき☆すた', 'CLANNAD', '宇宙をかける少女／舞-HiME＆舞-乙HiME',
		'Phantom -Requiem for the Phantom-', '涼宮ハルヒの憂鬱', 'とある魔術の禁書目録／とある科学の超電磁砲', 'Angel Beats!／クドわふたー', '灼眼のシャナ',
		'Rewrite', 'ロボティクス・ノーツ', '日常', 'DOG DAYS', '魔法少女まどか☆マギカ',
		'戦姫絶唱シンフォギア', 'ビジュアルアーツ', 'ビビッドレッド・オペレーション', 'ラブライブ！', '幻影ヲ駆ケル太陽',
		'ニセコイ', 'ガールフレンド(仮)', 'To LOVEる', 'Charlotte', 'ラブライブ！サンシャイン!!',
		'カードゲームしよ子', 'この素晴らしい世界に祝福を！', 'ViVid Strike!', '魔界戦記ディスガイア', 'Fate',
		'シャイニングシリーズ', 'THE KING OF FIGHTERS', '戦国BASARA', 'CANAAN', 'MELTY BLOOD／空の境界',
		'探偵オペラ　ミルキィホームズ', 'ヱヴァンゲリヲン新劇場版', 'ブラック★ロックシューター', '刀語', '〈物語〉シリーズ',
		'ギルティクラウン', 'アクセル・ワールド', 'ソードアート・オンライン', '初音ミク -Project DIVA-', 'PSYCHO-PASS サイコパス',
		'翠星のガルガンティア', 'TVアニメ「デビルサバイバー2」', 'プリズマ☆イリヤ', 'うーさーのその日暮らし', 'キルラキル',
		'ログ・ホライズン', '艦隊これくしょん -艦これ-', '超爆裂異次元メンコバトル ギガントシューター つかさ', 'テラフォーマーズ', '進撃の巨人',
		'スクールガールストライカーズ', 'ぷよぷよ', 'おそ松さん', '境界のRINNE', 'キズナイーバー',
		'チェインクロニクル ～ヘクセイタスの閃～', 'けものフレンズ', 'ひなろじ ～from Luck ＆ Logic～', '天元突破グレンラガン', '冴えない彼女の育てかた',
		'Fate/Apocrypha', 'ダーリン・イン・ザ・フランキス', 'アニメーション映画『GODZILLA』', 'ノーゲーム・ノーライフ', '少女☆歌劇 レヴュースタァライト',
		'STEINS;GATE', 'ゆらぎ荘の幽奈さん', 'ゴブリンスレイヤー', 'ジョジョの奇妙な冒険', '転生したらスライムだった件',
		'Fate/Grand Order（アニメ）', 'ロストディケイド', '新サクラ大戦', '痛いのは嫌なので防御力に極振りしたいと思います。', 'かぐや様は告らせたい～天才たちの恋愛頭脳戦～',
		'ラブライブ！虹ヶ咲学園スクールアイドル同好会', '神様になった日', '無職転生 ～異世界行ったら本気だす～', 'ラブライブ！スーパースター!!', 'ワールドトリガー',
		'D_CIDE TRAUMEREI', 'ダンジョンに出会いを求めるのは間違っているだろうか', 'ゾンビランドサガ リベンジ', '小林さんちのメイドラゴン', '東京リベンジャーズ',
		'D4DJ', 'チェンソーマン', 'SPY×FAMILY', 'ありふれた職業で世界最強', 'Disney100',
		'パズル＆ドラゴンズ', 'アリス・ギア・アイギス', '幻日のヨハネ -SUNSHINE in the MIRROR-', 'ラブライブ！スクールアイドルフェスティバル2', 'あやかしトライアングル',
		'Disney'];
	const opt = await (await fetch('/manage/CardListUser/filter-options')).json();
	const titles = [], ids = new Set();
	for (const name of TITLES) {
		const t = opt.sides.find((x) => x.name == name);
		if (!t) { console.warn('找不到タイトル', name); continue; }
		const q = 'title_number=' + encodeURIComponent(t.title_number);
		const m = new Map();
		for (let p = 1; p <= 200; p++) {
			let j;
			for (let k = 0; k < 3 && !j; k++) { try { j = await (await fetch('/manage/CardListUser/searchJson?' + q + '&show_page_count=100&page=' + p)).json(); } catch (e) {} }
			j.items.forEach((c) => m.set(c.card_number, c));
			if (j.items.length < 100) break;
		}
		const cards = [...m.values()];
		cards.forEach((c) => ids.add(String(c.expansion)));
		titles.push({ name, side: t.side, codes: t.title_number.replace(/^##|##$/g, '').split('##'), cards });
		console.log(name, cards.length);
	}
	// 官網タイトル選單沒有的卡，用作品番號直接查
	const fetchCode = async (code) => {
		const out = [];
		for (let p = 1; p <= 200; p++) {
			const j = await (await fetch('/manage/CardListUser/searchJson?title_number=' + encodeURIComponent('##' + code + '##') + '&show_page_count=100&page=' + p)).json();
			out.push(...j.items);
			if (j.items.length < 100) break;
		}
		out.forEach((c) => ids.add(String(c.expansion)));
		return out;
	};
	// (1) 不屬於任何タイトル的 PR
	const PR_CODES = ['WS', 'VG', 'NSO', 'AG', 'BF', 'CJ', 'WNM'];
	const pr = [];
	for (const c of PR_CODES) pr.push(...await fetchCode(c));
	titles.push({ name: 'その他（PR）', side: '-3', codes: PR_CODES, cards: pr });
	// (2) 官網番號登記錯誤的卡 (BDY/W135-P07 登記成 "VRG, BDY")：改回 BDY，放進兩個タイトル
	for (const c of await fetchCode('VRG, BDY')) {
		c.title_number = 'BDY';
		titles.filter((t) => t.codes.includes('BDY') && !t.cards.some((x) => x.card_number == c.card_number)).forEach((t) => t.cards.push(c));
	}
	const expansions = {};
	(Array.isArray(opt.expansions) ? opt.expansions : Object.values(opt.expansions).flat())
		.forEach((e) => { if (e && ids.has(String(e.id))) expansions[e.id] = e.name; });
	const a = document.createElement('a');
	a.href = URL.createObjectURL(new Blob([JSON.stringify({ titles, expansions })], { type: 'application/json' }));
	a.download = 'ws_cards.json';
	document.body.appendChild(a);
	a.click();
})();
