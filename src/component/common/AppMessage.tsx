import React from 'react';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import {AlertColor} from "@mui/material/Alert/Alert";


interface Props {
	message: string;
	severity?: AlertColor;
}

export const AppMessage: React.FC<Props> = ({message, severity}) => {
	const [open, setOpen] = React.useState(false);

	React.useEffect(() => {
		if (message && message.length > 0)
			setOpen(true);
	}, [message]);

	const handleClose = () => {
		setOpen(false);
	};

	return (
		<Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
			<MuiAlert elevation={6} variant="filled" severity={severity ? severity : "success"}>
				{message}
			</MuiAlert>
		</Snackbar>
	);
}
