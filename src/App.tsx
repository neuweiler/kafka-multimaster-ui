import './App.css';
import React, {CSSProperties, useState} from "react";
import I18nProvider from "./i18n/i18nProvider";
import {LOCALES} from "./i18n/locales";
import AppRouter from "./AppRouter";
import {Container} from "@mui/material";
import Box from "@mui/material/Box";
import AuthenticationService from "./service/AuthenticationService";
import MenuAppBar from "./component/common/MenuAppBar";
import {AppMessage} from "./component/common/AppMessage";
import {Footer} from "./component/common/Footer";
import {Header} from "./component/common/Header";
import {AlertColor} from "@mui/lab/Alert/Alert";

const SESSION_LOCALE = 'locale';

const menuBar: CSSProperties = {
	position: 'relative',
	zIndex: 2
};
const App: React.FC = () => {
	const [locale, setLocale] = useState(localStorage.getItem(SESSION_LOCALE) || LOCALES.ENGLISH);
	const [message, setMessage] = useState({message: '', severity: "success" as AlertColor | undefined});
	const [title, setTitle] = useState({id: '', values: undefined});
	const [dummy, setDummy] = useState(0);
	const userLoggedIn = AuthenticationService.isUserLoggedIn()

	const updateView = () => {
		setDummy(dummy + 1); // redraw component
	}

	const handleLogout = () => {
		AuthenticationService.logout();
		updateView();
	}

	const handleLocale = (locale: string) => {
		setLocale(locale);
		localStorage.setItem(SESSION_LOCALE, locale);
		updateView();
	}


	return (
		// @ts-ignore
		<I18nProvider locale={locale}>
			<div>
				<Header/>
				<Container style={menuBar} maxWidth="xl">

					<MenuAppBar userLoggedIn={userLoggedIn} title={title} onLogout={handleLogout}
								onLocaleChange={handleLocale}/>
					<Box my={4} height={'100%'} minHeight={500}>
						{userLoggedIn &&
							<AppRouter languageChanged={dummy} onMessage={(message, severity) => setMessage({
								message, severity
							})}

                               onChangeTitle={(id, values) => setTitle({
                                   id: id,
                                   values: values
                               })}/>}

						<AppMessage message={message.message} severity={message.severity}/>
					</Box>
				</Container>
				<Footer/>
			</div>
		</I18nProvider>
	)
}

export default App;
