'use client';

import { FC, useEffect, useRef, useState } from 'react';
import MaterialAccountBox from '@nekomi/icons/MaterialAccountBox.js';
import MaterialBackup from '@nekomi/icons/MaterialBackup.js';
import MaterialEdit from '@nekomi/icons/MaterialEdit.js';
import MaterialLink from '@nekomi/icons/MaterialLink.js';
import MaterialSettings from '@nekomi/icons/MaterialSettings.js';
import { EmitErrorNotification, EmitSuccessNotification, EmitWarningNotification } from '@nekomi/ui/shared/ui/Notifications';
import { StyledAvatar } from '@nekomi/ui/shared/ui/StyledAvatar';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import { Text2XL, TextMD, TextXL } from '@nekomi/ui/shared/ui/StyledText';
import { StyledTooltip } from '@nekomi/ui/shared/ui/StyledTooltip';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import Routes from '~/routes';
import { useAppDispatch, useAppSelector } from '~/shared/hooks/redux';
import API from '~/shared/lib/api';
import cn from '~/shared/utilities/classnames';
import { HandleClientNormalizedError } from '~/shared/utilities/handle-normalized-errors';

import { ReportButton } from '../../shared/components/Report';
import { ROLE_PERMISSION_ENUM, TTeam, TUserMinified } from '../../shared/lib/api/api-types';
import { copyToClipboard } from '../../shared/lib/csr-lib';
import userSlice from '../../shared/store/reducers/userSlice';



interface IProps {
  type: 'user_profile' | 'user_settings' | 'user_lib' | 'dubber_profile' | 'dubber_settings'

  user?: TUserMinified
  dubber?: TTeam
}

interface IEntityAvatarProps {
  avatarUrl: string
  initials: string

  isEdit?: boolean
  entityType?: 'user' | 'dubber'
  className?: string

  /** User / Dubber ID */
  entityId?: string
}

interface IEntityCoverProps {
  bannerUrl: string

  isEdit?: boolean
  entityType?: 'user' | 'dubber'

  /** User / Dubber ID */
  entityId?: string
}



/** 
 * Entity (user / team) layout
 * 
 * @scss nk-el
 */
const EntityLayout: FC<IProps> = ({ type, dubber, user }) => {
  const pathname = usePathname();
  const currentUser = useAppSelector(state => state.user);

  const [isLinkCopied, setIsLinkCopied] = useState(false);

  const isUser = Boolean(user);
  const isDubber = Boolean(dubber);

  const initials = user?.username ?? dubber?.name ?? '';
  const avatarUrl = user?.avatar ?? dubber?.avatar ?? '';
  const coverUrl = user?.cover ?? dubber?.cover ?? '';
  const entityId = user?.id ?? dubber?.id ?? '';
  const entityType = user ? 'user' : dubber ? 'dubber' : 'user';
  const isEdit = type === 'dubber_settings' || type === 'user_settings';

  const profileUrl = user ? Routes.user.path({ username: user.username }) : dubber ? Routes.team.path({ slug: dubber.slug }) : '#';
  const settingsUrl = user ? Routes.user_settings.path({ username: user.id }) : dubber ? Routes.team_settings.path({ slug: dubber.slug }) : '#';

  const canEditUser = currentUser.permissions.includes(ROLE_PERMISSION_ENUM['sys:absolute']) || user?.id === currentUser.id /* || currentUser.permissions.includes('admin') */;
  const canEditDubber = currentUser.permissions.includes(ROLE_PERMISSION_ENUM['sys:absolute']); /* || currentUser.permissions.includes('admin') */ /* || dubber?.members.find(el => el.id === currentUser.id)?.role === 'leader'; */
  const showSettings = isUser ? canEditUser : isDubber ? canEditDubber : false;



  function copyLink() {
    copyToClipboard(window.location.href);
    setIsLinkCopied(true);

    EmitSuccessNotification({ title: 'Посилання на команду скопійовано в буфер обміну' });

    setTimeout(() => {
      setIsLinkCopied(false);
    }, 3000);
  }




  return <section className="wrapper relative pt-[16px] sm:pt-[var(--header-height)] gap-0">
    <EntityCover bannerUrl={coverUrl} isEdit={isEdit} entityId={entityId} entityType={entityType} />

    <div className="flex items-end gap-[24px] relative px-[16px] max-md:flex-col max-md:items-start max-md:gap-[8px]">
      <div className="w-[256px] h-[128px] flex-shrink-0 max-lg:h-[64px] max-lg:w-[128px]">
        <EntityAvatar avatarUrl={avatarUrl} initials={initials} isEdit={isEdit} entityId={entityId} entityType={entityType} className="!absolute bottom-0 max-md:-top-[64px]" />
      </div>

      <div className="w-full flex items-center justify-between gap-[24px] pb-[24px] max-lg:pb-[4px] max-lg:pt-[12px] max-md:p-0">
        <div className="flex flex-col gap-[8px] max-lg:gap-[4px]">
          <Text2XL tag="h1" text={user?.username ?? dubber?.name ?? ''} className={cn(`text-[32px]`)} lineClamp={1} bold color="text" />
          {isDubber && <TextXL tag="h2" text={`@${dubber?.slug}`} color="var(--colors-text-muted)" lineClamp={1} />}
        </div>

        <div className="flex items-center gap-[4px]">
          {/* Settings */}
          {(type === 'dubber_profile' || type === 'user_profile') && showSettings && <StyledTooltip content="Налаштування">
            <Link href={settingsUrl}>
              <StyledButton size="md" color="default" className="nk-el-action">
                <MaterialSettings size={24} className="nk-el-action_icon" />
              </StyledButton>
            </Link>
          </StyledTooltip>}

          {/* Copy link */}
          {(type === 'dubber_profile' || type === 'user_profile' || type === 'user_lib') && <StyledTooltip content={isLinkCopied ? 'Посилання скопійовано!' : 'Скопіювати посилання'}>
            <StyledButton size="md" color="default" className={cn(`nk-el-action`, isLinkCopied && 'nk-el-action--succeed')} disabled={isLinkCopied} onClick={copyLink}>
              <MaterialLink size={24} className="nk-el-action_icon" />
            </StyledButton>
          </StyledTooltip>}

          {/* Back to profile */}
          {(type === 'dubber_settings' || type === 'user_settings' || type === 'user_lib') && <StyledTooltip content="В профіль">
            <Link href={profileUrl}>
              <StyledButton size="md" color="default" className="nk-el-action">
                <MaterialAccountBox size={24} className="nk-el-action_icon" />
              </StyledButton>
            </Link>
          </StyledTooltip>}
        </div>
      </div>
    </div>
  </section>;
};



