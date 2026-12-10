
<script lang="ts">
    import logo from '#lib/assets/logo.png';

    let dots = $state(1);

    // Dots animation is handled entirely by CSS.
</script>

<svelte:head>
    <title>ShindoClient — Under Construction</title>
    <meta name="description" content="Website is currently under construction."/>
</svelte:head>

<main class="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 px-6 text-white">
    <div class="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
        <div class="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[100px]"></div>
        <div class="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px]"></div>
    </div>

    <section class="relative flex w-full max-w-md flex-col items-center gap-8 text-center">
        <header class=" flex flex-col items-center gap-3">
            <div class="relative">
                <img width="64" height="64" alt="ShindoClient logo" src={logo} class="relative z-10 rounded-2xl object-contain">
            </div>

            <h1 class="text-3xl font-bold tracking-tight">
                ShindoClient
            </h1>
        </header>

        <div class="flex flex-col items-center gap-3">

            <p class="text-sm leading-relaxed text-zinc-400">
                Something new is being built.
                <br />
                Stay tuned
                <span class="animated-dots" aria-label="...">
                    <span>.</span><span>.</span><span>.</span>
                </span>
            </p>
        </div>

        <div class="w-48 space-y-3">
            <div class="h-[3px] overflow-hidden rounded-full bg-zinc-800">
                <div class="progress-bar h-full rounded-full bg-gradient-to-r from-purple-600 via-purple-400 to-indigo-400"></div>
            </div>

            <p class="text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-600">
                Work in progress
            </p>
        </div>
    </section>
</main>

<style>


    .animated-dots span {
        animation: dot-blink 1.4s infinite;
        opacity: 0.2;
    }

    .animated-dots span:nth-child(2) {
        animation-delay: 0.2s;
    }

    .animated-dots span:nth-child(3) {
        animation-delay: 0.4s;
    }

    @keyframes dot-blink {
        0%, 20% {
            opacity: 0.2;
        }
        50% {
            opacity: 1;
        }
        100% {
            opacity: 0.2;
        }
    }

    .progress-bar {
        width: 35%;
        animation: progress 2.5s ease-in-out infinite;
    }

    @keyframes progress {
        0% {
            transform: translateX(-110%);
        }
        50% {
            transform: translateX(190%);
        }
        100% {
            transform: translateX(290%);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
        }
    }
</style>
