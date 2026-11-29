'use client';

import { createContext, FC, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import MaterialAdaptiveAudioMic from '@nekomi/icons/MaterialAdaptiveAudioMic.js';
import MaterialArrowRightAlt from '@nekomi/icons/MaterialArrowRightAlt.js';
import MaterialAutoplay from '@nekomi/icons/MaterialAutoplay.js';
import MaterialClosedCaption from '@nekomi/icons/MaterialClosedCaption.js';
import MaterialMovie from '@nekomi/icons/MaterialMovie.js';
import MaterialStarHalf from '@nekomi/icons/MaterialStarHalf.js';
import MaterialStat0 from '@nekomi/icons/MaterialStat0.js';
import { EmitWarningNotification } from '@nekomi/ui/shared/ui/Notifications';
import { StyledAvatar } from '@nekomi/ui/shared/ui/StyledAvatar';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { IStyledSelectOption, IStyledSelectOptionContentProps, StyledSelect } from '@nekomi/ui/shared/ui/StyledSelect';
import { TextMD, TextSM } from '@nekomi/ui/shared/ui/StyledText';

import { AnimeVODProviderList, TAnimeEpisode, TAnimePlayer, TAnimePlayerTeam, TAnimePlayerVOD, TAnimeVODProvider, TTeamMinified } from '~/shared/lib/api/api-types';
import { AnimePlayerDataSchema } from '~/shared/types/schemas';
import { IAnimePlayerData, LOCAL_STORAGE_KEY } from '~/shared/types/types';
import cn from '~/shared/utilities/classnames';
import { getUTC, hasItems, isEmpty, setter, setterFn, state } from '~/shared/utilities/utilities';



interface IProps {
  anime_id: string
  player: TAnimePlayer
  player_teams: TTeamMinified[]

  episodes: TAnimeEpisode[]
  episodes_total: number | null
}

interface IAnimePlayerContextParams {
  teams: IPlayerTeam[]
  episodes: TAnimeEpisode[]
  selectedTeamId: string | undefined
  selectedEpisode: number | undefined
  selectedProvider: TAnimeVODProvider | undefined

  setEpisode: (params?: ISetEpisodeParams, synthetic?: boolean) => void
  nextEpisode(): void
  selectProvider(provider: TAnimeVODProvider): void
}



interface IPlayerTeam {
  id: TeamSlugType
  name: string
  avatars: string[]
  vods: TAnimePlayerVOD[]
  subbed: boolean
  members: string[]
}

interface ISetEpisodeParams {
  teamId?: string
  episode?: number
  provider?: TAnimeVODProvider
}

interface ISaveLocalDataParams {
  dubber_id: string | undefined
  episode: number | undefined
  provider: TAnimeVODProvider
}

/** First argument is id, second is "dubbed"/"subbed" */
type TeamSlugType = `${string}/${string}`



const AnimePlayerContext = createContext<IAnimePlayerContextParams>({} as IAnimePlayerContextParams);



const AnimePlayer: FC<IProps> = (props) => {
  const [teamOptions, setTeamOptions] = useState<IStyledSelectOption<TeamSlugType>[]>([]);
  const [providerOptions, setProviderOptions] = useState<IStyledSelectOption<TAnimeVODProvider>[]>([]);

  const [teams, setTeams] = useState<IPlayerTeam[]>([]);
  const [selectedTeamId, setSelectedTeamId] = useState<TeamSlugType>();
  const [selectedEpisode, setSelectedEpisode] = useState<number>();
  const [selectedProvider, setSelectedProvider] = useState<TAnimeVODProvider>();
  const [vodUrl, setVodUrl] = useState<string>();

  const isMobileTeamSelectExpanded = useState(false);



  // Handle initial load
  useMemo(() => {
    const teams: IPlayerTeam[] = [];

    props.player.dubbed.forEach(pt => parseTeam(pt, false));
    props.player.subbed.forEach(pt => parseTeam(pt, true));

    setTeamOptions(teams.map(el => {
      return {
        slug: el.id,
        title: el.name
      };
    }));

    setTeams(teams);



    function parseTeam(pt: TAnimePlayerTeam, isSubbed: boolean) {
      const dubbers = props.player_teams.filter(dub => pt.dubber_ids.includes(dub.id));
      const names = dubbers.map(el => el.name);

      if (isEmpty(names)) names.push(pt.dubber_name);

      const team: IPlayerTeam = {
        id: pt.id as TeamSlugType,
        name: names.join(' & '),
        members: names,
        avatars: dubbers.map(el => el.avatar),
        subbed: isSubbed,
        vods: pt.vods,
      };

      team.id = createTeamId(team);

      teams.push(team);
    }
  }, []);

  // Handle initial state load
  useEffect(() => {
    const localData = getLocalPlayerData();
    const item = localData.find(el => el.anime_id === props.anime_id) as IAnimePlayerData;

    if (item) {
      setEpisode({
        teamId: item.team_id ?? undefined,
        episode: item.episode ?? undefined,
        provider: item.provider ?? undefined
      });
    } else setEpisode();
  }, []);



  function getLocalPlayerData(): IAnimePlayerData[] {
    if (typeof window === 'undefined') return [];
    const data: IAnimePlayerData[] = [];

    try {
      const preserved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY.AnimePlayerData) ?? '[]') as IAnimePlayerData[];

      preserved.forEach(el => {
        const item = AnimePlayerDataSchema.safeParse(el);
        if (item.data) data.push(item.data);
      });
    } catch (e) { /*  */ }

    return data;
  }

  function updateLocalPlayerData(params?: ISaveLocalDataParams) {
    if (typeof window === 'undefined') return;
    let data = getLocalPlayerData();

    const team_id = params?.dubber_id ?? selectedTeamId ?? null;

    const item: IAnimePlayerData = {
      anime_id: props.anime_id,
      team_id,
      team_name: team_id ? teams.find(el => el.id === team_id)?.name ?? null : null,
      episode: params?.episode ?? selectedEpisode ?? null,
      provider: params?.provider ?? selectedProvider ?? null,
      time: 0,
      updated_at: getUTC().ISO
    };

    data = [...data.filter(el => el.anime_id !== item.anime_id), item];

    localStorage.setItem(LOCAL_STORAGE_KEY.AnimePlayerData, JSON.stringify(data));
  }

  function setEpisode(params?: ISetEpisodeParams, synthetic = true) {
    let team = teams.find(el => el.id === (params?.teamId ?? selectedTeamId));
    if (!team) team = teams.find(el => el.id === teams[0].id)!;
    if (!team) return;

    let episode = team.vods.find(el => el.episode === (params?.episode ?? selectedEpisode))!;
    if (!episode) episode = team.vods.find(el => el.episode === team.vods[0].episode)!;

    const providers: TAnimeVODProvider[] = [];

    if (episode?.ashdi_vod) providers.push('ashdi_vod');
    if (episode?.moonanime_vod) providers.push('moonanime_vod');
    if (episode?.tortuga_vod) providers.push('tortuga_vod');
    if (isEmpty(providers)) return EmitWarningNotification({ title: 'Немає доступних відео', description: 'Для цієї серії в цій озвучці нема доступних серій' });

    let provider = providers[0];

    if (params?.provider && providers.includes(params.provider)) provider = params.provider;
    else if (selectedProvider && providers.includes(selectedProvider)) provider = selectedProvider;



    setProviderOptions(providers.map(el => {
      return { slug: el, title: AnimeVODProviderList[el] };
    }));

    setSelectedTeamId(team.id);
    setSelectedEpisode(episode.episode);
    setSelectedProvider(provider);

    setVodUrl(episode[provider]);

    setter(isMobileTeamSelectExpanded, false);

    if (!synthetic) updateLocalPlayerData({ dubber_id: team.id, episode: episode.episode, provider });
  }

  const nextEpisode = () => setEpisode({ episode: (selectedEpisode ?? 1) + 1 }, false);
  const selectProvider = (provider: TAnimeVODProvider) => setEpisode({ provider }, false);
  const selectTeam = (slug: string) => setEpisode({ teamId: slug }, false);



  return <AnimePlayerContext.Provider value={{
    teams,
    episodes: props.episodes,
    selectedEpisode,
    selectedTeamId,
    selectedProvider,

    setEpisode,
    nextEpisode,
    selectProvider
  }}>
    <section className="nk-ap-layer" id="player">
      <div className="nk-ap">
        <div className="nk-ap-video-layer">
          {/* Player */}
          <div className="nk-ap-video">
            {vodUrl && <iframe src={vodUrl} width={'100%'} height={'100%'} allowFullScreen frameBorder={0} scrolling="no"></iframe>}
          </div>

          {/* Mobile settings */}
          <div className="nk-wrapper nk-ap-settings--mobile">
            <div className="nk-ap-settings--mobile-group">
              <PlayerGroupTitle icon={<MaterialMovie />} title="Плеер:" />
              <StyledSelect options={providerOptions} slug={selectedProvider} setSlug={s => selectProvider(s as TAnimeVODProvider)} triggerClasname="nk-ap-settings--mobile_trigger" />
            </div>

            <div className="nk-ap-settings--mobile-group">
              <PlayerGroupTitle icon={<MaterialAdaptiveAudioMic />} title="Команда:" />
              <StyledSelect
                className="nk-ap-settings--mobile-teams"
                options={teamOptions}
                slug={selectedTeamId}
                setSlug={s => selectTeam(s as string)}
                triggerContent={PlayerTeamSelectTrigger}
                optionContent={PlayerTeamSelectOption}

                isOpen={state(isMobileTeamSelectExpanded)}
                setIsOpen={setterFn(isMobileTeamSelectExpanded)}
              />
            </div>
          </div>
        </div>

        {/* Settings */}
        <article className="nk-ap-settings">
          <div className="nk-ap-settings-inner">
            {/* Player select */}
            <div className="nk-ap-settings-provider">
              <PlayerGroupTitle icon={<MaterialMovie />} title="Плеер:" />
              <StyledSelect options={providerOptions} slug={selectedProvider} setSlug={s => selectProvider(s as TAnimeVODProvider)} />
            </div>

            {/* Divider */}
            <div className="nk-ap-divider_line"></div>

            {/* Team select */}
            <div className="nk-ap-settings-teams">
              {/* Select dubber */}
              {hasItems(teams.filter(el => !el.subbed)) && <PlayerTeamsList subbed={false} />}

              {/* Select subber */}
              {hasItems(teams.filter(el => el.subbed)) && <div className="nk-ap-settings-teams-subtitles">
                <PlayerDivider icon={<MaterialClosedCaption />} title="Субтитри" />
                <PlayerTeamsList subbed />
              </div>}
            </div>

            {/* Next episode */}
            <PlayerNextEpisode style="desktop" />
          </div>
        </article>
      </div>

      {/* Mobile next episode */}
      <div className="nk-wrapper nk-ap-next-wrapper--mobile">
        <PlayerNextEpisode style="mobile" />
      </div>

      {/* Episodes list */}
      <PlayerEpisodesList />
    </section>
  </AnimePlayerContext.Provider>;
};