const EntityAvatar: FC<IEntityAvatarProps> = ({ avatarUrl: initialAvatarUrl, entityId, entityType, isEdit, className, initials }) => {
  const user = useAppSelector(state => state.user);
  const dispatch = useAppDispatch();

  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl);
  const [isDrag, setIsDrag] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileSelectRef = useRef<HTMLButtonElement>(null);



  function focusFileSelect() {
    const input = fileInputRef.current;
    if (!input) return;

    input.value = '';
    input.click();
  }

  function handleFileChange() {
    const input = fileInputRef.current;
    if (!input) return console.error(`[dev]: Input not provided to function`);

    const file = input.files && input.files[0];
    if (!file) return EmitWarningNotification({ title: 'Аватар не обрано' });

    uploadFile(file);
  }

  async function uploadFile(file: File) {
    if (!entityId) return console.error(`[dev]: Entity id is not provided to the component`);

    let url: string;

    try {
      EmitSuccessNotification({ title: 'Завантажуємо аватар...', description: file.name });

      if (entityType === 'user') {
        const uploadRes = await API.User.uploadAvatarOrCover(entityId, file, 'avatar');
        if (!uploadRes.success) return HandleClientNormalizedError(uploadRes.error);

        url = uploadRes.response.data.url;

        dispatch(userSlice.actions.reducer({
          ...user,
          avatar: url
        }));
      } else if (entityType === 'dubber') {
        const uploadRes = await API.Team.uploadAvatarOrCover(entityId, file, 'avatar');
        if (!uploadRes.success) return HandleClientNormalizedError(uploadRes.error);

        url = uploadRes.response.data.url;
      } else {
        return console.error(`[dev]: Entity type cannot be handled (${entityType})`);
      }

      setAvatarUrl(url);

      EmitSuccessNotification({ title: 'Аватар оновлено', description: file.name });
    } catch (e) {
      console.error(e);

      EmitErrorNotification({ title: 'Щось пішло не так ...' });
    }
  }




  // Handle drag and dtop
  useEffect(() => {
    if (!isEdit) return;

    const select = fileSelectRef.current;
    if (!select) return console.error(`[dev]: File select is not provided`);

    select.addEventListener('dragover', e => {
      e.preventDefault();
      setIsDrag(true);

      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    });

    select.addEventListener('dragend', () => setIsDrag(false));
    select.addEventListener('dragleave', () => setIsDrag(false));

    select.addEventListener('drop', e => {
      e.preventDefault();
      setIsDrag(false);

      const file = e.dataTransfer?.files[0];
      if (!file) return EmitWarningNotification({ title: 'Файл не обрано' });

      uploadFile(file);
    });
  }, []);



  return <div className={cn(`relative w-[256px] h-[256px] rounded-[4px] overflow-hidden shrink-0 max-lg:w-[128px] max-lg:h-[128px]`, className)}>
    <StyledAvatar src={avatarUrl} width="100%" height="100%" alt="Avatar" name={initials} borderRadius={4} />

    {/* Edit layout */}
    {isEdit && <>
      <input type="file" accept=".png,.jpg,.webp" style={{ display: 'none' }} ref={fileInputRef} onChange={handleFileChange} />

      <button className="w-[32px] h-[32px] flex justify-center items-center rounded-[32px] absolute top-[8px] right-[8px] opacity-[.5] bg-dark-primary">
        <MaterialEdit size={16} color="#fff" />
      </button>

      <button className={cn(`cui-ub-upload`, isDrag && 'cui-ub-upload--visible')} onClick={focusFileSelect} ref={fileSelectRef}>
        <MaterialBackup size={64} color="#fff" />

        <div className="flex flex-col items-center gap-[8px]">
          <TextMD text="завантажити" className="text-[24px] uppercase" bold />
          <TextMD text=".png .jpg .webp, до 1го мегабайта" className="text-[14px]" />
          <TextMD text="Рекомендований розмір: 256х256" className="text-[12px]" />
        </div>
      </button>
    </>}
  </div>;
};

