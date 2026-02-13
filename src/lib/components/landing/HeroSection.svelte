<script lang="ts">
	import * as Carousel from "$lib/components/ui/carousel/index.js";
	import Autoplay from "embla-carousel-autoplay";
	import * as Card from "$lib/components/ui/card/index.js";
	import AnimatedShinyText from '$lib/components/magic/AnimatedShinyText/AnimatedShinyText.svelte';
	import BorderBeam from '$lib/components/magic/borderbeam/BorderBeam.svelte';
	import type { ObserverEventDetails } from 'svelte-inview';
	import { inview } from 'svelte-inview';
	import Button from "../ui/button/button.svelte";

	let imgCarousel = [
		'/imgs/Spotlight.png',
		'/imgs/Insightly.png',
		'/imgs/StatsRoyale.png'
	]

	let inView = false;
	const handleChange = ({ detail }: CustomEvent<ObserverEventDetails>) => {
		// console.log(detail);
		inView = detail.inView;
	};
</script>

<section id="hero" class="relative mx-auto mt-32 max-w-7xl px-6 text-center md:px-8">
	<div
		class="backdrop-filter-[12px] group inline-flex h-7 -translate-y-4 animate-fade-in items-center justify-between gap-1 rounded-full border border-white/5 bg-white/10 px-3 text-xs text-white opacity-0 transition-all ease-in dark:text-black"
	>
		<AnimatedShinyText class="inline-flex items-center justify-center">
			<span>✨ Introducing Pablo's Portolio</span>
			{' '}
		</AnimatedShinyText>
	</div>
	<h1
		class="-translate-y-4 animate-fade-in bg-gradient-to-br from-black from-30% to-black/40 bg-clip-text py-6 text-5xl font-medium leading-none tracking-tighter text-transparent opacity-0 [--animation-delay:200ms] dark:from-white dark:to-white/40 sm:text-6xl md:text-7xl lg:text-8xl"
	>
		<span class="block text-left">Pablo Jean Louis</span>
		<span class="block text-right">FullStack Developer</span>
	</h1>

	<p
		class="mb-12 -translate-y-4 animate-fade-in text-balance text-lg tracking-tight text-gray-400 opacity-0 [--animation-delay:400ms] md:text-xl"
	>
		Hey, my name is Pablo, and I'm a passionate FullStack Developer with expertise in building dynamic web applications using modern technologies like
		<br class="hidden md:block" />
		{' '}
		<a href="https://vuejs.org" class="underline underline-offset-2">VueJS/TS</a>, <a href="https://svelte.dev" class="underline underline-offset-2">Svelte</a>, <a href="https://reactjs.org" class="underline underline-offset-2">React</a>, <a href="https://python.org" class="underline underline-offset-2">Python</a>, <a href="https://typescriptlang.org" class="underline underline-offset-2">TypeScript</a>, and more.
	</p>
	<div
		use:inview={{
			unobserveOnEnter: true,
			rootMargin: '-100px'
		}}
		on:inview_change={handleChange}
		class="relative mt-32 animate-fade-up opacity-0 [--animation-delay:400ms] [perspective:2000px] after:pointer-events-none after:absolute after:inset-0 after:z-50 after:[background:linear-gradient(to_top,hsl(var(--background))_30%,transparent)]"
	>
		<div
			class="rounded-xl border border-white/10 bg-white bg-opacity-[0.01] before:absolute before:bottom-1/2 before:left-0 before:top-0 before:size-full before:opacity-0 before:[background-image:linear-gradient(to_bottom,var(--color-one),var(--color-one),transparent_40%)] before:[filter:blur(180px)] {inView
				? 'before:animate-image-glow'
				: ''}"
		>
			<BorderBeam
				size={200}
				duration={12}
				delay={0}
				colorFrom="var(--color-one)"
				colorTo="var(--color-two)"
			/>

			<Carousel.Root class="w-full z-50 rounded-xl"
				plugins={[
					Autoplay({
					delay: 7000,
					}),
				]}
			>
				<Carousel.Content>
				{#each imgCarousel as img, i}
				<Carousel.Item>
					<Card.Root>
					<Card.Content
					class="flex items-center justify-center p-6 w-full aspect-video rounded-xl"
					>
						<img
						src={img}
						alt={`Hero Image ${i + 1}`}
						class="object-cover rounded-xl"
						/>
					</Card.Content>
					</Card.Root>
				</Carousel.Item>
				{/each}
				</Carousel.Content>
			</Carousel.Root>
		</div>
	</div>
	<div class="flex flex-col items-center justify-center mt-12">
		<h1 class="text-3xl font-bold lg:text-4xl">Do you want to see in detail?</h1>
		<p class="mt-2">Explore my projects, skills, and experience in depth.</p>
		<Button size="lg" variant="outline" href="#" class="group mt-4 rounded-[2rem] px-6">
			Explore My Work
		</Button>
	</div>
</section>
