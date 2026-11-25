'use client';

import { FC } from 'react';
import MaterialCancel from '@nekomi/icons/MaterialCancel.js';
import MaterialCheckCircle from '@nekomi/icons/MaterialCheckCircle.js';
import MaterialError from '@nekomi/icons/MaterialError.js';
import { ToastContentProps } from 'react-toastify';

import { IDv4 } from '~/shared/utilities/create-id';

import { TriggerNotify } from './Notify';



interface IData {
  title: string
  type: 'success' | 'warn' | 'error'

  message?: string
}

interface INotifyPayload extends Omit<IData, keyof Pick<IData, 'type'>> { }

interface IProps extends ToastContentProps<IData> { }



const Notification: FC<IProps> = (props) => {
  const id = IDv4();
  const { message, title, type } = props.data;

  const duration = type === 'error' ? 6000 : 3000;

  setTimeout(() => {
    try {
      props.closeToast(false);
    } catch (e) {
      // ignore
    }
  }, duration - 200);



  return <div className="w-full bg-dark-bright border border-dark-light flex flex-col gap-[8px] px-[16px] py-[8px] relative">
    <div className={`cui-notify_progressBar w-[2px] h-full absolute bottom-0 left-0 z-[2] cui-notify_progressBar--${type}`} id={id}></div>

    <div className="flex items-center gap-[16px]">
      {type === 'success' && <MaterialCheckCircle size={24} color={`var(--color-info-${type})`} />}
      {type === 'warn' && <MaterialError size={24} color={`var(--color-info-${type})`} />}
      {type === 'error' && <MaterialCancel size={24} color={`var(--color-info-${type})`} />}

      <p className="text-white text-[20px] ">{title}</p>
    </div>

    <p className="text-grey-new  whitespace-pre-wrap">{message}</p>
  </div>;
};



/** @deprecated use EmitSuccessNotification */
export const NotifySuccess = (payload: INotifyPayload) => TriggerNotify<IData>({ data: { ...payload, type: 'success' }, component: props => <Notification {...props} /> });

/** @deprecated use EmitWarningNotification */
export const NotifyWarn = (payload: INotifyPayload) => TriggerNotify<IData>({ data: { ...payload, type: 'warn' }, component: props => <Notification {...props} /> });

/** @deprecated use EmitErrorNotification */
export const NotifyError = (payload: INotifyPayload) => TriggerNotify<IData>({ data: { ...payload, type: 'error' }, component: props => <Notification {...props} /> });
