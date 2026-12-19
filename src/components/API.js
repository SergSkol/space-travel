import axios from 'axios';
import {
  getRocketsRequestAction,
  getRocketsAction,
  getRocketsFailureAction,
} from '../redux/rockets/rockets';
import {
  getMissionsRequestAction,
  getMissionsAction,
  getMissionsFailureAction,
} from '../redux/missions/missions';

const ROCKETS_URL = 'https://ll.thespacedevs.com/2.2.0/config/launcher/?manufacturer__name=SpaceX&mode=detailed&limit=15&format=json';
const MISSIONS_URL = 'https://ll.thespacedevs.com/2.2.0/launch/upcoming/?lsp__name=SpaceX&limit=10&format=json';

const getErrorMessage = (error) => {
  if (error.response) {
    if (error.response.status === 429) {
      return 'API rate limit exceeded. Please try again later.';
    }
    return `API request failed with status ${error.response.status}.`;
  }
  if (error.code === 'ECONNABORTED') {
    return 'API request timed out. Please try again.';
  }
  return error.message || 'Failed to load data from API.';
};

const getRocketsFromAPI = () => async (dispatch, getState) => {
  if (getState().rockets.status === 'loading') {
    return;
  }

  dispatch(getRocketsRequestAction());

  try {
    const response = await axios.get(ROCKETS_URL, { timeout: 15000 });
    const results = Array.isArray(response.data?.results) ? response.data.results : [];
    const rockets = results
      .filter((item) => item.description)
      .map((item) => ({
        id: item.id,
        rocket_name: item.full_name || item.name,
        description: item.description,
        flickr_images: item.image_url ? [item.image_url] : [],
      }));

    dispatch(getRocketsAction(rockets));
  } catch (error) {
    dispatch(getRocketsFailureAction(getErrorMessage(error)));
  }
};

const getMissionsFromAPI = () => async (dispatch, getState) => {
  if (getState().missions.status === 'loading') {
    return;
  }

  dispatch(getMissionsRequestAction());

  try {
    const response = await axios.get(MISSIONS_URL, { timeout: 15000 });
    const results = Array.isArray(response.data?.results) ? response.data.results : [];
    const missions = results
      .filter((launch) => launch.mission)
      .map((launch) => ({
        mission_id: launch.id,
        mission_name: launch.mission.name,
        description: launch.mission.description || 'No description available.',
      }));

    dispatch(getMissionsAction(missions));
  } catch (error) {
    dispatch(getMissionsFailureAction(getErrorMessage(error)));
  }
};

export { getRocketsFromAPI, getMissionsFromAPI };
