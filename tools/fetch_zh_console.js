/*
 * fetch_zh_console.js
 * 在貓罐子 BottleNeko (https://bottleneko.app/) 頁面的瀏覽器 Console 執行，下載中文翻譯 ws_zh.json
 * 之後執行: node tools/build_card_info.js ws_cards.json ws_zh.json
 *
 * SERIES: 貓罐子的系列編號 (系列卡表網址 https://bottleneko.app/ws/series/<編號>；GA文庫 = 172、角川スニーカー文庫 = 89、BanG Dream! = 31 …)
 */
(async () => {
	const SERIES = [172, 89, 31, 176, 174, 167, 154, 147, 146, 72, 27, 170, 173, 168, 141, 139, 93,
		1, 4, 28, 34, 40, 42, 47, 62, 75, 83, 85, 88, 90, 91, 95, 97, 99, 102, 103, 104, 108, 109, 110, 115, 120, 121, 125, 126, 127, 133, 136, 143, 148, 149, 151, 152, 153, 155, 156, 157, 158, 159, 161, 162, 163, 164, 165, 166, 169, 175,
		2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 29, 30, 32, 33, 35, 36, 37, 38, 39, 41, 43, 44, 45, 46, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 63, 64, 65, 66, 67, 68, 69, 70, 73, 74, 76, 77, 78, 79, 80, 81, 82, 84, 86, 87, 92, 94, 96, 98, 100, 101, 105, 106, 107, 111, 112, 114, 116, 117, 118, 119, 122, 123, 124, 129, 130, 132, 134, 135, 140, 142, 144, 145, 150];
	const out = {};
	for (const s of SERIES) {
		const cards = await (await fetch('https://api.bottleneko.app/series/' + s + '/cards')).json();
		cards.forEach((c) => {
			const z = c.i18n && c.i18n.zh;
			if (z && z.effect) out[c.id] = { t: z.title || '', e: z.effect, a: z.author || '' };
		});
	}
	const a = document.createElement('a');
	a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
	a.download = 'ws_zh.json';
	document.body.appendChild(a);
	a.click();
	console.log('downloaded', Object.keys(out).length, 'translations');
})();
