import IconButton from '@dbykov-ui-kit/core/icon-button';
import {useTheme} from '@dbykov-ui-kit/core/styles';
import {RemoveIcon} from 'shared/ui/RemoveIcon';

type RemoveButtonProps = {
  onTaskRemove?: (id: number) => void;
  id: number;
}

export const RemoveButton: React.FunctionComponent<RemoveButtonProps> = (props: RemoveButtonProps) => {
  const theme = useTheme();

  const onRemoveBtnClick = (evt: React.MouseEvent<HTMLButtonElement>) => {
    const element = evt.currentTarget;
    const { id } = element.dataset;
    if (id !== undefined) {
      props.onTaskRemove?.(Number(id));
    }
  }

  return <IconButton variant="text" onClick={onRemoveBtnClick} data-id={props.id} color={theme.palette.primary.main}>
    <RemoveIcon />
  </IconButton>
}
