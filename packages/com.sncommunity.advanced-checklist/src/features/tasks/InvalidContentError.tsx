import styled from 'styled-components'
import { c } from 'ttag'
import { useAppSelector } from '../../app/hooks'

const Container = styled.div`
  background-color: var(--sn-stylekit-background-color);
  border: 1px solid var(--sn-stylekit-border-color);
  border-radius: 8px;
  box-sizing: border-box;
  height: 100%;
  padding: 16px;
  margin-bottom: 9px;
`

const InvalidContentError: React.FC = () => {
  const lastError = useAppSelector((state) => state.tasks.lastError)
  if (!lastError) {
    return <></>
  }

  if (lastError.type === 'migration-canceled') {
    return (
      <Container>
        {c('Plugins.AdvancedChecklist.Error')
          .t`The legacy content migration has been canceled by the user. Please reload this note to try again or switch to the Basic Checklist editor.`}
      </Container>
    )
  }

  const { error } = lastError
  return <Container>{c('Plugins.AdvancedChecklist.Error').t`An error has occurred while parsing the note's content: ${error}`}</Container>
}

export default InvalidContentError
