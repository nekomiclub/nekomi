import { FC } from 'react';
import { IPopupWindowProps, PopupWindow } from 'neko-popup';

import useMixedState from '#ui/shared/hooks/useMixedState.js';
import cn from '#ui/shared/utilities/clsx.js';
import { setterFn, state } from '#ui/shared/utilities/utilities.js';



export type IModalProps = {

} & IPopupWindowProps



/** 
 * Modal
 * 
 * @scss nkb-modal
 * @storybook ui/modal
 */
const Modal: FC<IModalProps> = ({
  isOpen: _isOpen,
  setIsOpen: _setIsOpen,
  className,
  layerClassName,
  ...rest
}) => {
  const isOpen = useMixedState(_isOpen ?? false, _setIsOpen);



  return <PopupWindow
    {...rest}
    className={cn(`nkb-modal`, className)}
    layerClassName={cn(`nkb-modal-backdrop`, layerClassName)}
    isOpen={state(isOpen)}
    setIsOpen={setterFn(isOpen)}
  />;
};

export default Modal;