const initialState = {
  items: [],
  status: 'idle',
  error: null,
};

const GET_ROCKETS_REQUEST = 'space-travel/rockets/GET_ROCKETS_REQUEST';
const GET_ROCKETS_SUCCESS = 'space-travel/rockets/GET_ROCKETS_SUCCESS';
const GET_ROCKETS_FAILURE = 'space-travel/rockets/GET_ROCKETS_FAILURE';
const RESERVE_ROCKET = 'space-travel/rockets/RESERVE_ROCKET';
const CANCEL_ROCKET = 'space-travel/rockets/CANCEL_ROCKET';

const changeStatus = (items, id, newStatus) => items.map((item) => {
  if (item.id !== id) return item;
  return { ...item, reserved: newStatus };
});

// Reducer
export default function rocketsReducer(state = initialState, action = {}) {
  switch (action.type) {
    case GET_ROCKETS_REQUEST:
      return { ...state, status: 'loading', error: null };
    case GET_ROCKETS_SUCCESS:
      return { items: action.rockets, status: 'succeeded', error: null };
    case GET_ROCKETS_FAILURE:
      return { ...state, status: 'failed', error: action.error };
    case RESERVE_ROCKET:
      return { ...state, items: changeStatus(state.items, action.id, true) };
    case CANCEL_ROCKET:
      return { ...state, items: changeStatus(state.items, action.id, false) };
    default:
      return state;
  }
}

// Action Creators
export function getRocketsRequestAction() {
  return { type: GET_ROCKETS_REQUEST };
}

export function getRocketsAction(rockets) {
  return { type: GET_ROCKETS_SUCCESS, rockets };
}

export function getRocketsFailureAction(error) {
  return { type: GET_ROCKETS_FAILURE, error };
}

export function reserveRocketAction(id) {
  return { type: RESERVE_ROCKET, id };
}

export function cancelRocketAction(id) {
  return { type: CANCEL_ROCKET, id };
}
