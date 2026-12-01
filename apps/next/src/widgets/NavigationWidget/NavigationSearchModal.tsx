'use client';

import { ChangeEvent, FC, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import MaterialAcute from '@nekomi/icons/MaterialAcute.js';
import MaterialCalendarMonth from '@nekomi/icons/MaterialCalendarMonth.js';
import MaterialCloseSmall from '@nekomi/icons/MaterialCloseSmall.js';
import MaterialExpandAll from '@nekomi/icons/MaterialExpandAll.js';
import MaterialGroup from '@nekomi/icons/MaterialGroup.js';
import MaterialPerson from '@nekomi/icons/MaterialPerson.js';
import MaterialSlideshow from '@nekomi/icons/MaterialSlideshow.js';
import MaterialStarHalf from '@nekomi/icons/MaterialStarHalf.js';
import { Modal } from '@nekomi/ui/shared/ui/Modal';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import { StyledMenu, StyledMenuRoot, StyledMenuTrigger } from '@nekomi/ui/shared/ui/StyledMenu';
import { TextMD, TextSM, TextXS } from '@nekomi/ui/shared/ui/StyledText';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Skeleton from 'react-loading-skeleton';
import { useDebounce } from 'use-debounce';

import Routes from '~/routes';
import { NormalizedResponseType, TAnimeSearchResult, TTeamSearchResult, TUser, TUserSearchResult } from '~/shared/lib/api/api-types';
import { forceInputFocus } from '~/shared/lib/csr-lib';
import DTS from '~/shared/services/DTS';
import { StateTuple } from '~/shared/types/types';
import cn from '~/shared/utilities/classnames';
import { NormalizedErrorType } from '~/shared/utilities/normalize-error';
import { getUTC, randomNumber, setter, setterFn, state } from '~/shared/utilities/utilities';

import { getAnimeSearch, getTeamSearch, getUserSearch } from './_utils';



type IProps = {
  modalId: string
}

type SearchStatusType = 'default' | 'found' | 'not_found' | 'loading'
type SearchCategoryType = 'user' | 'team' | 'anime'
type SearchResultType = TTeamSearchResult | TAnimeSearchResult | TUserSearchResult | null



const PlaceholderDictionary: Record<SearchCategoryType, string[]> = {
  anime: ['JuJutsu kaisen', 'атака титанів', 'Цей прекрасний світ, благословенний Богом!: Багряна легенда'],
  team: ['Студія Качур', 'amanogawa', 'dzuski'],
  user: ['@nekomiclub', 'unniiiverse']
};

const SelectCategoryTitleMap: Record<SearchCategoryType, string> = {
  anime: 'Аніме',
  team: 'Команди',
  user: 'Користувачі',
};

const SelectCategoryIconMap: Record<SearchCategoryType, ReactNode> = {
  anime: <MaterialSlideshow />,
  team: <MaterialGroup />,
  user: <MaterialPerson />,
};



/** 
 * Navigation search modal
 * 
 * @scss nk-navh-sm
 */
const NavigationSearchModal: FC<IProps> = (props) => {
  const pathname = usePathname();

  const category = useState<SearchCategoryType>('anime');
  const searchValue = useState('');
  const isModalOpen = useState(false);
  const status = useState<SearchStatusType>('loading');
  const results = useState<SearchResultType[]>([]);

  const [debouncedSearchValue] = useDebounce(state(searchValue), 200);

  const searchPlaceholder = useMemo(() => {
    const dictionary = PlaceholderDictionary[state(category)];

    return dictionary[randomNumber(0, dictionary.length - 1)];
  }, [category[0]]);

  const searchInputRef = useRef<HTMLInputElement>(null);



  const closeModal = () => setter(isModalOpen, false);
  const onSearchValueChange = (e: ChangeEvent<HTMLInputElement>) => setter(searchValue, e.target.value);



  // Close modal on pathname change
  useEffect(() => {
    setter(isModalOpen, false);
  }, [pathname]);

  // Set loading state on start typing
  useEffect(() => {
    if (state(searchValue).length !== 0) setter(status, 'loading');
  }, [state(searchValue)]);

  // Handle search
  useEffect(() => {
    if (debouncedSearchValue.length === 0) return setter(status, 'default');

    const controller = new AbortController();

    (async function () {
      let response: NormalizedResponseType<{
        data: { results: SearchResultType[] }
      }> = { success: false, error: {} as NormalizedErrorType };

      if (state(category) === 'anime') response = await getAnimeSearch(debouncedSearchValue, controller.signal);
      else if (state(category) === 'team') response = await getTeamSearch(debouncedSearchValue, controller.signal);
      else if (state(category) === 'user') response = await getUserSearch(debouncedSearchValue.replace('@', ''), controller.signal);

      const items: SearchResultType[] = response.response?.data.results ?? [];

      if (items.length > 0) setter(status, 'found');
      if (items.length === 0) setter(status, 'not_found');

      setter(results, items);
    })();

    return () => {
      controller.abort();
    };
  }, [state(category), debouncedSearchValue]);

  // Handle on open effects
  useEffect(() => {
    if (!state(isModalOpen)) return;

    forceInputFocus('#nk-navh-sm-options_input');
  }, [state(isModalOpen)]);



  return <Modal id={props.modalId} className="nk-navh-sm" layerClassName="nk-navh-sm-layer" isOpen={state(isModalOpen)} setIsOpen={setterFn(isModalOpen)}>
    {/* Options */}
    <div className={cn(`nk-navh-sm-options`, state(status) !== 'default' && 'nk-navh-sm-options--searched')}>
      {/* Category select */}
      <SelectCategory {...{ category }} />

      {/* Input */}
      <input
        type="text"
        placeholder={`Можливо, "${searchPlaceholder}"?`}
        id="nk-navh-sm-options_input"
        className="nk-navh-sm-options_input"
        value={state(searchValue)}
        onChange={onSearchValueChange}
        ref={searchInputRef}
      />

      {/* Close button */}
      <StyledButton size="sm" color="default" keybind label={`Esc`} className="nk-navh-sm-options_close nk-navh-sm-options_close--desktop" onClick={closeModal} />
      <StyledButton size="sm" color="default" icon iconLeading={<MaterialCloseSmall />} className="nk-navh-sm-options_close nk-navh-sm-options_close--mobile" onClick={closeModal} />
    </div>

    {/* Content */}
    {state(status) !== 'default' && <div className="nk-navh-sm-container">
      {/* Not found status */}
      {state(status) === 'not_found' && <div className="nk-navh-sm-notf">
        <TextMD text={`«${state(searchValue)}»`} lineClamp={1} bold />
        <TextSM text={`За вашим запитом нічого не знайдено`} color="var(--colors-text-muted)" />
      </div>}

      {/* Loading status */}
      {state(status) === 'loading' && <div className={cn(`nk-navh-sm-loading`, state(results).length > 0 && 'nk-navh-sm-loading--preserved')}>
        {/* Display previous results with lower opacity */}
        {state(results).length > 0 && <>
          <RenderResults category={state(category)} results={state(results)} />
        </>}

        {/* Display placeholders */}
        {state(results).length === 0 && <>
          <ResultPlaceholder category={state(category)} key={`nk-navh-sm-result-0`} />
          <ResultPlaceholder category={state(category)} key={`nk-navh-sm-result-1`} />
          <ResultPlaceholder category={state(category)} key={`nk-navh-sm-result-2`} />
          <ResultPlaceholder category={state(category)} key={`nk-navh-sm-result-3`} />
        </>}
      </div>}

      {/* Found status */}
      {state(status) === 'found' && <div className="nk-navh-sm-results">
        <RenderResults category={state(category)} results={state(results)} />
      </div>}
    </div>}
  </Modal>;
};

export default NavigationSearchModal;



type ISelectCategoryProps = {
  category: StateTuple<SearchCategoryType>
}

const SelectCategory: FC<ISelectCategoryProps> = (props) => {
  const isOpen = useState(false);

  const changeCategory = (type: SearchCategoryType) => {
    setter(props.category, type);

    setter(isOpen, false);
  };



  return <StyledMenuRoot open={state(isOpen)} onOpenChange={v => setter(isOpen, v)}>
    <StyledMenuTrigger>
      <StyledButton as="div" color="default" size="md" iconLeading={SelectCategoryIconMap[state(props.category)]} className="nk-navh-sm-category">
        <div className="nk-navh-sm-category_content">
          <TextMD text={SelectCategoryTitleMap[state(props.category)]} bold />
          <MaterialExpandAll size={12} fill="var(--colors-text-muted)" />
        </div>
      </StyledButton>
    </StyledMenuTrigger>

    <StyledMenu sideOffset={8} className="nk-navh-sm-category_menu">
      <StyledButton size="sm" color="transparent" label={`Аніме`} iconLeading={<MaterialSlideshow />} className="nk-navh-sm-category_item" onClick={() => changeCategory('anime')} />
      <StyledButton size="sm" color="transparent" label={`Команди`} iconLeading={<MaterialGroup />} className="nk-navh-sm-category_item" onClick={() => changeCategory('team')} />
      <StyledButton size="sm" color="transparent" label={`Користувачі`} iconLeading={<MaterialPerson />} className="nk-navh-sm-category_item" onClick={() => changeCategory('user')} />
    </StyledMenu>
  </StyledMenuRoot>;
};



type IRenderResultsProps = {
  category: SearchCategoryType
  results: SearchResultType[]
}

const RenderResults: FC<IRenderResultsProps> = (props) => {
  return <>
    {props.category === 'anime' && props.results.map((el, i) => {
      return <AnimeResultItem {...el as TAnimeSearchResult} key={`nk-navh-result--${i}`} />;
    })}

    {props.category === 'team' && props.results.map((el, i) => {
      return <TeamResultItem {...el as TTeamSearchResult} key={`nk-navh-result--${i}`} />;
    })}

    {props.category === 'user' && props.results.map((el, i) => {
      return <UserResultItem {...el as TUser} key={`nk-navh-result--${i}`} />;
    })}
  </>;
};



const AnimeResultItem: FC<TAnimeSearchResult> = (props) => {
  const episodesTitle = DTS.getEpisodesTitle(props);

  return <Link href={Routes.anime.path({ query: props.slug })} className="nk-navh-smr-anime">
    <StyledImage src={props.poster} width={62} height={82} borderRadius={`var(--radius-radius-025)`} />

    <div className="nk-navh-smr-anime-article">
      <div className="nk-navh-smr-anime-title">
        {(props.title_ua || props.title_en) && <TextMD text={props.title_ua ?? props.title_en ?? 'unnamed'} bold lineClamp={1} />}
        {props.title_en && <TextXS text={props.title_en} color="var(--colors-text-muted)" lineClamp={1} />}
      </div>

      <div className="nk-navh-smr-anime-details">
        {/* Score */}
        {props.score > 0 && <>
          <div className="nk-navh-smr-anime-detail">
            <MaterialStarHalf size={12} fill="var(--colors-brand-500)" />
            <TextXS text={props.score.toFixed(2)} color="var(--colors-brand-500)" bold />
          </div>
        </>}

        {/* Episodes */}
        {episodesTitle && episodesTitle !== 'Фільм' && <>
          {props.score > 0 && <TextXS text={`•`} color="var(--colors-text-muted)" />}

          <div className="nk-navh-smr-anime-detail">
            <MaterialAcute size={12} fill="var(--colors-text-secondary)" />
            <TextXS text={episodesTitle} color="var(--colors-text-secondary)" />
          </div>
        </>}


        {/* Type */}
        {props.type?.name && <>
          {episodesTitle && <TextXS text={`•`} color="var(--colors-text-muted)" />}

          <TextXS text={props.type.name} color="var(--colors-text-secondary)" />
        </>}

        {/* Year */}
        {props.year && <>
          {props.type?.name && <TextXS text={`•`} color="var(--colors-text-muted)" />}

          <TextXS text={props.year} color="var(--colors-text-secondary)" />
        </>}
      </div>
    </div>
  </Link>;
};



const TeamResultItem: FC<TTeamSearchResult> = (props) => {
  return <Link href={Routes.team.path({ slug: props.slug })} className="nk-navh-smr-team">
    <StyledImage src={props.avatar} width={64} height={64} borderRadius={`var(--radius-radius-025)`} />

    <div className="nk-navh-smr-team-article">
      <TextMD text={props.name} />

      {/* <div className="nk-navh-smr-user-details">

      </div> */}
    </div>
  </Link>;
};



const UserResultItem: FC<TUserSearchResult> = (props) => {
  return <Link href={Routes.user.path({ username: props.username })} className="nk-navh-smr-user">
    <StyledImage src={props.avatar} width={64} height={64} borderRadius={`var(--radius-radius-025)`} />

    <div className="nk-navh-smr-user-article">
      <TextMD text={`@${props.username}`} bold />

      <div className="nk-navh-smr-user-details">
        <MaterialCalendarMonth size={12} color="var(--colors-text-muted)" />

        <TextXS text={`На nekomi з: ${getUTC(props.created_at).fulldate}`} color="var(--colors-text-muted)" />
      </div>
    </div>
  </Link>;
};




type IResultPlaceholderProps = {
  category: SearchCategoryType
}

const ResultPlaceholder: FC<IResultPlaceholderProps> = (props) => {
  const randomIndex = useMemo(() => {
    /* eslint-disable-next-line react-hooks/purity */
    return Math.random() * 2;
  }, [props.category]);



  return <>
    {props.category === 'anime' && <div className="nk-navh-smr-anime nk-navh-smr-anime--skeleton">
      <Skeleton width={60} height={82} />

      <div className="nk-navh-smr-anime-article">
        <div className="nk-navh-smr-anime-title">
          <Skeleton width={Math.max(120 * randomIndex, 80)} height={22} />
          <Skeleton width={Math.max(250 * randomIndex, 160)} height={16} />
        </div>

        <Skeleton width={220} height={16} />
      </div>
    </div>}

    {props.category === 'team' && <div className="nk-navh-smr-team nk-navh-smr-team--skeleton">
      <Skeleton width={64} height={64} />

      <div className="nk-navh-smr-team-article">
        <Skeleton width={Math.max(120 * randomIndex, 80)} height={22} />

        {/* <div className="nk-navh-smr-user-details">

      </div> */}
      </div>
    </div>}

    {props.category === 'user' && <div className="nk-navh-smr-user nk-navh-smr-user--skeleton">
      <Skeleton width={64} height={64} />

      <Skeleton width={220} height={16} />
    </div>}
  </>;
};