import AuthenticationService from "./AuthenticationService";
import http from "./service-base";

class HTTPInterceptor {

	registerAxiosInterceptors() {
		http.interceptors.request.use(
			(config: any) => {
				if (AuthenticationService.isUserLoggedIn() && config.headers) {
					config.headers.authorization = "Bearer " + AuthenticationService.getToken();
					// console.log("adding Token " + config.headers.authorization)
				}
				return config;
			}
		)
	}


}

export default new HTTPInterceptor();
