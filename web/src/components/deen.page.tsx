import { Link } from "@tanstack/solid-router";
import { ArrowUpRight, Book, Clock, Compass, Headphones, Search } from "lucide-solid";
import { createMemo, createSignal } from "solid-js";
import { __deenPageOptions } from "../../utils/deenx.page.options";

const DeenPage = () => {
    const [search, setSearch] = createSignal<string>("");
    const [query, setQuery] = createSignal("");
    const filteredSearch = createMemo(() => {
        const value = query().trim().toLowerCase();
        if (!value) return __deenPageOptions;
        return __deenPageOptions.filter((option) => `${option.name} ${option.description}`.toLowerCase().trim().includes(value));
    });
    const handleSearch = () => {
        setQuery(search());
    }
    return (
        <main>
            <div class="flex justify-center mt-4 px-3 md:px-0">
                <header class="max-w-3xl space-y-6">
                    <h1 class="text-4xl font-bold tracking-tight md:text-6xl flex justify-between">
                        Welcome to the Library.<span><img src="/library.svg" alt="" class="dark:invert h-15 w-15" /></span>
                    </h1>
                    <p class="text-lg leading-relaxed opacity-70 md:text-xl font-neue">
                        Dive into an ocean of Islamic knowledge, from the Quran and
                        authentic Hadith to Salah, Tafsir and Islamic history.
                        Question, discover and challenge misconceptions — sometimes
                        so deeply, we might even shake the foundations of <span class="dark:text-mist-300 underline underline-offset-4">atheism.</span>
                    </p>
                    <p class="text-sm font-semibold tracking-wide">
                        Explore. Question. Understand. Grow.
                    </p>
                </header>
            </div>
            <div class="flex justify-center mt-5">
                <div class="mt-2 p-2">
                    <h2 class="text-sm text-center">Commonly Used</h2>

                    <div class="mt-1 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2">
                        <Link
                            to="/deen/quran"
                            class="flex items-center justify-center gap-x-2 rounded-md p-2 text-sm not-dark:bg-neutral-200 not-dark:hover:bg-neutral-300 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                        >
                            <Book class="size-5" />
                            <span>Read Quran</span>
                        </Link>

                        <Link
                            to="/deen/qibla"
                            class="flex items-center justify-center gap-x-2 rounded-md p-2 text-sm not-dark:bg-neutral-200 not-dark:hover:bg-neutral-300 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                        >
                            <Compass class="size-5" />
                            <span>Qibla Finder</span>
                        </Link>

                        <Link
                            to="/reciters"
                            class="flex items-center justify-center gap-x-2 rounded-md p-2 text-sm not-dark:bg-neutral-200 not-dark:hover:bg-neutral-300 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                        >
                            <Headphones class="size-5" />
                            <span>Reciters</span>
                        </Link>

                        <Link
                            to="/deen/prayer-times"
                            class="flex items-center justify-center gap-x-2 rounded-md p-2 text-sm not-dark:bg-neutral-200 not-dark:hover:bg-neutral-300 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                        >
                            <Clock class="size-5" />
                            <span>Prayer Times</span>
                        </Link>
                    </div>
                </div>
            </div>
            <div class="flex items-center mt-10 relative">
                <input value={search()} onInput={(e) => setSearch(e.target.value as string)} onKeyDown={(e) => e.key === "Enter" && handleSearch()} placeholder="Exlpore the library, search what you need" type="text" name="search-library" id="search-library" class="border-b dark:border-white/20 w-full outline-none placeholder:dark:text-neutral-400 placeholder:not-dark:text-black" />
                <Search class="hover-highlight cursor-pointer absolute right-0 -top-1/2" size={40} onClick={handleSearch} />
            </div>
            {
                filteredSearch().length === 0 && <div class="text-xl font-bold text-center mt-6">No results for "{search()}"</div>
            }
            <section class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 overflow-y-auto max-h-screen py-2">
                {filteredSearch().map((option) => (
                    <Link
                        to={option.to}
                        class="group min-h-40 flex  flex-col justify-between rounded-2xl 
                        border dark:border-neutral-900 not-dark:border-gray-400/50 
                         p-5 transition-colors hover:bg-neutral-100 
                         not-dark:bg-gray-200
                         not-dark:hover:bg-gray-400
                         active:bg-neutral-100
                         dark:hover:bg-neutral-900 not-dark:active:bg-gray-400">
                        <div class="flex items-start justify-between gap-3">
                            <h2 class="text-xl font-semibold tracking-tight">
                                {option.name}
                            </h2>
                            <ArrowUpRight class="group-hover:size-7 group-active:size-7 group-transition-transform duration-200 group-hover:opacity-60" />
                        </div>
                        <p class="mt-6 text-lg leading-relaxed dark:text-neutral-400 not-dark:text-black">
                            {option.description}
                        </p>
                    </Link>
                ))}
            </section>
        </main>
    );
};

export default DeenPage;
