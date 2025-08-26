import {Route, Routes} from 'react-router-dom'
import React from "react";
import {MessageProps} from "./component/common/MessageProps";
import CustomRouter from "./CustomRouter";
import ItemManager from "./component/item/ItemManager";
import Dummy from "./component/Dummy";

interface Props extends MessageProps {
	languageChanged: number;
}

const AppRouter: React.FC<Props> = ({languageChanged, onMessage, onChangeTitle}) => {
	return (
		<CustomRouter>
			<Routes>
				<Route path="/" element={ <ItemManager />} />
				<Route path="/dummy" element={<Dummy />} />
			</Routes>
		</CustomRouter>
	);
}

export default AppRouter;
