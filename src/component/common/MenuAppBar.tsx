import React, {CSSProperties, useState} from 'react';
import {LOCALES} from "../../i18n/locales";
import translate from "../../i18n/translate";
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircle from '@mui/icons-material/AccountCircle';
import LanguageIcon from '@mui/icons-material/Language';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import {FormattedMessage} from "react-intl";
import AuthenticationService from "../../service/AuthenticationService";
import {RoleType} from "../../model/RoleType";
import {rootNavigate} from "../../CustomRouter";
import {Container} from "@mui/material";
import {display} from "@mui/system";
import {env} from "./Env";

interface Props {
	userLoggedIn: boolean;
	title: any;

	onLogout(): void;

	onLocaleChange(locale: string): void;
}

const MenuAppBar: React.FC<Props> = ({userLoggedIn, title, onLogout, onLocaleChange}) => {
	const [navAnchorEl, setNavAnchorEl] = useState(null);
	const [localeAnchorEl, setLocaleAnchorEl] = useState(null);
	const [accountAnchorEl, setAccountAnchorEl] = useState(null);
	const navMenuOpen = Boolean(navAnchorEl);
	const localeMenuOpen = Boolean(localeAnchorEl);
	const accountMenuOpen = Boolean(accountAnchorEl);
	const role = AuthenticationService.getRole()

	const handleNavMenuOpen = (event: any) => {
		setNavAnchorEl(event.currentTarget);
	};

	const handleLocaleMenuOpen = (event: any) => {
		setLocaleAnchorEl(event.currentTarget);
	};

	const handleAccountMenuOpen = (event: any) => {
		setAccountAnchorEl(event.currentTarget);
	};

	const handleNavMenuClose = () => {
		setNavAnchorEl(null);
	};

	const handleLocaleMenuClose = () => {
		setLocaleAnchorEl(null);
	};

	const handleAccountMenuClose = () => {
		setAccountAnchorEl(null);
	};

	const handleNav = (target: string) => {
		handleNavMenuClose();
		rootNavigate('/' + target);
	}

	const handleLocale = (locale: string) => {
		handleLocaleMenuClose();
		onLocaleChange(locale);
	};

	const handleLogout = () => {
		handleAccountMenuClose();
		onLogout();
	}

	const NavMenu: React.FC = () => (
		<Menu
			id="menu-nav"
			anchorEl={navAnchorEl}
			anchorOrigin={{vertical: 'top', horizontal: 'left'}}
			keepMounted
			transformOrigin={{vertical: 'top', horizontal: 'right'}}
			open={navMenuOpen}
			onClose={handleNavMenuClose}
		>
			<MenuItem onClick={() => handleNav('')}>{translate('navigation.editItem')}</MenuItem>
			<MenuItem onClick={() => handleNav('dummy')}>{translate('navigation.dummy')}</MenuItem>
		</Menu>
	);

	const LocaleMenu: React.FC = () => (
		<Menu
			id="menu-locale"
			anchorEl={localeAnchorEl}
			anchorOrigin={{vertical: 'top', horizontal: 'right'}}
			keepMounted
			transformOrigin={{vertical: 'top', horizontal: 'right'}}
			open={localeMenuOpen}
			onClose={handleLocaleMenuClose}
		>
			<MenuItem onClick={() => handleLocale(LOCALES.ENGLISH)}>English</MenuItem>
			<MenuItem onClick={() => handleLocale(LOCALES.GERMAN)}>Deutsch</MenuItem>
			<MenuItem onClick={() => handleLocale(LOCALES.FRENCH)}>Fran&ccedil;ais</MenuItem>
			<MenuItem onClick={() => handleLocale(LOCALES.ITALIAN)}>Italiano</MenuItem>
		</Menu>
	);

	const AccountMenu: React.FC = () => (
		<Menu
			id="menu-account"
			anchorEl={accountAnchorEl}
			anchorOrigin={{vertical: 'top', horizontal: 'right'}}
			keepMounted
			transformOrigin={{vertical: 'top', horizontal: 'right'}}
			open={accountMenuOpen}
			onClose={handleAccountMenuClose}
		>
			{/*<MenuItem disabled onClick={handleAccountMenuClose}>My account</MenuItem>*/}
			<MenuItem onClick={() => handleLogout()}>{translate('logout')}</MenuItem>
		</Menu>
	);

	const config: CSSProperties = {
		float: "right",
		padding: 0,
	};

	const logo: CSSProperties = {
		position: 'absolute',
		right: '30px',
		height: '40px',
		top: '10px',
	};

	return (
		<React.Fragment>
			<AppBar>
				<Toolbar sx={{ backgroundColor: env.REACT_APP_MENU_COLOR }}>
					<IconButton
						edge="start"
						color="inherit"
						aria-label="navigation menu"
						aria-controls="menu-appbar"
						aria-haspopup="true"
						onClick={handleNavMenuOpen}
						size="large">
						<MenuIcon/>
					</IconButton>

					<Typography variant="h6">
						{!title.id ? '' : <FormattedMessage id={title.id} values={title.values}/>}
					</Typography>

					<Container style={config}>
						<IconButton
							aria-label="language menu"
							aria-controls="menu-appbar"
							aria-haspopup="true"
							onClick={handleLocaleMenuOpen}
							color="inherit"
							size="large">
							<LanguageIcon/>
						</IconButton>

						{userLoggedIn && (
							<IconButton
								aria-label="account menu"
								aria-controls="menu-appbar"
								aria-haspopup="true"
								onClick={handleAccountMenuOpen}
								color="inherit"
								size="large">
								<AccountCircle/>
							</IconButton>
						)}
					</Container>
					<Container>
						<a href="https://www.neuweiler.org/">
							<img style={logo} src="/images/logo.svg" alt={'Logo'}/>
						</a>
					</Container>
				</Toolbar>
			</AppBar>
			<NavMenu/>
			<LocaleMenu/>
			<AccountMenu/>
		</React.Fragment>
	);
}

export default MenuAppBar;
