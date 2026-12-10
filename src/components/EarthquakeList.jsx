
import React from 'react';
import './EarthquakeList.css';

function EarthquakeList({ earthquakes = [] }) {

  // مرتب‌سازی زلزله‌ها از جدیدترین به قدیمی‌ترین
  const sortedEarthquakes = [...earthquakes].sort(
    (a, b) => new Date(b.time) - new Date(a.time)
  );

  // محاسبه تعداد زلزله‌ها
  const totalCount = earthquakes.length;

  // محاسبه بیشترین بزرگی زلزله
  const maxMagnitude = earthquakes.length > 0
    ? Math.max(...earthquakes.map(item => Number(item.magnitude) || 0))
    : 0;

  return (
    <div className="earthquake-container">

      <h2>فهرست زلزله‌های اخیر</h2>

      <div className="earthquake-stats">

        <div className="stat-card">
          <span>تعداد کل زلزله‌ها</span>
          <strong>{totalCount}</strong>
        </div>

        <div className="stat-card">
          <span>بیشترین بزرگی</span>
          <strong>{maxMagnitude}</strong>
        </div>

      </div>

      {sortedEarthquakes.length === 0 ? (

        <p className="empty-message">
          در حال حاضر اطلاعاتی برای نمایش وجود ندارد.
        </p>

      ) : (

        <div className="earthquake-items">

          {sortedEarthquakes.map((earthquake, index) => (

            <div className="earthquake-item" key={earthquake.id || index}>

              <div>
                <strong>بزرگی {earthquake.magnitude}</strong>
                <p>{earthquake.location}</p>
              </div>

              <span>
                {new Date(earthquake.time).toLocaleString('fa-IR')}
              </span>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default EarthquakeList;
