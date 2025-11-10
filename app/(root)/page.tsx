import React from 'react'
import ExploreBtn from "@/components/ExploreBtn";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import {events} from "@/db/constants";


const Page = () => {
    return (
        <section>
            <h1 className="text-center">The Hub for Every Dev<br/> Event You Can&#39;t Miss</h1>
            <p className="text-center mt-5">Hackathons, Meetups and Conferences, All in One</p>
            <ExploreBtn/>
            <div className="mt-20 space-y-7">
                <h3>Featured Events</h3>
                <ul className="events">
                    {events.map((event  , index) => (
                        <li key={event.title}>
                        <EventCard {...event} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
export default Page
