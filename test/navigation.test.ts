import { describe, expect, test } from 'bun:test';
import { clickStep, type SlideClick } from '../src/routes/navigation.ts';

const base: SlideClick = {
	clientX: 0,
	viewportWidth: 1000,
	button: 0,
	modified: false,
	onInteractive: false,
	hasSelection: false,
	overview: false
};

describe('clickStep', () => {
	test.each([
		['左端', 0, -1],
		['中央の少し左', 499, -1],
		['中央', 500, 1],
		['右端', 999, 1]
	] as const)('%s のクリックで向きを決める', (_, clientX, step) => {
		expect(clickStep({ ...base, clientX })).toBe(step);
	});

	test.each([
		['一覧表示のとき', { overview: true }],
		['左ボタン以外のとき', { button: 1 }],
		['修飾キーを押しているとき', { modified: true }],
		['リンクやボタンの上のとき', { onInteractive: true }],
		['文字を選択しているとき', { hasSelection: true }]
	] as const)('%s は左右のどちらでも移らない', (_, override) => {
		expect(clickStep({ ...base, ...override, clientX: 100 })).toBe(0);
		expect(clickStep({ ...base, ...override, clientX: 900 })).toBe(0);
	});
});
