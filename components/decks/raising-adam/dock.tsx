// The macOS dock with the three apps Adam lives in. The icons are Apple's
// own macOS 26 artwork, exported from the apps at 1024px and cropped to the
// tile (824px of Apple's grid). The dock's proportions are measured off a real
// screenshot (dock.css). The dot is the running light: Messages, where he's
// always on.

const APPS = [
  { name: "Phone", src: "/raising-adam/phone.png" },
  { name: "Messages", src: "/raising-adam/messages.png", running: true },
  { name: "Mail", src: "/raising-adam/mail.png" },
]

export function Dock() {
  return (
    <div className="mac-dock backdrop-blur-[40px] backdrop-saturate-125">
      {APPS.map((app) => (
        <div key={app.name} className="mac-dock-slot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={app.src} alt={app.name} className="mac-dock-icon" />
          <span className={app.running ? "mac-dock-dot" : "mac-dock-gap"} />
        </div>
      ))}
    </div>
  )
}
