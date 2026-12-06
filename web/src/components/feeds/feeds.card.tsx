import { Bookmark, Ellipsis, Heart, MessageCircle, Repeat2 } from "lucide-solid"
import ShareIcon from "../../../icons/share.icon"
const FeedsCard = () => {
    return (
        <div class="border theme-utility rounded-3xl md:max-w-2xl md:mx-auto py-4 my-5">
            <div class="flex items-center justify-between px-2 border-b theme-utility">
                <div>
                    <div class="flex items-center gap-x-2 py-2">
                        <div class="h-10 w-10 rounded-full bg-neutral-400"></div>
                        <div>
                            <h1>Mafijur Ali</h1>
                            <h2 class="text-sm tracking-wide font-semibold">@mafijurali</h2>
                        </div>
                    </div>
                </div>
                <div class="flex gap-x-2 items-center">
                    <p class="text-xs dark:text-neutral-300">
                        {new Date().getFullYear()}
                    </p>
                    <button class='hover-highlight active:text-indigo-700 hover:text-indigo-700'>
                        <Ellipsis size={20} class="dark:icon-neutral-400" />
                    </button>
                </div>
            </div>
            <div class="p-2 mt-2 border-b theme-utility text-lg">
                <div class="rounded-xl p-1">
                    <p>
                        Your heart will find peace when it stops chasing what Allah never destined for you.
                        What is written for you will reach you, even if the whole world stands in its way.
                        Be patient, make dua, trust His timing, and never let a temporary hardship weaken your faith.
                        Allah knows what your heart cannot explain.
                    </p>
                    <div>
                    </div>
                </div>
            </div>
            <div>
                <div class="flex items-center justify-between px-3 mt-3 text-lg">
                    <div class="flex items-center gap-x-5 dark:text-neutral-400">
                        <div class="flex items-center gap-x-2 not-dark:hover:text-neutral active:text-pink-600 hover:text-pink-600 cursor-pointer transition-colors-200 hover-highlight">
                            <Heart size={20} strokeWidth={1.8} />
                            <span>24</span>
                        </div>

                        <div class="flex items-center gap-x-2 active:text-blue-600  hover:text-blue-600 cursor-pointer transition-colors-200 hover-highlight">
                            <MessageCircle size={20} strokeWidth={1.8} />
                            <span>8</span>
                        </div>
                        <button class='hover-highlight'>
                            <Repeat2
                                size={24}
                                strokeWidth={1.9}
                                class="cursor-pointer active:text-violet-400 hover:text-violet-400 transition-colors-200"
                            />
                        </button>
                        <button class='hover-highlight'>
                            <ShareIcon size={20} class="cursor-pointer active:text-mauve-600 hover:text-mauve-600 transition-colors-200" />
                        </button>
                    </div>
                    <button class='hover-highlight'>
                        <Bookmark
                            size={20}
                            strokeWidth={1.8}
                            class="cursor-pointer active:text-emerald-400  hover:text-emerald-400 transition-colors-200"
                        />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default FeedsCard