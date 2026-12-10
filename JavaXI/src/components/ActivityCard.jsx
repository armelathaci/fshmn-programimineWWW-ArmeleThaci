import React from "react";

export default function ActivityCard({ activity }) {
  return (
    <article className="activity-card">
      <div className="card-heading">
        <span className="category">{activity.category}</span>
        <span className="price">
          {activity.price === 0 ? "Falas" : `${activity.price} €`}
        </span>
      </div>
      <h2>{activity.title}</h2>
      <p className="availability">
        {activity.places === 0
          ? "Vendet janë plotësuar"
          : `${activity.places} vende të lira`}
      </p>
    </article>
  );
}
