import { useMemo } from 'react'
import { EndScreen } from './components/EndScreen'
import { StepA } from './components/StepA'
import { StepB } from './components/StepB'
import { StepC } from './components/StepC'
import { StepD } from './components/StepD'
import { StepE } from './components/StepE'
import { SummaryStep } from './components/SummaryStep'
import { WizardLayout } from './components/WizardLayout'
import { FOOD_OTHER_ID } from './data/options'
import { buildSummaryPayload } from './lib/buildSummary'
import { usePersistedState } from './lib/usePersistedState'
import type { InviteAnswer } from './types'

function App() {
  const { state, setStep, setAnswers, replaceAnswers } = usePersistedState()
  const { step, answers, gradientId } = state

  const summary = useMemo(() => buildSummaryPayload(answers), [answers])

  const handleInvite = (invite: InviteAnswer) => {
    if (invite === 'no') {
      replaceAnswers({ invite: 'no' })
      setStep('rejected')
      return
    }
    setAnswers((prev) => ({ ...prev, invite }))
    setStep('B')
  }

  return (
    <WizardLayout gradientId={gradientId}>
      {step === 'A' && <StepA onSelect={handleInvite} />}

      {step === 'B' && (
        <StepB
          selected={answers.activity}
          onSelect={(id) => setAnswers((p) => ({ ...p, activity: id }))}
          onNext={() => setStep('C')}
        />
      )}

      {step === 'C' && (
        <StepC
          selected={answers.food}
          foodOther={answers.foodOther}
          onSelect={(id) =>
            setAnswers((p) => ({
              ...p,
              food: id,
              foodOther: id === FOOD_OTHER_ID ? p.foodOther : undefined,
            }))
          }
          onFoodOtherChange={(value) =>
            setAnswers((p) => ({ ...p, foodOther: value }))
          }
          onBack={() => setStep('B')}
          onNext={() => setStep('D')}
        />
      )}

      {step === 'D' && (
        <StepD
          selected={answers.time}
          onSelect={(id) => setAnswers((p) => ({ ...p, time: id }))}
          onBack={() => setStep('C')}
          onNext={() => setStep('E')}
        />
      )}

      {step === 'E' && (
        <StepE
          selected={answers.day}
          onSelect={(id) => setAnswers((p) => ({ ...p, day: id }))}
          onBack={() => setStep('D')}
          onNext={() => setStep('summary')}
        />
      )}

      {step === 'summary' && (
        <SummaryStep
          summary={summary}
          message={answers.message ?? ''}
          onMessageChange={(value) =>
            setAnswers((p) => ({ ...p, message: value }))
          }
          onSuccess={() => setStep('thanks')}
        />
      )}

      {step === 'rejected' && <EndScreen variant="rejected" />}
      {step === 'thanks' && <EndScreen variant="thanks" />}
    </WizardLayout>
  )
}

export default App
