import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { reserveRocketAction, cancelRocketAction } from '../redux/rockets/rockets';
import { getRocketsFromAPI } from './API';
import fallbackLogo from './planet.png';

const Rockets = () => {
  const dispatch = useDispatch();
  const { items: rockets, status, error } = useSelector((state) => state.rockets);

  if (status === 'loading' || status === 'idle') {
    return <p className="statusMessage">Loading rockets...</p>;
  }

  if (status === 'failed') {
    return (
      <div className="statusMessage statusError">
        <p>{`Failed to load rockets: ${error}`}</p>
        <button
          type="button"
          className="retryBtn"
          onClick={() => dispatch(getRocketsFromAPI())}
        >
          Retry
        </button>
      </div>
    );
  }

  if (rockets.length === 0) {
    return <p className="statusMessage">No rockets found.</p>;
  }

  return (
    <ul className="rocketsList">
      {rockets.map((rocket) => (
        <li className="rocketItem" key={rocket.id}>
          <div>
            <img
              className="rocketImage"
              src={rocket.flickr_images?.[0] || fallbackLogo}
              alt={rocket.rocket_name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = fallbackLogo;
              }}
            />
          </div>
          <div className="rocketDetails">
            <h3 className="rocketName">{rocket.rocket_name}</h3>
            <div>
              {rocket.reserved ? <span className="rocketStatus">Reserved</span> : ''}
              <span className="rocketDescr">{rocket.description}</span>
            </div>
            {rocket.reserved
              ? (
                <button
                  onClick={() => dispatch(cancelRocketAction(rocket.id))}
                  className="rocketBtnCancel"
                  type="button"
                >
                  Cancel Reservation
                </button>
              )
              : (
                <button
                  onClick={() => dispatch(reserveRocketAction(rocket.id))}
                  className="rocketBtnReserve"
                  type="button"
                >
                  Reserve Rocket
                </button>
              )}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Rockets;
