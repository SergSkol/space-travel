import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getMissionsFromAPI } from './API';
import { joinMissionAction, leaveMissionAction } from '../redux/missions/missions';

const Missions = () => {
  const dispatch = useDispatch();
  const { items: missions, status, error } = useSelector((state) => state.missions);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(getMissionsFromAPI());
    }
  }, [dispatch, status]);

  if (status === 'loading' || status === 'idle') {
    return <p className="statusMessage">Loading missions...</p>;
  }

  if (status === 'failed') {
    return (
      <div className="statusMessage statusError">
        <p>{`Failed to load missions: ${error}`}</p>
        <button
          type="button"
          className="retryBtn"
          onClick={() => dispatch(getMissionsFromAPI())}
        >
          Retry
        </button>
      </div>
    );
  }

  if (missions.length === 0) {
    return <p className="statusMessage">No missions found.</p>;
  }

  return (
    <div className="missionsList">
      <div className="missionHeader">
        <div className="missionHeadName">Mission</div>
        <div className="missionHeadDescr">Description</div>
        <div className="missionHeadStatus">Status</div>
        <div className="missionHeadBtn" />
      </div>
      {missions.map((mission) => (
        <div className="missionRow" key={mission.mission_id}>
          <div className="missionName">{mission.mission_name}</div>
          <div className="missionDescr">{mission.description}</div>
          <div>
            {mission.reserved
              ? <span className="missionStatusTrue">Active Member</span>
              : <span className="missionStatusFalse">NOT A MEMBER</span>}
          </div>
          <div className="missionBtnContainer">
            {mission.reserved
              ? (
                <button
                  type="button"
                  className="missionBtnLeave"
                  onClick={() => dispatch(leaveMissionAction(mission.mission_id))}
                >
                  Leave Mission
                </button>
              )
              : (
                <button
                  type="button"
                  className="missionBtnJoin"
                  onClick={() => dispatch(joinMissionAction(mission.mission_id))}
                >
                  Join Mission
                </button>
              )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Missions;
