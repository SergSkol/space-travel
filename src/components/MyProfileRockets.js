import React from 'react';
import { useSelector } from 'react-redux';

const MyProfileRockets = () => {
  const rockets = useSelector((state) => state.rockets.items);
  const reservedRockets = rockets.filter((rocket) => rocket.reserved);

  return (
    <div className="myProfileRockets">
      <h3 className="myRocketHeader">My Rockets</h3>
      {reservedRockets.length === 0 ? (
        <p className="emptyMessage">No rockets reserved yet.</p>
      ) : (
        <ul className="myRocketsList">
          {reservedRockets.map((filteredRocket) => (
            <li className="myRocketItem" key={filteredRocket.id}>
              {filteredRocket.rocket_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyProfileRockets;
