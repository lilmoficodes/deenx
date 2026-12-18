import { Bookmark, Heart, MessageCircle, Repeat2 } from "lucide-solid"
import ShareIcon from "../../../icons/share.icon"

const PostActionsLcs = () => {
  return (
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
  )
}

export default PostActionsLcs