export default AnimePlayer;





type IPlayerDividerProps = {
  icon: ReactNode
  title: string
}

const PlayerDivider: FC<IPlayerDividerProps> = (props) => {
  return <div className="nk-ap-divider">
    <div className="nk-ap-divider_line nk-ap-divider_line--start"></div>

    <div className="nk-ap-divider-title">
      <span className="nk-ap-divider_icon">
        {props.icon}
      </span>

      <TextSM text={props.title} color="var(--colors-text-muted)" />
    </div>

    <div className="nk-ap-divider_line"></div>
  </div>;
};





type IPlayerTeamsListProps = {
  subbed: boolean
}

const PlayerTeamsList: FC<IPlayerTeamsListProps> = (props) => {
  const ctx = useContext(AnimePlayerContext);

  return <section className="nk-ap_teams">
    {ctx.teams.filter(el => el.subbed === props.subbed).map(team => {
      const isSelected = ctx.selectedTeamId === team.id;

      return <PlayerTeamItem team={team} isSelected={isSelected} key={`nk-ap-team--${team.id}${team.subbed && '-subbed'}`} />;
    })}
  </section>;
};





type IPlayerTeamAvatarsProps = {
  team: IPlayerTeam
}

const PlayerTeamAvatars: FC<IPlayerTeamAvatarsProps> = (props) => {
  return <div className="nk-ap-team_avatars" style={{ width: props.team.members.length === 1 ? 28 : 44 }}>
    {props.team.members[0] && <StyledAvatar src={props.team.avatars[0]} width="28px" height="28px" name={props.team.members[0]} />}
    {props.team.members[1] && <StyledAvatar src={props.team.avatars[1]} width="28px" height="28px" name={props.team.members[1]} />}
  </div>;
};





