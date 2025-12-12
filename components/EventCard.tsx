import Link from "next/link";
import Image from "next/image";


type Props = {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
    description: string;
    tags: string[];
}
const EventCard = ({ title, image, slug, location, date, time, description, tags }: Props) => {
  return (
    <Link href={`/events/${slug}`} id="event-card">
        <Image src={image} alt={title} width={410} height={300} className="poster" />

        <div className="flex flex-row gap-2">
          <Image src="/icons/pin.svg" alt="pin" width={16} height={16}></Image>
          <p className="location">{location}</p>
        </div>



        <p className="title">{title}</p>

        <div className="datetime">
          <div>
            <Image src="/icons/calendar.svg" alt="calendar" width={16} height={16}></Image>
            <p className="date">{date}</p>
          </div>
          <div>
            <Image src="/icons/clock.svg" alt="clock" width={16} height={16}></Image>
            <p className="time">{time}</p>
          </div>
        </div>

        <p className="description">{description}</p>

        <div className="tags flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

    </Link>
  )
}

export default EventCard