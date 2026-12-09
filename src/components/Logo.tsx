export default function Logo({ small = false }: { small?: boolean }) {
  return (
    <div className={small ? 'logo logo-small' : 'logo'}>
      <span className="seal" aria-hidden="true">雑</span>
      <span className="logo-text">
        <span className="wordmark">ZATSUGAKU</span>
        {!small && <span className="logo-sub">daily shounen trivia</span>}
      </span>
    </div>
  )
}