type IPlayerTeamItemProps = {
  team: IPlayerTeam
  isSelected: boolean

  asSelectItem?: boolean
}

const PlayerTeamItem: FC<IPlayerTeamItemProps> = (props) => {
  const ctx = useContext(AnimePlayerContext);



  return <StyledButton size="md" color="default" className={cn(`nk-ap-team`, props.isSelected && 'nk-ap-team--selected')} onClick={() => ctx.setEpisode({ teamId: props.team.id }, false)}>
    <div className="nk-ap-team_about">
      <PlayerTeamAvatars team={props.team} />

      <TextMD text={props.team.name} lineClamp={1} title={props.team.name} className="nk-ap-team_name" />
    </div>

    {/* Info */}
    <div className="nk-ap-team-info">
      {props.asSelectItem && props.team.subbed && <TextSM text={`SUB`} fontWeight={600} color="var(--colors-brand-500)" className="nk-ap-team-info_item nk-ap-team_subbed" />}

      {!isEmpty(props.team.vods) && <TextSM text={`${props.team.vods.length} еп.`} fontWeight={600} color="var(--colors-brand-500)" className="nk-ap-team-info_item nk-ap-team_episodesReleased" />}

      {props.isSelected && <MaterialStat0 size={16} color="var(--color-accent)" />}
    </div>
  </StyledButton>;
};