const EntityCover: FC<IEntityCoverProps> = ({ bannerUrl: initialBannerUrl, isEdit, entityId, entityType }) => {
  const [bannerUrl, setBannerUrl] = useState(initialBannerUrl);
  const [isDrag, setIsDrag] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileSelectRef = useRef<HTMLButtonElement>(null);



  function focusFileSelect() {
    const input = fileInputRef.current;
    if (!input) return;

    input.value = '';
    input.click();
  }

  function handleFileChange() {
    const input = fileInputRef.current;
    if (!input) return console.error(`[dev]: Input not provided to function`);

    const file = input.files && input.files[0];
    if (!file) return EmitWarningNotification({ title: 'Банер не обрано' });

    uploadFile(file);
  }

  async function uploadFile(file: File) {
    if (!entityId) return console.error(`[dev]: Entity id is not provided to the component`);

    let url: string;

    try {
      EmitSuccessNotification({ title: 'Завантажуємо банер...', description: file.name });

      if (entityType === 'user') {
        const uploadRes = await API.User.uploadAvatarOrCover(entityId, file, 'cover');
        if (!uploadRes.success) return HandleClientNormalizedError(uploadRes.error);

        url = uploadRes.response.data.url;
      } else if (entityType === 'dubber') {
        const uploadRes = await API.Team.uploadAvatarOrCover(entityId, file, 'cover');
        if (!uploadRes.success) return HandleClientNormalizedError(uploadRes.error);

        url = uploadRes.response.data.url;
      } else {
        return console.error(`[dev]: Entity type cannot be handled (${entityType})`);
      }

      setBannerUrl(url);

      EmitSuccessNotification({ title: 'Банер оновлено', description: file.name });
    } catch (e) {
      console.error(e);

      EmitErrorNotification({ title: 'Щось пішло не так ...' });
    }
  }



  // Handle drag and dtop
  useEffect(() => {
    if (!isEdit) return;

    const select = fileSelectRef.current;
    if (!select) return console.error(`[dev]: File select is not provided`);

    select.addEventListener('dragover', e => {
      e.preventDefault();
      setIsDrag(true);

      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    });

    select.addEventListener('dragend', () => setIsDrag(false));
    select.addEventListener('dragleave', () => setIsDrag(false));

    select.addEventListener('drop', e => {
      e.preventDefault();
      setIsDrag(false);

      const file = e.dataTransfer?.files[0];
      if (!file) return EmitWarningNotification({ title: 'Банер не обрано' });

      uploadFile(file);
    });
  }, []);



  return <div className="w-full h-fit aspect-[3.8] relative rounded-[4px] overflow-hidden max-h-[500px] min-h-[250px]">
    <StyledImage src={bannerUrl} width="100%" height="100%" alt={`Team banner`} borderRadius={4} />

    {/* Edit layout */}
    {isEdit && <>
      <input type="file" accept=".png,.jpg,.webp" style={{ display: 'none' }} ref={fileInputRef} onChange={handleFileChange} />

      <div className="w-[32px] h-[32px] flex justify-center items-center rounded-[32px] absolute top-[16px] right-[16px] opacity-[.5] bg-dark-primary">
        <MaterialEdit size={16} color="#fff" />
      </div>

      <button className={cn(`cui-ub-upload`, isDrag && 'cui-ub-upload--visible')} onClick={focusFileSelect} ref={fileSelectRef}>
        <MaterialBackup size={128} color="#fff" className="max-xl:w-[64px] max-xl:h-[64px]" />

        <div className="flex flex-col items-center gap-[8px]">
          <TextMD text="завантажити" className="text-[32px] uppercase" bold />
          <TextMD text=".png .jpg .webp, до 2х мегабайтів" />
          <TextMD text="Рекомендований розмір: 1920x500" />
        </div>
      </button>
    </>}

    {/* Report button */}
    {!isEdit && <ReportButton className="!absolute top-[8px] right-[8px] opacity-[.5] duration-200 hover:opacity-100 focus-visible:opacity-100" type="icon" text="Надіслати скаргу" />}
  </div>;
};

export default EntityLayout;