import EventCard from '../components/EventCard'
import event1Image from '../assets/event-1.png'
import event2Image from '../assets/event-2.png'
import event3Image from '../assets/event-3.png'
import event4Image from '../assets/event-4.png'
import event5Image from '../assets/event-5.png'
import event6Image from '../assets/event-6.png'
import event7Image from '../assets/event-7.png'
import event8Image from '../assets/event-8.png'
import event9Image from '../assets/event-9.png'

export default function Home() {
  return (
    <div id="home">
      <h1>Algonquin Community Events</h1>

      <p>Welcome to our accessible events finder website</p>

      <section aria-labelledby="upcoming-events">
        <h2 id="upcoming-events">Upcoming Events</h2>
        <p>Check out the list of upcoming accessible events in your area.</p>
        <div className="event-row">
          <EventCard src={event1Image} alt="Event 1" title="Event 1 title" />
          <EventCard src={event2Image} alt="Event 2" title="Event 2 title" />
          <EventCard src={event3Image} alt="Event 3" title="Event 3 title" />
        </div>

      </section>
      <section aria-labelledby="recurring-events">
        <h2 id="recurring-events">Recurring Events</h2>
        <p>Discover accessible events that happen regularly in your area.</p>
         <div className="event-row">
          <EventCard src={event4Image} alt="Event 4" title="Event 4 title" />
          <EventCard src={event5Image} alt="Event 5" title="Event 5 title" />
          <EventCard src={event6Image} alt="Event 6" title="Event 6 title" />
        </div>
      </section>
      <section aria-labelledby="social-events">
        <h2 id="social-events">Social Events</h2>
        <p>Join accessible social events and meet new people in your community.</p>
        <div className="event-row">
          <EventCard src={event7Image} alt="Event 7" title="Event 7 title" />
          <EventCard src={event8Image} alt="Event 8" title="Event 8 title" />
          <EventCard src={event9Image} alt="Event 9" title="Event 9 title" />
        </div>
      </section>
      <section aria-labelledby="explore-events">
        <h2 id="explore-events">Explore our Events</h2>
        <div className="button-container">
            <button>Social events</button>
            <button>Educational events</button>
            <button>Networking events</button>
            <button>Workshops</button>
            <button>Community events</button>
            <button>View All Events</button>
        </div>
      </section>
    </div>
  )
}