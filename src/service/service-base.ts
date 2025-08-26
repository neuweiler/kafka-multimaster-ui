import axios from "axios";
import {env} from "../component/common/Env";

export default axios.create({
	baseURL: env.REACT_APP_API_URL,
	headers: {}
});
