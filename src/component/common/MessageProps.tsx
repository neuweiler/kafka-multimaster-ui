import {AlertColor} from "@mui/lab/Alert/Alert";

export interface MessageProps {
	onMessage: (message: string, severity?: AlertColor) => void;
	onChangeTitle: (id: string, values?: any) => void;
}
