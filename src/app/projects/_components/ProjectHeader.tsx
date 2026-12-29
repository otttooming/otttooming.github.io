import { kinds } from '../../../constants/kinds';

type Props = {
  title: string;
  kind: keyof typeof kinds;
  as: 'h1' | 'h2';
} & React.ComponentPropsWithoutRef<'h1'>;

export const ProjectHeader = ({
  title,
  kind,
  as: HeaderTag,
  ...restProps
}: Props) => (
  <HeaderTag {...restProps}>
    <strong>{title}</strong> {kinds[kind]}
  </HeaderTag>
);
