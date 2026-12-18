import { Ellipsis } from "lucide-solid"
import PostActionsLcs from "./post.actions.lcs"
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
            <PostActionsLcs/>
        </div>
    )
}

export default FeedsCard