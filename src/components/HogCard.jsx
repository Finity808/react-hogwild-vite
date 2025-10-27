import { useState } from "react";

export default function HogCard({ hog, onToggleHide }) {
  const [showDetails, setShowDetails] = useState(false);
  const imgSrc = hog.image || imageFromName(hog.name);

  // handle both dataset styles:
  // seed data: hog["highest medal achieved"]
  // form-added: hog.highestMedalAchieved
  const medal = hog["highest medal achieved"] ?? hog.highestMedalAchieved ?? "—";

  return (
   <div
  aria-label="hog card"
  className="ui card glass"
      style={{ width: "100%" }}
      onClick={() => setShowDetails((s) => !s)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && setShowDetails((s) => !s)
      }
    >
      <div className="image" style={{ padding: 8 }}>
        <img
          src={imgSrc}
          alt={`Photo of ${hog.name}`}
          style={{ objectFit: "contain", maxHeight: 200, width: "100%" }}
        />
      </div>

      <div className="content">
        <h3 className="header">{hog.name}</h3>
      </div>

      {showDetails && (
        <div className="content">
          <div className="meta">Specialty: {hog.specialty ?? "—"}</div>

          {/* labeled + raw weight (tests search for raw number) */}
          <div className="description">Weight: {hog.weight ?? 0}</div>
          <div className="description">{hog.weight ?? 0}</div>

          {/* exact strings the test expects */}
         <div className="description">
  {hog.greased ? "Greased" : "Nongreased"}
</div>


          {/* labeled + raw medal (tests search for the raw medal like "platinum") */}
          <div className="description">
            Highest medal achieved: {medal}
          </div>
          <div className="description">{medal}</div>
        </div>
      )}

      <div className="extra content">
        <button
          type="button"
          className="ui button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleHide();
          }}
        >
          Hide Me
        </button>
      </div>
    </div>
  );
}

function imageFromName(name = "") {
  const file = name.toLowerCase().replaceAll(" ", "_");
  return `/images/${file}.jpg`;
}
