import Navbar from './navbar'
import FeedsCard from './feeds.card'

const Feeds = () => {
  return (
    <>
      <Navbar />
      <section>
        <div class='min-h-screen overflow-y-auto px-2 md:px-0'>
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
