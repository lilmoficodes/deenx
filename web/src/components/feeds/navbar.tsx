import { Link } from '@tanstack/solid-router'
import { UserRound } from 'lucide-solid'

const Navbar = () => {
  return (
    <nav class="border-b not-dark:border-neutral-200 dark:border-white/10 py-3 md:py-5 sticky top-0 backdrop-blur-sm">
      <ul class="flex justify-end gap-x-3 items-center">
        <li>
          <Link to="/login">
            <div class="border not-dark:border-black dark:border-white/10 border-white/50 dark:bg-neutral-800  rounded-full p-2">
              <UserRound size={20} />
            </div>
          </Link>
        </li>
        <li>
          <Link to='/deen'>
             Deen
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
