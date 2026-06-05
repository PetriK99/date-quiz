interface EndScreenProps {
  variant: 'rejected' | 'thanks'
}

const messages = {
  rejected: 'Asia selvä! Hyvää kesää!',
  thanks: 'Kiitos vastauksesta! Siunausta ja nähdään pian!',
}

export function EndScreen({ variant }: EndScreenProps) {
  return (
    <div className="py-8 text-center">
      <p className="text-xl font-semibold leading-relaxed text-stone-800 sm:text-2xl">
        {messages[variant]}
      </p>
    </div>
  )
}
