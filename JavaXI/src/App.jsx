import React, { useState } from "react";
import { activities } from "./data.js";
import ActivityCard from "./components/ActivityCard.jsx";
import FilterBar from "./components/FilterBar.jsx";

export default function App() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase("sq");
  const filteredActivities = activities.filter((activity) =>
    `${activity.title} ${activity.category}`
      .toLocaleLowerCase("sq")
      .includes(normalizedQuery),
  );

  return (
    <>
      <header className="site-header">
        <p className="eyebrow">Katalogu i javës</p>
        <h1>Gjej aktivitetin tënd të radhës</h1>
        <p className="intro">
          Ide për të mësuar, krijuar dhe provuar diçka të re.
        </p>
      </header>

      <main>
        <FilterBar value={query} onChange={setQuery} />
        <p className="result-count" aria-live="polite">
          Shfaqen {filteredActivities.length} nga {activities.length} aktivitete
        </p>

        {filteredActivities.length > 0 ? (
          <ul className="activity-grid">
            {filteredActivities.map((activity) => (
              <li key={activity.id}>
                <ActivityCard activity={activity} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state" role="status">
            Nuk u gjet asnjë aktivitet. Provo një fjalë tjetër.
          </p>
        )}
      </main>

      <footer>
        <p>Aktivitete për të gjithë kureshtarët.</p>
      </footer>
    </>
  );
}