type IPlayerEpisodesListProps = {
  className?: string
}

const PlayerEpisodesList: FC<IPlayerEpisodesListProps> = (props) => {
  const ctx = useContext(AnimePlayerContext);

  const episodes = useMemo<number[]>(() => {
    const team = ctx.teams.find(el => el.id === ctx.selectedTeamId);

    return team?.vods.map(el => el.episode) ?? [];
  }, [ctx.selectedTeamId]);



  return episodes.length > 1 && <ul className={cn(`nk-wrapper nk-ap_episodes`, props.className)}>
    {episodes.map(episode => {
      return <li className="nk-ap-episode" key={`nk-ap-episode--${episode}`}>
        <StyledButton size="md" color={episode === ctx.selectedEpisode ? 'primary' : 'default'} label={episode} className="nk-ap-episode_button" onClick={() => ctx.setEpisode({ episode }, false)} />
      </li>;
    })}
  </ul>;
};





type IPlayerNextEpisodeProps = {
  style: 'desktop' | 'mobile'
}

const PlayerNextEpisode: FC<IPlayerNextEpisodeProps> = (props) => {
  const ctx = useContext(AnimePlayerContext);

  const [episodeMeta, setEpisodeMeta] = useState<TAnimeEpisode>();
  const [hasNextEpisode, setHasNextEpisode] = useState(false);



  useMemo(() => {
    const { selectedEpisode } = ctx;
    if (selectedEpisode === undefined) return setEpisodeMeta(undefined);

    setEpisodeMeta(ctx.episodes.find(el => el.episode === selectedEpisode + 1) ?? undefined);
    setHasNextEpisode(Boolean(ctx.teams.find(el => el.id === ctx.selectedTeamId)?.vods.some(el => el.episode === selectedEpisode + 1)));
  }, [ctx.selectedEpisode, ctx.selectedTeamId]);



  return hasNextEpisode && <div className="nk-ap-next-wrapper">
    <PlayerDivider icon={<MaterialAutoplay />} title="Наступний епізод" />

    {/* Episode meta is present */}
    {episodeMeta && <article className={cn(`nk-ap-next nk-ap-next--${props.style}`)}>
      <button className="nk-ap-next_screenshot" onClick={ctx.nextEpisode}>
        {/* Screenshot exist */}
        {/* {false && <>
          <StyledImage src="https://cdn.nekomi.club/26585c1e-e49d-46b0-a703-f9bee858f25a" width="100%" height="100%" borderRadius={4} />
        </>} */}

        {/* Screenshot does not exist fallback */}
        <div className="nk-ap-next_rate nk-ap-next_rate--large">
          <MaterialStarHalf size={20} color="var(--color-text)" />

          <TextMD text={Number(episodeMeta?.score).toFixed(2)} bold />
        </div>
      </button>

      <div className="nk-ap-next_content">
        <div className="nk-ap-next_titles">
          <TextSM text={episodeMeta?.title} lineClamp={3} />
        </div>

        <StyledButton size="md" iconLeading={<MaterialArrowRightAlt />} label={`${(ctx.selectedEpisode ?? 1) + 1} епізод`} className="nk-ap-next_button" color="secondary" onClick={ctx.nextEpisode} />
      </div>
    </article>}

    {/* Episode meta is missing, but next episode exist */}
    {!episodeMeta && <StyledButton size="md" iconLeading={<MaterialArrowRightAlt />} label={`${(ctx.selectedEpisode ?? 1) + 1} епізод`} className="nk-ap-next_button" color="secondary" onClick={ctx.nextEpisode} />}
  </div>;
};





