import { backgroundImage } from '../data/content'

const src = `${import.meta.env.BASE_URL}${backgroundImage}`

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${src}), linear-gradient(160deg, #22343a 0%, #0d1315 70%)` }}
      />
      <div className="absolute inset-0 bg-bone/55 dark:bg-void/60" />
    </div>
  )
}
