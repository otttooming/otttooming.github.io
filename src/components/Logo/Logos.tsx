import VoogAsset from './assets/Voog';
import PipedriveAsset from './assets/Pipedrive';
import IgluAsset from './assets/Iglu';
import GtapAsset from './assets/Gtap';
import PethealthAsset from './assets/Pethealth';
import KhkAsset from './assets/Khk';
import GatsbyAsset from './assets/Gatsby';
import GraphqlAsset from './assets/Graphql';
import ReactLogoAsset from './assets/ReactLogo';
import ReduxAsset from './assets/Redux';
import TypescriptAsset from './assets/Typescript';

type LogoProps = React.ComponentProps<'svg'>;

const createLogo = (Asset: React.ComponentType<LogoProps>, name: string) => {
  const Logo = (props: LogoProps) => (
    <Asset role="img" aria-label={name} {...props} />
  );

  return Logo;
};

export const Voog = createLogo(VoogAsset, 'Voog');
export const Pipedrive = createLogo(PipedriveAsset, 'Pipedrive');
export const Iglu = createLogo(IgluAsset, 'Iglu');
export const Gtap = createLogo(GtapAsset, 'gotoAndPlay');
export const Pethealth = createLogo(PethealthAsset, 'Pethealth');
export const Khk = createLogo(KhkAsset, 'Tartu KHK');
export const Gatsby = createLogo(GatsbyAsset, 'Gatsby');
export const GraphQL = createLogo(GraphqlAsset, 'GraphQL');
export const React = createLogo(ReactLogoAsset, 'React');
export const Redux = createLogo(ReduxAsset, 'Redux');
export const TypeScript = createLogo(TypescriptAsset, 'TypeScript');

/** The companies that a project can have, and how tall their logo is. */
export const companies = {
  voog: [Voog, 'default'],
  iglu: [Iglu, 'large'],
  gtap: [Gtap, 'default'],
  pipedrive: [Pipedrive, 'default'],
  pethealth: [Pethealth, 'large'],
  khk: [Khk, 'medium'],
} as const;
