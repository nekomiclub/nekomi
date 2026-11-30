import MaterialCheckCircle from '@nekomi/icons/MaterialCheckCircle.js';
import MaterialEmergencyHome from '@nekomi/icons/MaterialEmergencyHome.js';
import MaterialError from '@nekomi/icons/MaterialError.js';
import MaterialInfo from '@nekomi/icons/MaterialInfo.js';

import { EmitNotification, INotifyToastProps } from './Notifications';



type IStyledNotificationProps = Omit<INotifyToastProps, 'color' | 'iconLeading'>



export const EmitDefaultNotification = (props: IStyledNotificationProps) => EmitNotification({ ...props, color: 'default', iconLeading: <MaterialInfo /> });
export const EmitSuccessNotification = (props: IStyledNotificationProps) => EmitNotification({ ...props, color: 'success', iconLeading: <MaterialError /> });
export const EmitWarningNotification = (props: IStyledNotificationProps) => EmitNotification({ ...props, color: 'warning', iconLeading: <MaterialEmergencyHome /> });
export const EmitErrorNotification = (props: IStyledNotificationProps) => EmitNotification({ ...props, color: 'error', iconLeading: <MaterialCheckCircle /> });