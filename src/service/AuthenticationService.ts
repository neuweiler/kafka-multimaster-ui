import {RoleType} from "../model/RoleType";

class AuthenticationService {

	doLogin() {
		// TODO implement
	}

	getRole(): RoleType | undefined {
		return RoleType.ADMIN; // TODO implement
	}

	getToken(): (string | undefined) {
		return "" // TODO implement
	}

	logout(): void {
		// TODO implement
	}

	isUserLoggedIn(): boolean {
		return true; //TODO remove
//        const token = this.getToken();
//        return !!token && this.isTokenValid(token);
	}

	isTokenValid(token: string) {
		try {
			const decoded = JSON.parse(atob(token.split('.')[1]));
			if (decoded.exp > Date.now() / 1000) {
				return true;
			}
		} catch (err) {
		}
		return false;
	}

	getUsername(): string {
		return "myUser" //TODO implement
	}
}

export default new AuthenticationService();
