import React, {CSSProperties} from "react";
import {Container, Typography} from "@mui/material";
import {env} from "./Env";


const footer: CSSProperties = {
	backgroundColor: '#ebebeb',
	paddingTop: '10px',
	marginTop: '10px',

};

const flexFooter: CSSProperties = {
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'stretch',
};

const colum: CSSProperties = {
	flexGrow: 1,
	color: '#555',
};

export const Footer: React.FC = () => {
	return (
		<footer style={footer}>
			<Container maxWidth="xl">
				<div style={flexFooter}>
					<div style={colum}>
						<Typography variant="body2" color="textSecondary">
							Never give up!<br/>
							Never surrender!<br/>
						</Typography>
					</div>
					<div style={colum}>
						<Typography variant="body2" color="textSecondary" align="right">
							Copyright &#169; Michael Neuweiler {new Date().getFullYear()}
						</Typography>
						<div>Backend URL: {env.REACT_APP_API_URL}</div>
					</div>
				</div>
			</Container>
		</footer>
	);
}
