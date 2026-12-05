// 発表ビューのクリックによるページ送りの判定。DOM に依存する値は呼び出し側で求めて渡す。

export interface SlideClick {
	clientX: number;
	viewportWidth: number;
	button: number;
	modified: boolean;
	onInteractive: boolean;
	hasSelection: boolean;
	overview: boolean;
}

/**
 * クリックで移るスライドの向きを返す。-1 は前、1 は次、0 は移らない。
 * スライドはウィンドウの中央に置かれるので、ウィンドウの幅の半分を境にする。
 */
export function clickStep(click: SlideClick): -1 | 0 | 1 {
	if (click.overview || click.button !== 0 || click.modified) return 0;
	if (click.onInteractive || click.hasSelection) return 0;
	return click.clientX < click.viewportWidth / 2 ? -1 : 1;
}
