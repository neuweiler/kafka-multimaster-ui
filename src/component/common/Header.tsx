import React, {CSSProperties} from "react";

const header: CSSProperties = {
	marginBottom: '-80px',
};

const bannerDiv: CSSProperties = {
	width: '100%',
	height: '200px'
};

const banner: CSSProperties = {
	width: '100%',
	height: '150px',
	backgroundPosition: 'center',
	backgroundSize: 'cover',
	objectFit: 'cover',
};

export const Header: React.FC = () => (
	<div style={header}>
		<div style={bannerDiv}>
			<img style={banner} src="/images/header.png" alt={'Background'}/>
		</div>
	</div>
)
