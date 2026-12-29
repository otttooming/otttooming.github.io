import { kinds } from '../../../constants/kinds';

type Props = {
  title: string;
  kind: keyof typeof kinds;
  as: 'h1' | 'h2';
};

export const ProjectHeader = ({ title, kind, as: HeaderTag }: Props) => (
  <HeaderTag>
    <strong>{title}</strong> {kinds[kind]}
  </HeaderTag>
);
