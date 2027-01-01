/* eslint-disable @next/next/no-img-element */
export const Logo = () => (
  <>
    <img className="ff-logo light" src="/brand/logo.svg" alt="FreeFirst" />
    <img className="ff-logo dark" src="/brand/logo-dark.svg" alt="FreeFirst" />
  </>
)
export const Icon = () => <img src="/brand/icon.svg" alt="FreeFirst" height={28} width={28} />
export const Hello = () => (
  <div className="ff-hello">
    <img src="/brand/mascot/wink.webp" alt="" />
    <div>
      <h2>What shall we add today?</h2>
      <p>
        Open a list, change something, and press Publish. The website updates in a few seconds.{' '}
        <a href={process.env.FRONTEND_URL || '/'} target="_blank" rel="noopener">Open the website</a>
      </p>
    </div>
  </div>
)