const PlayerTeamSelectTrigger: FC = () => {
  const ctx = useContext(AnimePlayerContext);

  const team = useMemo(() => ctx.teams.find(el => el.id === ctx.selectedTeamId), [ctx.teams, ctx.selectedTeamId]);



  return team && <div className="nk-ap-tst">
    <div className="nk-ap-tst_info">
      <PlayerTeamAvatars team={team} />

      <TextMD text={team.name} lineClamp={1} className="nk-ap-tst_name" />
    </div>

    <TextSM text={team.subbed ? 'SUB' : 'DUB'} fontWeight={600} color="var(--colors-brand-500)" className="nk-ap-team-info_item nk-ap-team_subbed" />
  </div>;
};





const PlayerTeamSelectOption: FC<IStyledSelectOptionContentProps> = (props) => {
  const ctx = useContext(AnimePlayerContext);

  const [isSelected, setIsSelected] = useState(false);

  const team = useMemo(() => ctx.teams.find(el => el.id === props.option.slug), [ctx.teams]);



  useMemo(() => {
    setIsSelected(ctx.selectedTeamId === team?.id);
  }, [ctx.selectedTeamId]);



  return team && <PlayerTeamItem isSelected={isSelected} team={team} asSelectItem />;
};





type IPlayerGroupTitleProps = {
  title: string
  icon: ReactNode
}

export const PlayerGroupTitle: FC<IPlayerGroupTitleProps> = (props) => {
  return <div className="nk-ap-gt">
    <span className="nk-ap-gt_icon">
      {props.icon}
    </span>

    <TextMD text={props.title} fontFamily="cormorant" bold />
  </div>;
};




function createTeamId(team: IPlayerTeam): TeamSlugType {
  const { id, subbed } = team;

  return `${id}/${subbed ? 'subbed' : 'dubbed'}` satisfies TeamSlugType;
}