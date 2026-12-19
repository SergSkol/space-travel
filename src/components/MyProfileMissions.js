import React from 'react';
import { useSelector } from 'react-redux';

const MyProfileMissions = () => {
  const missions = useSelector((state) => state.missions.items);
  const joinedMissions = missions.filter((mission) => mission.reserved);

  return (
    <div className="myProfileMissions">
      <h3 className="myMissionsHeader">My Missions</h3>
      {joinedMissions.length === 0 ? (
        <p className="emptyMessage">No missions joined yet.</p>
      ) : (
        <ul className="myMissionsList">
          {joinedMissions.map((filteredMission) => (
            <li className="myMissionItem" key={filteredMission.mission_id}>
              {filteredMission.mission_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyProfileMissions;
