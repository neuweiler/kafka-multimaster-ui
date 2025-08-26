import {FormattedMessage} from "react-intl";

export const translate: React.FC<string> = (id) => (
	<FormattedMessage id={id}/>
)

export default translate;
