import {
  HomeIcon,
  MessageCircle,
  PlusSquare,
  Search,
  UserRound,
} from 'lucide-solid'

const Footer = () => {
  return (
    <footer class="sticky bottom-0 flex justify-center items-center">
      <div class="backdrop-blur-sm theme-utility border rounded-2xl shadow-[0px_0px_20px_1px_#404040] md:w-fit md:justify-start w-full flex justify-center">
        <ul class="flex gap-x-8 p-3">
          <li class="cursor-pointer">
            <HomeIcon />
          </li>
          <li class="cursor-pointer">
            <MessageCircle />
          </li>
          <li class="cursor-pointer">
            <PlusSquare />
          </li>
          <li class="cursor-pointer">
            <Search />
          </li>
          <li class="cursor-pointer">
            <UserRound />
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
