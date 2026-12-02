<script lang="ts">
	interface Props {
		position: 'top' | 'bottom';
	}

	const { position }: Props = $props();

	const corner = $derived(position === 'top' ? 'top-0' : 'bottom-0');
</script>

<!--
	A rolled-up end of the parchment sheet, flush with the screen edge.
	The roll body is a seamless tile (/media/ui/scroll-edge-{position}.svg) repeated across the
	width so it never stretches; scroll-edge-end.svg shows the rolled layers at the left end
	and scroll-edge-cap.svg rounds off the right end.
	The outer element casts the shadow (a mask would clip it), the inner one shows the art.
-->
<div
	class={[
		'edge relative z-10 flex-none touch-none',
		position === 'top' ? 'pt-[env(safe-area-inset-top)]' : 'pb-[env(safe-area-inset-bottom)]'
	]}
	aria-hidden="true"
>
	<div class="relative h-8">
		<div
			class="roll absolute inset-x-1.5 inset-y-0"
			style:background-image={`url(/media/ui/scroll-edge-${position}.svg)`}
		></div>
		<!-- Seen from slightly to the left, like a real scroll: the rolled-up end shows on the left
		only, and on the right the roll simply turns away. -->
		<div class={['roll-end absolute left-0 h-5.5 w-3', corner]}></div>
		<div class={['roll-cap absolute right-0 h-5.5 w-1.5', corner]}></div>
	</div>
</div>

<style>
	.edge {
		filter: drop-shadow(0 2px 2px color-mix(in srgb, var(--color-overlay) 25%, transparent));
	}

	.roll {
		background-repeat: repeat-x;
		background-size: auto 100%;
	}

	.roll-end {
		background: url(/media/ui/scroll-edge-end.svg) center / 100% 100% no-repeat;
	}

	.roll-cap {
		background: url(/media/ui/scroll-edge-cap.svg) center / 100% 100% no-repeat;
	}
</style>
