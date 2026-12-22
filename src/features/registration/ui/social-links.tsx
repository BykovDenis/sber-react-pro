import type {MouseEvent, FunctionComponent} from 'react';
import {type Control, useFieldArray, type UseFormRegister, useWatch, useFormState} from 'react-hook-form';
import type {RegistrationFormValues} from '../model/registration-form-values.ts';
import List from '@dbykov-ui-kit/core/list';
import ListItem from '@dbykov-ui-kit/core/list-item';
import FlexContainer from '@dbykov-ui-kit/core/flex-container';
import Button from '@dbykov-ui-kit/core/button';
import Typography from '@dbykov-ui-kit/core/typography';
import TextField from '@dbykov-ui-kit/core/textfield';
import IconButton from '@dbykov-ui-kit/core/icon-button';
import {AddIcon} from 'shared/ui/AddIcon';
import GridContainer from '@dbykov-ui-kit/core/grid-container';
import {getInputProps} from 'shared/lib/get-input-props.ts';
import Icon from '@dbykov-ui-kit/icon';

type SocialLinksProps = {
  control: Control<RegistrationFormValues>,
  register: UseFormRegister<RegistrationFormValues>
}

export const SocialLinks: FunctionComponent<SocialLinksProps> = (props: SocialLinksProps) => {

  const socialsLinks = useFieldArray({
    control: props.control,
    name: 'socialLinks',
  });

  const values = useWatch({
    control: props.control,
    name: 'socialLinks',
  });

  const {errors} = useFormState({
    control: props.control,
  });

  const onAppendElementBtnClick = () => {
    socialsLinks.append({name: '', link: ''});
  }

  const onSaveElementBtnClick = (evt: MouseEvent<HTMLButtonElement>) => {
    const element = evt.currentTarget;
    const index: number = Number(element.dataset.index ?? -1);
    if (index >= 0) {
      socialsLinks.update(index, values[index]);
    }
  }

  const onRemoveElementBtnClick = (evt: MouseEvent<HTMLButtonElement>) => {
    const element = evt.currentTarget;
    const index: number = Number(element.dataset.index ?? -1);
    if (index >= 0) {
      socialsLinks.remove(index);
    }
  }

  return (<FlexContainer flexDirection="column">
    <FlexContainer maxHeight={180} overflowY="auto" marginBottom={20}>
      <List>
        {socialsLinks.fields.map((social: { id: string, name: string, link: string }, index: number) => (
          <ListItem key={social.id}>
            <GridContainer alignItems="center" gridTemplateColumns={social.name ? '1fr 1fr 30px' : '1fr 1fr 30px 30px'}
                           width="100%">
              {social.name && social.link && !errors.socialLinks?.[index]?.link
                ?
                <>
                  <Typography width="initial" variant="Phrase">{values[index]?.name}</Typography>
                  <Typography width="initial" variant="Phrase">{values[index]?.link}</Typography>
                  <IconButton width={24} height={24} padding="0" variant="text" data-index={index}
                              onClick={onRemoveElementBtnClick}>
                    <Icon name="ic-24-cross"/>
                  </IconButton>
                </>
                :
                <>
                  <TextField id={`social-name-${social.id}`} width="initial"
                             label="Социальная сеть" {...getInputProps(props.register(`socialLinks.${index}.name`))} />
                  <TextField id={`social-link-${social.id}`} width="initial"
                             label="Ссылка" {...getInputProps(props.register(`socialLinks.${index}.link`))}
                             textMessage={errors.socialLinks?.[index]?.link?.message}
                             error={!!errors.socialLinks?.[index]?.link}/>
                  <IconButton width={24} height={24} padding="0" variant="text" data-index={index}
                              onClick={onSaveElementBtnClick} disabled={!!errors.socialLinks?.[index]?.link}><Icon
                    name="ic-24-save"/></IconButton>
                  <IconButton width={24} height={24} padding="0" variant="text" data-index={index}
                              onClick={onRemoveElementBtnClick}>
                    <Icon name="ic-24-cross"/>
                  </IconButton>
                </>}
            </GridContainer>
          </ListItem>
        ))}
      </List>
    </FlexContainer>
      <Button variant="text" onClick={onAppendElementBtnClick}><AddIcon/> Добавить ссылку</Button>
  </FlexContainer>);
}