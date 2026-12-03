// const API_HOST = 'https://5000-agqxwkumtdjpa7snthbdfbdfa4.instabox.tech';
// const API_HOST = 'https://note-app-production-992a.up.railway.app';
const API_HOST = 'https://fulfilling-acceptance-production-be7d.up.railway.app';
// const API_HOST = 'https://l09msr0d-5001.usw2.devtunnels.ms';
const API_BASE_URL = `${API_HOST}/api`;

const getConfig = () => ({
  SERVER_BASE_URL: API_HOST,
  API_BASE_URL,
  IS_DOCKER: false,
});

export default getConfig();
