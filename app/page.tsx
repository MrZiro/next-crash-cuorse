import Image from "next/image";
import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";


export default function Home() {
  return (
    <div>
      <h1 className="text-center">Hello World</h1>
      <p className="text-center mt-5">This is a test paragraph</p>
      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events">
          {events.map((event) =>(
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>




        {/* <ul className="events">
          {[1,2,3,4,5].map((event) =>(
            <li key={event}>Event {event}</li>
          ))}
        </ul> */}
      </div>
    </div>
  );
}
