<script lang="ts">
	import Marquee from '../magic/marquee/Marquee.svelte';
	import CtaCard from './CtaCard.svelte';
	import Button from '../ui/button/button.svelte';
	import { ChevronRight, BriefcaseBusiness } from 'lucide-svelte';
	
	let tiles: { link: string; bg: string }[] = [
		{
			link: 'https://cdn.simpleicons.org/vuedotjs/4FC08D',
			bg: 'pointer-events-none absolute left-1/2 top-1/2 size-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 opacity-70 blur-[20px]'
		},
		{
			link: 'https://cdn.simpleicons.org/typescript/3178C6',
			bg: 'pointer-events-none absolute left-1/2 top-1/2 size-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 opacity-70 blur-[20px]'
		},
		{
			link: 'https://cdn.simpleicons.org/svelte/FF3E00',
			bg: 'pointer-events-none absolute left-1/2 top-1/2 size-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-red-600 opacity-70 blur-[20px]'
		},
		{
			link: 'https://cdn.simpleicons.org/react/61DAFB',
			bg: 'pointer-events-none absolute left-1/2 top-1/2 size-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-sky-500 opacity-70 blur-[20px]'
		},
		{
			link: 'https://cdn.simpleicons.org/python/3776AB',
			bg: 'pointer-events-none absolute left-1/2 top-1/2 size-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 opacity-70 blur-[20px]'
		},
		{
			link: 'https://cdn.simpleicons.org/git/F05032',
			bg: 'pointer-events-none absolute left-1/2 top-1/2 size-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-orange-600 via-red-600 to-red-700 opacity-70 blur-[20px]'
		},
		{
			link: 'https://cdn.simpleicons.org/django/092E20',
			bg: 'pointer-events-none absolute left-1/2 top-1/2 size-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-green-900 via-green-800 to-emerald-900 opacity-70 blur-[20px]'
		},
		{
			link: 'https://cdn.simpleicons.org/adonisjs/5A45FF',
			bg: 'pointer-events-none absolute left-1/2 top-1/2 size-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-indigo-500 via-purple-600 to-violet-600 opacity-70 blur-[20px]'
		}
	];
	function shuffleArray(array: any[]) {
		let currentIndex = array.length;
		let randomIndex;
		// While there remain elements to shuffle.
		while (currentIndex !== 0) {
			// Pick a remaining element.
			randomIndex = Math.floor(Math.random() * currentIndex);
			currentIndex--;
			// And swap it with the current element.
			[array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
		}
		return array;
	}
	let randomTiles1 = shuffleArray(tiles);
	let randomTiles2 = shuffleArray(tiles);
	let randomTiles3 = shuffleArray(tiles);
	let randomTiles4 = shuffleArray(tiles);
</script>

<section id="cta">
	<div class="py-14">
		<div class="flex w-full flex-col items-center justify-center">
			<div class="relative flex w-full flex-col items-center justify-center overflow-hidden">
				<Marquee reverse class="-delay-[200ms] [--duration:10s]" repeat={5}>
					{#each randomTiles1 as { link, bg }, id}
						<CtaCard>
							<img src={link} alt="Project" class="size-full object-cover" />
							<div class={bg}></div>
						</CtaCard>
					{/each}
				</Marquee>
				<Marquee reverse class="[--duration:25s]" repeat={5}>
					{#each randomTiles2 as { link, bg }, id}
						<CtaCard>
							<img src={link} alt="Project" class="size-full object-cover" />
							<div class={bg}></div>
						</CtaCard>
					{/each}
				</Marquee>
				<Marquee reverse class="-delay-[200ms] [--duration:20s]" repeat={5}>
					{#each randomTiles1 as { link, bg }, id}
						<CtaCard>
							<img src={link} alt="Project" class="size-full object-cover" />
							<div class={bg}></div>
						</CtaCard>
					{/each}
				</Marquee>
				<Marquee reverse class="[--duration:30s]" repeat={5}>
					{#each randomTiles2 as { link, bg }, id}
						<CtaCard>
							<img src={link} alt="Project" class="size-full object-cover" />
							<div class={bg}></div>
						</CtaCard>
					{/each}
				</Marquee>
				<Marquee reverse class="-delay-[200ms] [--duration:20s]" repeat={5}>
					{#each randomTiles3 as { link, bg }, id}
						<CtaCard>
							<img src={link} alt="Project" class="size-full object-cover" />
							<div class={bg}></div>
						</CtaCard>
					{/each}
				</Marquee>
				<Marquee reverse class="[--duration:30s]" repeat={5}>
					{#each randomTiles4 as { link, bg }, id}
						<CtaCard>
							<img src={link} alt="Project" class="size-full object-cover" />
							<div class={bg}></div>
						</CtaCard>
					{/each}
				</Marquee>
				<div class="absolute z-10">
					<div
						class="mx-auto size-24 rounded-[2rem] border bg-white/10 p-3 shadow-2xl backdrop-blur-md dark:bg-black/10 lg:size-32"
					>
						<BriefcaseBusiness class="mx-auto size-16 text-black dark:text-white lg:size-24" />
					</div>
					<div class="z-10 mt-4 flex flex-col items-center text-center text-primary">
						<h1 class="text-3xl font-bold lg:text-4xl">My stacks.</h1>
						<p class="mt-2">My daily drivers for modern web development.</p>
						<Button size="lg" variant="outline" href="#" class="group mt-4 rounded-[2rem] px-6">
							About me
							<ChevronRight
								class="ml-1 size-4 transition-all duration-300 ease-out group-hover:translate-x-1"
							/>
						</Button>
					</div>
					<div
						class="bg-backtround absolute inset-0 -z-10 rounded-full opacity-40 blur-xl dark:bg-background"
					/>
				</div>
				<div
					class="to-backtround absolute inset-x-0 bottom-0 h-full bg-gradient-to-b from-transparent to-70% dark:to-background"
				/>
			</div>
		</div>
	</div>
</section>
