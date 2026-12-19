const initialState = {
  items: [],
  status: 'idle',
  error: null,
};

const GET_MISSIONS_REQUEST = 'space-travel/missions/GET_MISSIONS_REQUEST';
const GET_MISSIONS_SUCCESS = 'space-travel/missions/GET_MISSIONS_SUCCESS';
const GET_MISSIONS_FAILURE = 'space-travel/missions/GET_MISSIONS_FAILURE';
const JOIN_MISSION = 'space-travel/missions/JOIN_MISSION';
const LEAVE_MISSION = 'space-travel/missions/LEAVE_MISSION';

const changeStatus = (items, id, newStatus) => items.map((item) => {
  if (item.mission_id !== id) return item;
  return { ...item, reserved: newStatus };
});

// Reducer
export default function missionsReducer(state = initialState, action = {}) {
  switch (action.type) {
    case GET_MISSIONS_REQUEST:
      return { ...state, status: 'loading', error: null };
    case GET_MISSIONS_SUCCESS:
      return { items: action.missions, status: 'succeeded', error: null };
    case GET_MISSIONS_FAILURE:
      return { ...state, status: 'failed', error: action.error };
    case JOIN_MISSION:
      return { ...state, items: changeStatus(state.items, action.id, true) };
    case LEAVE_MISSION:
      return { ...state, items: changeStatus(state.items, action.id, false) };
    default:
      return state;
  }
}

// Action Creators
export function getMissionsRequestAction() {
  return { type: GET_MISSIONS_REQUEST };
}

export function getMissionsAction(missions) {
  return { type: GET_MISSIONS_SUCCESS, missions };
}

export function getMissionsFailureAction(error) {
  return { type: GET_MISSIONS_FAILURE, error };
}

export function joinMissionAction(id) {
  return { type: JOIN_MISSION, id };
}

export function leaveMissionAction(id) {
  return { type: LEAVE_MISSION, id };
}
