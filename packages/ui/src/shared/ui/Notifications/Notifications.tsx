'use client';

import { FC, ReactNode, useEffect } from 'react';
import MaterialClose from '@nekomi/icons/MaterialClose.js';
import { toast, ToastContainer, ToastContentProps } from 'react-toastify';

import cn from '#ui/shared/utilities/clsx.js';

import { StyledButton } from '../StyledButton';
import { TextMD, TextSM } from '../StyledText';



export type INotifyToastProps = {
  title: string
  description?: string
  iconLeading?: ReactNode

  color?: 'default' | 'success' | 'warning' | 'error'
}



/** Notification toast emitter */
export const EmitNotification = (data: INotifyToastProps) => {
  return toast(<NotificationToast {...data} />, {
    className: cn(`nkb-notify nkb-notify-content--${data.color ?? 'default'}`),
    hideProgressBar: true,
    pauseOnHover: false,
    pauseOnFocusLoss: false,
    customProgressBar: true, // Disable auto close
    closeButton: false,
    theme: 'colored'
  });
};



/** 
 * Notify toast
 * 
 * @scss nkb-notify
 * @storybook ui/notifications
 */
const NotificationToast = (props: Partial<ToastContentProps> & INotifyToastProps) => {
  useEffect(() => {
    setTimeout(() => {
      if (props.closeToast) props.closeToast();
    }, 5_000);
  }, []);



  return <>
    <div className={cn(`nkb-notify-content`)}>
      {props.iconLeading && <span className="nkb-notify-content_icon">
        {props.iconLeading}
      </span>}

      <TextMD text={props.title} color="var(--toastify-toast-fg-color)" className="nkb-notify-content_title" />

      {props.description && <TextSM text={props.description} color="var(--toastify-toast-fg-color)" />}
    </div>

    <StyledButton size="sm" color="inline" icon iconLeading={<MaterialClose />} className="nkb-notify-content_close" onClick={() => props.closeToast!()} />
  </>;
};

export default NotificationToast;



/** 
 * Notification toasts container
 * 
 * @scss nkb-notify-container
 */
export const NotificationsContainer: FC = () => {
  return <ToastContainer className={`nkb-notify-container`} position="bottom-right" />;
};