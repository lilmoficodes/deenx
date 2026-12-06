import {
  Bookmark,
  Ellipsis,
  Heart,
  MessageCircle,
  Repeat2,
  Send,
} from 'lucide-solid'
import Navbar from './navbar'
import FeedsCard from './feeds.card'

const Feeds = () => {
  return (
    <>
      <Navbar />
      <section class="min-h-screen overflow-y-auto">
        <div>
          {/* post ui */}
          {
            Array.from({length : 10}, ()=>(
              <FeedsCard/>
            ))
          }
        </div>
      </section>
    </>
  )
}

export default Feeds
